import { esc, formatEgp, formatDateTime } from "./util.js";

export function adminNav(locale, c, active) {
  const items = [["", c.admin.dashboard], ["/orders", c.admin.orders], ["/products", c.admin.products], ["/settings", c.admin.settings]];
  return `<div class="adnav">${items.map(([p, label]) => `<a href="/${locale}/admin${p}" class="${active === p ? "on" : ""}">${esc(label)}</a>`).join("")}</div>`;
}

export function adminBar(locale, c, email) {
  return `<div class="adminbar"><div><small>${esc(c.brand)} · admin</small><span dir="ltr" style="font-size:13.5px;color:rgba(251,245,233,.75)">${esc(email)}</span></div>
    <form method="post" action="/${locale}/admin/logout"><button class="btn btn-ghost btn-sm" style="color:#fbf5e9;border-color:rgba(251,245,233,.3)" type="submit">${esc(c.admin.signOut)}</button></form></div>`;
}

export function loginPage({ locale, c, error }) {
  return `<div class="wrap" style="max-width:430px;padding-top:3.5rem"><div class="card" style="padding:1.8rem">
    <h1 class="display" style="font-size:23px">${esc(c.admin.login)}</h1>
    ${error ? `<div class="alert">${esc(c.admin.badLogin)}</div>` : ""}
    <form method="post" action="/${locale}/admin/login" style="margin-top:1.2rem">
      <div><label class="label" for="email">${esc(c.admin.email)}</label><input class="field" id="email" name="email" type="email" required autocomplete="username" dir="ltr"></div>
      <div style="margin-top:.9rem"><label class="label" for="password">${esc(c.admin.password)}</label><input class="field" id="password" name="password" type="password" required autocomplete="current-password" dir="ltr"></div>
      <button class="btn btn-primary" style="width:100%;margin-top:1.2rem" type="submit">${esc(c.admin.signIn)}</button>
    </form></div></div>`;
}

export function dashboardPage({ locale, c, email, stats }) {
  return `${adminBar(locale, c, email)}${adminNav(locale, c, "")}
  <div class="grid2" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))">
    <div class="stat"><small>${esc(c.admin.revenueToday)}</small><b>${formatEgp(stats.revenueToday, locale)}</b></div>
    <div class="stat"><small>${esc(c.admin.ordersToday)}</small><b>${stats.ordersToday}</b></div>
    <div class="stat"><small>${esc(c.admin.openOrders)}</small><b>${stats.openOrders}</b></div>
    <div class="stat"><small>${esc(c.admin.revenueTotal)}</small><b>${formatEgp(stats.revenueTotal, locale)}</b></div>
  </div>
  <div class="grid c2" style="margin-top:1.5rem;align-items:start">
    <div class="card" style="overflow:hidden">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:1rem 1.2rem;border-bottom:1px solid rgba(226,166,59,.15)">
        <h2 class="display" style="font-size:17px">${esc(c.admin.recentOrders)}</h2><a href="/${locale}/admin/orders" style="font-size:13px;color:var(--amber);text-decoration:underline">${esc(c.admin.orders)}</a></div>
      ${stats.recent.length ? stats.recent.map((o) => `<a href="/${locale}/admin/orders/${esc(o.id)}" style="display:flex;justify-content:space-between;gap:1rem;padding:.85rem 1.2rem;border-bottom:1px solid rgba(226,166,59,.1)">
        <span><b class="bignum" style="font-size:14px">${esc(o.order_number)}</b><span style="display:block;font-size:12.5px;color:rgba(74,53,36,.7)">${esc(o.customer_name)} · ${esc(o.governorate)}</span></span>
        <span style="text-align:end"><b style="font-size:13.5px">${formatEgp(Number(o.total_piasters), locale)}</b><span style="display:block;font-size:12px;color:rgba(74,53,36,.6)">${esc(c.statuses[o.status] || o.status)}</span></span></a>`).join("")
        : `<p style="padding:1.2rem;font-size:13.5px;color:rgba(74,53,36,.7)">${esc(c.admin.noOrders)}</p>`}
    </div>
    <div class="card" style="padding:1.2rem"><h2 class="display" style="font-size:17px">${esc(c.admin.topProducts)}</h2>
      ${stats.topProducts.length ? stats.topProducts.map((p) => `<div class="sumrow" style="margin-top:.6rem"><span>${esc(locale === "en" ? p.nameEn : p.nameAr)}</span><b>${p.quantity}</b></div>`).join("")
        : `<p style="margin-top:.8rem;font-size:13.5px;color:rgba(74,53,36,.7)">${esc(c.admin.noOrders)}</p>`}
    </div>
  </div>`;
}

export function ordersPage({ locale, c, email, orders }) {
  return `${adminBar(locale, c, email)}${adminNav(locale, c, "/orders")}
  <div class="card" style="overflow:hidden">
    <div style="padding:1rem 1.2rem;border-bottom:1px solid rgba(226,166,59,.15)"><h1 class="display" style="font-size:19px">${esc(c.admin.orders)}</h1><p style="font-size:12.5px;color:rgba(74,53,36,.6)">${orders.length}</p></div>
    ${orders.length ? `<div style="overflow-x:auto"><table><thead><tr><th>#</th><th>${esc(c.admin.customer)}</th><th>${esc(c.co.governorate)}</th><th>${esc(c.total)}</th><th>${esc(c.order.status)}</th><th>Date</th></tr></thead><tbody>
      ${orders.map((o) => `<tr><td><a href="/${locale}/admin/orders/${esc(o.id)}" class="bignum" style="font-size:13px;color:var(--amber);text-decoration:underline">${esc(o.order_number)}</a></td>
        <td>${esc(o.customer_name)}<span style="display:block;font-size:12px;color:rgba(74,53,36,.6)" dir="ltr">${esc(o.phone)}</span></td>
        <td style="font-size:13px">${esc(o.governorate)}</td><td><b>${formatEgp(Number(o.total_piasters), locale)}</b></td>
        <td>${esc(c.statuses[o.status] || o.status)}</td><td style="font-size:12.5px;color:rgba(74,53,36,.7)">${formatDateTime(o.created_at, locale)}</td></tr>`).join("")}
    </tbody></table></div>` : `<p style="padding:1.2rem;font-size:13.5px;color:rgba(74,53,36,.7)">${esc(c.admin.noOrders)}</p>`}
  </div>`;
}

export function orderDetailPage({ locale, c, email, order, items }) {
  const statuses = ["new", "confirmed", "packed", "shipped", "delivered", "cancelled"];
  return `${adminBar(locale, c, email)}${adminNav(locale, c, "/orders")}
  <div class="grid c2" style="align-items:start">
    <div class="card" style="padding:1.4rem">
      <div style="display:flex;justify-content:space-between;gap:1rem;align-items:center"><h1 class="display bignum" style="font-size:19px">${esc(order.order_number)}</h1>
        <a href="/${locale}/admin/orders" style="font-size:13px;color:var(--amber);text-decoration:underline">${esc(c.admin.orders)}</a></div>
      <p style="font-size:12.5px;color:rgba(74,53,36,.6);margin-top:.2rem">${formatDateTime(order.created_at, locale)}</p>
      <div class="grid2" style="margin-top:1.2rem">
        <div><small class="eyebrow" style="font-size:10px">${esc(c.admin.customer)}</small><p style="font-size:14px">${esc(order.customer_name)}</p></div>
        <div><small class="eyebrow" style="font-size:10px">${esc(c.co.phone)}</small><p style="font-size:14px" dir="ltr">${esc(order.phone)}</p></div>
        <div><small class="eyebrow" style="font-size:10px">${esc(c.co.governorate)}</small><p style="font-size:14px">${esc(order.governorate)}</p></div>
        <div><small class="eyebrow" style="font-size:10px">${esc(c.co.payment)}</small><p style="font-size:14px">${esc(c.payments[order.payment_method] || order.payment_method)}</p></div>
      </div>
      <div style="margin-top:1rem"><small class="eyebrow" style="font-size:10px">${esc(c.co.address)}</small><p style="font-size:14px">${esc(order.address)}</p></div>
      ${order.notes ? `<div style="margin-top:.8rem"><small class="eyebrow" style="font-size:10px">${esc(c.co.notes)}</small><p style="font-size:14px">${esc(order.notes)}</p></div>` : ""}
      <div class="rule"></div>
      ${items.map((it) => `<div class="sumrow"><span>${esc(locale === "en" ? it.name_en : it.name_ar)} <span style="color:rgba(74,53,36,.6)">× ${it.quantity}</span></span><b>${formatEgp(Number(it.line_total_piasters), locale)}</b></div>`).join("")}
      <div class="rule"></div>
      <div class="sumrow"><span style="color:rgba(74,53,36,.75)">${esc(c.subtotal)}</span><span>${formatEgp(Number(order.subtotal_piasters), locale)}</span></div>
      <div class="sumrow"><span style="color:rgba(74,53,36,.75)">${esc(c.shipping)}</span><span>${formatEgp(Number(order.shipping_piasters), locale)}</span></div>
      <div class="sumrow total"><span>${esc(c.total)}</span><span>${formatEgp(Number(order.total_piasters), locale)}</span></div>
    </div>
    <aside class="card" style="padding:1.4rem">
      <h2 class="display" style="font-size:17px">${esc(c.admin.changeStatus)}</h2>
      <form method="post" action="/${locale}/admin/orders/${esc(order.id)}/status" style="margin-top:.9rem">
        <select class="field" name="status">${statuses.map((s) => `<option value="${s}"${order.status === s ? " selected" : ""}>${esc(c.statuses[s])}</option>`).join("")}</select>
        <button class="btn btn-primary" style="width:100%;margin-top:.8rem" type="submit">${esc(c.admin.save)}</button>
      </form>
      <div class="rule"></div>
      <a class="btn btn-ghost" style="width:100%" href="tel:${esc(order.phone)}" dir="ltr">${esc(order.phone)}</a>
      <a class="btn btn-honey" style="width:100%;margin-top:.6rem" href="https://wa.me/${esc(String(order.phone).replace(/^0/, "20"))}" target="_blank" rel="noreferrer">WhatsApp</a>
    </aside>
  </div>`;
}

export function productsPage({ locale, c, email, products, saved }) {
  return `${adminBar(locale, c, email)}${adminNav(locale, c, "/products")}
  <div class="card" style="padding:1.2rem;margin-bottom:1rem"><h1 class="display" style="font-size:19px">${esc(c.admin.products)}</h1>
    <p style="font-size:12.5px;color:rgba(74,53,36,.65);margin-top:.2rem">${esc(c.admin.priceHint)}</p>
    ${saved ? `<div class="okbox">${esc(c.admin.saved)}</div>` : ""}</div>
  ${products.map((p) => `<form class="card" method="post" action="/${locale}/admin/products/${esc(p.id)}" style="padding:1.1rem;margin-bottom:.8rem;display:grid;gap:1rem;grid-template-columns:1.4fr repeat(3,minmax(0,.6fr)) auto;align-items:end">
    <div><b style="font-size:14.5px">${esc(locale === "en" ? p.name_en : p.name_ar)}</b>
      <span style="display:block;font-size:12px;color:rgba(74,53,36,.6)" dir="ltr">${esc(p.slug)}</span>
      <span style="display:block;font-size:12px;color:rgba(74,53,36,.6);margin-top:.2rem">${p.price_piasters === null ? esc(c.noPriceYet) : formatEgp(Number(p.price_piasters), locale)}</span></div>
    <div><label class="label" for="price-${esc(p.id)}">${esc(c.admin.priceEgp)}</label><input class="field" id="price-${esc(p.id)}" name="price" type="number" step="0.01" min="0" dir="ltr" value="${p.price_piasters === null ? "" : Number(p.price_piasters) / 100}" placeholder="—"></div>
    <div><label class="label" for="stock-${esc(p.id)}">${esc(c.admin.stock)}</label><input class="field" id="stock-${esc(p.id)}" name="stock" type="number" min="0" dir="ltr" value="${p.stock_quantity}"></div>
    <div style="display:flex;align-items:center;gap:.4rem;padding-bottom:.6rem"><input id="active-${esc(p.id)}" name="active" type="checkbox" ${p.is_active ? "checked" : ""} style="accent-color:var(--honey-deep)"><label for="active-${esc(p.id)}" style="font-size:13.5px">${esc(c.admin.active)}</label></div>
    <button class="btn btn-primary btn-sm" type="submit">${esc(c.admin.save)}</button>
  </form>`).join("")}`;
}

export function settingsPage({ locale, c, email, settings, saved }) {
  return `${adminBar(locale, c, email)}${adminNav(locale, c, "/settings")}
  <form class="card" method="post" action="/${locale}/admin/settings" style="padding:1.4rem;max-width:640px">
    <h1 class="display" style="font-size:19px">${esc(c.admin.settings)}</h1>
    ${saved ? `<div class="okbox">${esc(c.admin.saved)}</div>` : ""}
    <div style="margin-top:1rem"><label class="label" for="whatsapp">${esc(c.admin.whatsapp)}</label><input class="field" id="whatsapp" name="whatsapp" dir="ltr" value="${esc(settings.whatsapp)}"></div>
    <div style="margin-top:1rem"><label class="label" for="shipping">${esc(c.admin.shippingFee)}</label><input class="field" id="shipping" name="shipping" type="number" step="0.01" min="0" dir="ltr" value="${settings.shipping_piasters / 100}"></div>
    <div style="margin-top:1rem"><label class="label" for="announcementAr">${esc(c.admin.announcementAr)}</label><input class="field" id="announcementAr" name="announcementAr" value="${esc(settings.announcementAr)}"></div>
    <div style="margin-top:1rem"><label class="label" for="announcementEn">${esc(c.admin.announcementEn)}</label><input class="field" id="announcementEn" name="announcementEn" dir="ltr" value="${esc(settings.announcementEn)}"></div>
    <div style="display:flex;align-items:center;gap:.5rem;margin-top:1.1rem"><input id="paused" name="paused" type="checkbox" ${settings.ordersPaused ? "checked" : ""} style="accent-color:var(--honey-deep)"><label for="paused" style="font-size:14px">${esc(c.admin.pauseOrders)}</label></div>
    <button class="btn btn-primary" style="margin-top:1.3rem" type="submit">${esc(c.admin.save)}</button>
  </form>`;
}
