import { getCopy } from "./lib/copy.js";
import { shell } from "./lib/shell.js";
import { home, shopPage, productPage, cartPage, checkoutPage, orderPage, trackPage, storyPage, contactPage, notFoundPage } from "./lib/views-store.js";
import { loginPage, dashboardPage, ordersPage, orderDetailPage, productsPage, settingsPage } from "./lib/views-admin.js";
import { esc, formatEgp, priceCart, sanitizeLines, isValidPhone, normalizePhone, orderNumberFor, randomSuffix } from "./lib/util.js";
import { makeSession, clearSession, readSession, verifyLogin } from "./lib/auth.js";

const LOCALES = ["ar", "en"];

function html(body, status = 200, headers = {}) {
  return new Response(body, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", ...headers } });
}
function redirect(location, headers = {}) {
  return new Response(null, { status: 303, headers: { location, ...headers } });
}

async function getSettings(env) {
  const defaults = {
    store_name_ar: "دار سُلاف", store_name_en: "Dar Sulaf", whatsapp: "01157391410", whatsapp_intl: "201157391410",
    announcement_ar: "توصيل لكل محافظات مصر · اطلب على واتساب 01157391410",
    announcement_en: "Delivery across Egypt · Order on WhatsApp 01157391410",
    shipping_piasters: "0", orders_paused: "0",
  };
  try {
    const { results } = await env.DB.prepare("select key, value from settings").all();
    const map = { ...defaults };
    for (const row of results || []) map[row.key] = row.value;
    return {
      storeNameAr: map.store_name_ar, storeNameEn: map.store_name_en,
      whatsapp: map.whatsapp, whatsappIntl: map.whatsapp_intl,
      announcementAr: map.announcement_ar, announcementEn: map.announcement_en,
      shipping_piasters: Number(map.shipping_piasters) || 0,
      ordersPaused: map.orders_paused === "1",
    };
  } catch {
    return {
      storeNameAr: defaults.store_name_ar, storeNameEn: defaults.store_name_en,
      whatsapp: defaults.whatsapp, whatsappIntl: defaults.whatsapp_intl,
      announcementAr: defaults.announcement_ar, announcementEn: defaults.announcement_en,
      shipping_piasters: 0, ordersPaused: false,
    };
  }
}

async function getProducts(env) {
  const { results } = await env.DB.prepare("select * from products where is_active = 1 order by sort_order asc").all();
  return results || [];
}

function page(env, settings, locale, c, body, active, extra = {}) {
  return shell({ locale, c, settings, title: extra.title || `${c.brand} · ${c.tagline}`, body, active, cartJson: extra.cartJson || "[]" });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (path === "/api/health") {
      try {
        const row = await env.DB.prepare("select count(*) as n from products where is_active = 1").first();
        return Response.json({ ok: true, database: "up", products: Number(row?.n ?? 0), time: new Date().toISOString() });
      } catch (error) {
        return Response.json({ ok: false, database: "down", error: String(error) }, { status: 500 });
      }
    }
    if (path === "/robots.txt") return new Response("User-agent: *\nAllow: /\n", { headers: { "content-type": "text/plain" } });
    if (path === "/favicon.svg") {
      return new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="M20 3l14.5 8.4v16.8L20 36.6 5.5 28.2V11.4z" fill="#241a10"/><path d="M20 9l9.6 5.6v11.2L20 31.4l-9.6-5.6V14.6z" fill="#e2a63b"/><circle cx="20" cy="20" r="3.4" fill="#241a10"/></svg>`, { headers: { "content-type": "image/svg+xml" } });
    }

    if (path === "/") return redirect("/ar");

    const parts = path.split("/").filter(Boolean);
    const locale = LOCALES.includes(parts[0]) ? parts[0] : null;
    if (!locale) return redirect("/ar");
    const rest = parts.slice(1);
    const c = getCopy(locale);
    const settings = await getSettings(env);
    const products = await getProducts(env);
    const cartJson = JSON.stringify(products.map((p) => ({ id: p.id, nameAr: p.name_ar, nameEn: p.name_en, price: p.price_piasters })));
    const render = (body, active, extra = {}) => html(page(env, settings, locale, c, body, active, { cartJson, ...extra }));

    // ---------- store ----------
    if (rest.length === 0) return render(home({ locale, c, settings, products }), "/");

    if (rest[0] === "shop" && rest.length === 1) return render(shopPage({ locale, c, settings, products }), "/shop");

    if (rest[0] === "shop" && rest.length === 2) {
      const product = products.find((p) => p.slug === rest[1]);
      if (!product) return html(page(env, settings, locale, c, notFoundPage({ locale, c }), ""), 404);
      const others = products.filter((p) => p.id !== product.id).slice(0, 3);
      return render(productPage({ locale, c, settings, product, others }), "/shop", { title: `${locale === "en" ? product.name_en : product.name_ar} · ${c.brand}` });
    }

    if (rest[0] === "cart") return render(cartPage({ locale, c }), "/shop");

    if (rest[0] === "checkout") {
      const rawItems = url.searchParams.get("items");
      let parsed = [];
      try { parsed = sanitizeLines(JSON.parse(rawItems || "[]")); } catch { parsed = []; }
      const byId = new Map(products.map((p) => [p.id, p]));
      const cart = priceCart(parsed, [...byId.values()], settings.shipping_piasters);
      if (request.method === "POST") return placeOrder(request, env, settings, locale, c);
      return render(checkoutPage({ locale, c, settings, lines: cart.lines, error: url.searchParams.get("error") }), "/shop");
    }

    if (rest[0] === "order" && rest.length === 2) {
      const found = await loadOrder(env, rest[1]);
      if (!found) return html(page(env, settings, locale, c, notFoundPage({ locale, c }), ""), 404);
      return render(orderPage({ locale, c, settings, order: found.order, items: found.items }), "/shop", { title: `${found.order.order_number} · ${c.brand}` });
    }

    if (rest[0] === "track") {
      if (request.method === "POST") {
        const form = await request.formData();
        const number = String(form.get("orderNumber") || "").trim().toUpperCase();
        const phone = normalizePhone(String(form.get("phone") || ""));
        const found = await loadOrder(env, number);
        if (!found || normalizePhone(found.order.phone) !== phone) return render(trackPage({ locale, c, error: c.track.notFound }), "/track");
        return render(trackPage({ locale, c, result: found }), "/track");
      }
      return render(trackPage({ locale, c }), "/track");
    }

    if (rest[0] === "story") return render(storyPage({ locale, c, settings }), "/story");
    if (rest[0] === "contact") return render(contactPage({ locale, c, settings }), "/contact");

    // ---------- admin ----------
    if (rest[0] === "admin") {
      const secret = env.SESSION_SECRET || "dev-secret-change-me";
      const email = await readSession(request, secret);
      const sub = rest.slice(1);

      if (sub[0] === "login" && request.method === "POST") {
        const form = await request.formData();
        const ok = await verifyLogin(env.DB, String(form.get("email") || ""), String(form.get("password") || ""));
        if (!ok) return html(page(env, settings, locale, c, loginPage({ locale, c, error: true }), ""), 401);
        return redirect(`/${locale}/admin`, { "set-cookie": await makeSession(String(form.get("email")), secret) });
      }
      if (sub[0] === "logout") return redirect(`/${locale}/admin`, { "set-cookie": clearSession() });

      if (!email) return html(page(env, settings, locale, c, loginPage({ locale, c }), ""), 200);

      if (sub.length === 0) {
        const stats = await dashboardStats(env);
        return render(dashboardPage({ locale, c, email, stats }), "");
      }
      if (sub[0] === "orders" && sub.length === 1) {
        const { results } = await env.DB.prepare("select * from orders order by created_at desc limit 200").all();
        return render(ordersPage({ locale, c, email, orders: results || [] }), "/admin/orders");
      }
      if (sub[0] === "orders" && sub.length === 2) {
        const found = await loadOrderById(env, sub[1]);
        if (!found) return html(page(env, settings, locale, c, notFoundPage({ locale, c }), ""), 404);
        return render(orderDetailPage({ locale, c, email, order: found.order, items: found.items }), "/admin/orders");
      }
      if (sub[0] === "orders" && sub.length === 4 && sub[3] === "status" && request.method === "POST") {
        const form = await request.formData();
        const status = String(form.get("status") || "");
        if (["new", "confirmed", "packed", "shipped", "delivered", "cancelled"].includes(status)) {
          await env.DB.prepare("update orders set status = ?, updated_at = datetime('now') where id = ?").bind(status, sub[1]).run();
        }
        return redirect(`/${locale}/admin/orders/${sub[1]}`);
      }
      if (sub[0] === "products") {
        if (sub.length === 2 && request.method === "POST") {
          const form = await request.formData();
          const priceRaw = String(form.get("price") || "").trim();
          const price = priceRaw === "" ? null : Math.round(Number(priceRaw) * 100);
          const stock = Math.max(0, Math.floor(Number(form.get("stock") || 0)));
          const active = form.get("active") ? 1 : 0;
          if (price === null || (Number.isFinite(price) && price >= 0)) {
            await env.DB.prepare("update products set price_piasters = ?, stock_quantity = ?, is_active = ?, updated_at = datetime('now') where id = ?").bind(price, stock, active, sub[1]).run();
          }
          return redirect(`/${locale}/admin/products?saved=1`);
        }
        const { results } = await env.DB.prepare("select * from products order by sort_order asc").all();
        return render(productsPage({ locale, c, email, products: results || [], saved: url.searchParams.get("saved") === "1" }), "/admin/products");
      }
      if (sub[0] === "settings") {
        if (request.method === "POST") {
          const form = await request.formData();
          const whatsapp = String(form.get("whatsapp") || "").trim();
          const shipping = Math.max(0, Math.round(Number(form.get("shipping") || 0) * 100));
          const entries = {
            whatsapp,
            whatsapp_intl: whatsapp.replace(/\D/g, "").replace(/^0/, "20"),
            shipping_piasters: String(shipping),
            orders_paused: form.get("paused") ? "1" : "0",
            announcement_ar: String(form.get("announcementAr") || ""),
            announcement_en: String(form.get("announcementEn") || ""),
          };
          for (const [key, value] of Object.entries(entries)) {
            await env.DB.prepare("insert into settings (key, value) values (?, ?) on conflict(key) do update set value = excluded.value").bind(key, value).run();
          }
          return redirect(`/${locale}/admin/settings?saved=1`);
        }
        return render(settingsPage({ locale, c, email, settings, saved: url.searchParams.get("saved") === "1" }), "/admin/settings");
      }
      return html(page(env, settings, locale, c, notFoundPage({ locale, c }), ""), 404);
    }

    return html(page(env, settings, locale, c, notFoundPage({ locale, c }), ""), 404);
  },
};

async function loadOrder(env, number) {
  const order = await env.DB.prepare("select * from orders where order_number = ?").bind(String(number).toUpperCase()).first();
  if (!order) return null;
  const { results } = await env.DB.prepare("select * from order_items where order_id = ?").bind(order.id).all();
  return { order, items: results || [] };
}
async function loadOrderById(env, id) {
  const order = await env.DB.prepare("select * from orders where id = ?").bind(id).first();
  if (!order) return null;
  const { results } = await env.DB.prepare("select * from order_items where order_id = ?").bind(order.id).all();
  return { order, items: results || [] };
}

async function dashboardStats(env) {
  const dayStart = new Date(new Date().toLocaleString("en-US", { timeZone: "Africa/Cairo" }));
  dayStart.setHours(0, 0, 0, 0);
  const since = new Date(dayStart.getTime() - dayStart.getTimezoneOffset() * 60000).toISOString().replace("T", " ").slice(0, 19);
  const today = await env.DB.prepare("select count(*) as c, coalesce(sum(total_piasters),0) as total from orders where created_at >= ? and status != 'cancelled'").bind(since).first();
  const overall = await env.DB.prepare("select count(*) as c, coalesce(sum(total_piasters),0) as total from orders where status != 'cancelled'").first();
  const open = await env.DB.prepare("select count(*) as c from orders where status in ('new','confirmed','packed')").first();
  const recent = (await env.DB.prepare("select * from orders order by created_at desc limit 6").all()).results || [];
  const top = (await env.DB.prepare("select name_ar, name_en, sum(quantity) as q from order_items group by product_id order by q desc limit 5").all()).results || [];
  return {
    ordersToday: Number(today?.c || 0), revenueToday: Number(today?.total || 0),
    ordersTotal: Number(overall?.c || 0), revenueTotal: Number(overall?.total || 0),
    openOrders: Number(open?.c || 0), recent,
    topProducts: top.map((t) => ({ nameAr: t.name_ar, nameEn: t.name_en, quantity: Number(t.q) })),
  };
}

async function placeOrder(request, env, settings, locale, c) {
  const form = await request.formData();
  const name = String(form.get("name") || "").trim();
  const phoneRaw = String(form.get("phone") || "");
  const governorate = String(form.get("governorate") || "").trim();
  const address = String(form.get("address") || "").trim();
  const notes = String(form.get("notes") || "").trim();
  const payment = String(form.get("payment") || "cod");
  let parsed = [];
  try { parsed = sanitizeLines(JSON.parse(String(form.get("items") || "[]"))); } catch { parsed = []; }

  const back = (msg) => redirect(`/${locale}/checkout?error=${encodeURIComponent(msg)}&items=${encodeURIComponent(String(form.get("items") || "[]"))}`);

  if (settings.ordersPaused) return back(c.co.paused);
  if (name.length < 3 || !isValidPhone(phoneRaw) || address.length < 8 || !governorate) return back(c.co.invalid);
  if (!["cod", "instapay", "vodafone_cash"].includes(payment)) return back(c.co.invalid);
  if (parsed.length === 0) return back(c.co.emptyCart);

  const products = await getProducts(env);
  const cart = priceCart(parsed, products, settings.shipping_piasters);
  if (cart.lines.length === 0) return back(c.co.emptyCart);

  const id = crypto.randomUUID();
  const orderNumber = orderNumberFor(new Date(), randomSuffix());
  const statements = [
    env.DB.prepare(`insert into orders (id, order_number, customer_name, phone, governorate, address, notes, payment_method, subtotal_piasters, shipping_piasters, total_piasters, status, locale)
      values (?,?,?,?,?,?,?,?,?,?,?,?,?)`).bind(id, orderNumber, name, normalizePhone(phoneRaw), governorate, address, notes, payment, cart.subtotal, cart.shipping, cart.total, "new", locale),
    ...cart.lines.map((l) => env.DB.prepare(`insert into order_items (id, order_id, product_id, name_ar, name_en, unit_price_piasters, quantity, line_total_piasters) values (?,?,?,?,?,?,?,?)`)
      .bind(crypto.randomUUID(), id, l.productId, l.nameAr, l.nameEn, l.unitPrice, l.quantity, l.lineTotal)),
  ];
  await env.DB.batch(statements);
  return redirect(`/${locale}/order/${orderNumber}`);
}
