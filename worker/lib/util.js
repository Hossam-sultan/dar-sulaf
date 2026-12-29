// Money is integer piasters everywhere (1 EGP = 100 piasters).

export function formatEgp(piasters, locale = "ar") {
  const whole = Math.round(Number.isFinite(piasters) ? piasters : 0);
  const value = whole / 100;
  const fraction = whole % 100 !== 0;
  return new Intl.NumberFormat(locale === "en" ? "en-EG" : "ar-EG", {
    style: "currency",
    currency: "EGP",
    minimumFractionDigits: fraction ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(value);
}

export function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const MAX_QTY = 20;

/** Prices a cart from database rows. The browser only sends ids and quantities. */
export function priceCart(lines, products, shipping) {
  const byId = new Map(products.map((p) => [p.id, p]));
  const priced = [];
  const unavailable = [];
  for (const line of lines) {
    const product = byId.get(line.productId);
    const quantity = Math.max(1, Math.min(MAX_QTY, Math.floor(Number(line.quantity) || 0)));
    if (!product || product.price_piasters === null || product.price_piasters === undefined) {
      unavailable.push(line.productId);
      continue;
    }
    const unit = Number(product.price_piasters);
    priced.push({
      productId: product.id,
      slug: product.slug,
      nameAr: product.name_ar,
      nameEn: product.name_en,
      unitPrice: unit,
      quantity,
      lineTotal: unit * quantity,
    });
  }
  const subtotal = priced.reduce((sum, l) => sum + l.lineTotal, 0);
  const fee = priced.length > 0 ? shipping : 0;
  return { lines: priced, subtotal, shipping: fee, total: subtotal + fee, unavailable };
}

export function sanitizeLines(input) {
  if (!Array.isArray(input)) return [];
  const out = [];
  for (const raw of input) {
    if (!raw || typeof raw !== "object") continue;
    if (typeof raw.productId !== "string" || !raw.productId) continue;
    const qty = Number(raw.quantity);
    if (!Number.isFinite(qty) || qty < 1) continue;
    out.push({ productId: raw.productId, quantity: Math.min(MAX_QTY, Math.floor(qty)) });
  }
  return out.slice(0, 20);
}

export function normalizePhone(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.startsWith("20")) return "0" + digits.slice(2);
  if (digits.startsWith("0")) return digits;
  return "0" + digits;
}

export function isValidPhone(raw) {
  return /^(?:\+?20|0)?1[0125]\d{8}$/.test(String(raw || "").replace(/[\s\-()]/g, ""));
}

export function orderNumberFor(now, suffix) {
  const cairo = new Date(now.toLocaleString("en-US", { timeZone: "Africa/Cairo" }));
  const yy = String(cairo.getFullYear()).slice(2);
  const mm = String(cairo.getMonth() + 1).padStart(2, "0");
  const dd = String(cairo.getDate()).padStart(2, "0");
  return `DS-${yy}${mm}${dd}-${suffix}`;
}

export function randomSuffix(length = 4) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
}

export function formatDateTime(iso, locale = "ar") {
  if (!iso) return "—";
  const normalized = iso.includes("T") ? iso : iso.replace(" ", "T") + "Z";
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return String(iso);
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "ar-EG", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Cairo",
  }).format(date);
}

export const GOVERNORATES = ["القاهرة","الجيزة","الإسكندرية","القليوبية","الشرقية","الدقهلية","الغربية","المنوفية","البحيرة","كفر الشيخ","دمياط","بورسعيد","الإسماعيلية","السويس","شمال سيناء","جنوب سيناء","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","الوادي الجديد","مطروح"];
export const GOVERNORATES_EN = ["Cairo","Giza","Alexandria","Qalyubia","Sharqia","Dakahlia","Gharbia","Monufia","Beheira","Kafr El Sheikh","Damietta","Port Said","Ismailia","Suez","North Sinai","South Sinai","Fayoum","Beni Suef","Minya","Asyut","Sohag","Qena","Luxor","Aswan","Red Sea","New Valley","Matrouh"];
