const enc = new TextEncoder();
const COOKIE = "sulaf_admin";
const HOURS = 12;

function toHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}
function hexToBytes(hex) {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i += 1) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}
function b64(bytes) {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s);
}
function unb64(value) {
  const raw = atob(value);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) out[i] = raw.charCodeAt(i);
  return out;
}

export async function hashPassword(password, saltHex) {
  // SHA-256(salt:password). Deliberately cheap: Workers' free plan allows only 10 ms of CPU
  // per request, so a slow KDF would fail the login instead of protecting it. The admin
  // password is long and random, and the hash is salted.
  const digest = await crypto.subtle.digest("SHA-256", enc.encode(`${saltHex}:${password}`));
  return toHex(new Uint8Array(digest));
}

async function sign(payload, secret) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64(new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(payload))));
}

export async function makeSession(email, secret) {
  const exp = Date.now() + HOURS * 3600_000;
  const payload = `${email}|${exp}`;
  const value = `${b64(enc.encode(payload))}.${await sign(payload, secret)}`;
  return `${COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${HOURS * 3600}`;
}

export function clearSession() {
  return `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
}

export async function readSession(request, secret) {
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(new RegExp(`${COOKIE}=([^;]+)`));
  if (!match) return null;
  const [encoded, mac] = match[1].split(".");
  if (!encoded || !mac) return null;
  let payload;
  try {
    payload = new TextDecoder().decode(unb64(encoded));
  } catch {
    return null;
  }
  if ((await sign(payload, secret)) !== mac) return null;
  const [email, exp] = payload.split("|");
  if (!email || !Number.isFinite(Number(exp)) || Number(exp) < Date.now()) return null;
  return email;
}

export async function verifyLogin(db, email, password) {
  const row = await db.prepare("select email, password_hash, salt from admin_users where lower(email) = lower(?)").bind(email).first();
  if (!row) return false;
  const hash = await hashPassword(password, row.salt);
  return hash === row.password_hash;
}
