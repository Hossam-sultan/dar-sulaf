import { esc, formatEgp, GOVERNORATES, GOVERNORATES_EN } from "./util.js";
import { jarSvg, beeSvg } from "./jar.js";

const nm = (p, locale) => (locale === "en" ? p.name_en : p.name_ar);
const tg = (p, locale) => (locale === "en" ? p.tagline_en : p.tagline_ar);
const ds = (p, locale) => (locale === "en" ? p.description_en : p.description_ar);

export function productCard(p, locale, c, wa) {
  const priced = p.price_piasters !== null && p.price_piasters !== undefined;
  const waText = encodeURIComponent(locale === "en" ? `Hello Dar Sulaf, I would like to order ${p.name_en}` : `السلام عليكم، عايز أطلب ${p.name_ar}`);
  return `<article class="card product">
    <a class="art" href="/${locale}/shop/${p.slug}"><div class="honeycomb"></div>${jarSvg(p.jar_tone, tg(p, locale), "jar")}</a>
    <div class="body">
      <div style="display:flex;justify-content:space-between;gap:.5rem;align-items:flex-start">
        <h3><a href="/${locale}/shop/${p.slug}">${esc(nm(p, locale))}</a></h3>
        <span class="chip" style="flex:none">${locale === "en" ? "500 g" : "نصف كيلو"}</span>
      </div>
      <p class="desc">${esc(ds(p, locale))}</p>
      <div class="foot">
        ${priced ? `<span class="pricetag">${formatEgp(Number(p.price_piasters), locale)}</span>
          <button class="btn btn-primary btn-sm" type="button" data-add="${esc(p.id)}">${esc(c.addToCart)}</button>`
        : `<span class="noprice">${esc(c.noPriceYet)}</span>
          <a class="btn btn-honey btn-sm" href="https://wa.me/${esc(wa)}?text=${waText}" target="_blank" rel="noreferrer">${esc(c.orderOnWhatsApp)}</a>`}
      </div>
    </div></article>`;
}

export function home({ locale, c, settings, products }) {
  const bundle = products.find((p) => p.slug === "family-bundle") || products.find((p) => p.price_piasters !== null);
  const singles = products.filter((p) => !bundle || p.id !== bundle.id);
  const wa = settings.whatsapp_intl;
  return `
<section class="hero"><div class="honeycomb bg"></div><div class="glow"></div>
  <div class="wrap inner">
    <div class="fadeup">
      <p class="eyebrow">${esc(c.hero.eyebrow)}</p>
      <h1 style="margin-top:.9rem">${esc(c.hero.title)}</h1>
      <p class="lead">${esc(c.hero.body)}</p>
      <div class="cta"><a class="btn btn-primary" href="/${locale}/shop">${esc(c.hero.cta)} <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="transform:rotate(${locale === "ar" ? 180 : 0}deg)"><path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <a class="btn btn-ghost" href="https://wa.me/${esc(wa)}" target="_blank" rel="noreferrer">${esc(c.hero.cta2)}</a></div>
      <div class="facts"><span><i></i>${locale === "en" ? "Half-kilo jars" : "برطمان نصف كيلو"}</span><span><i></i>${locale === "en" ? "Delivery across Egypt" : "توصيل لكل المحافظات"}</span><span><i></i>${locale === "en" ? "Cash on delivery" : "دفع عند الاستلام"}</span></div>
    </div>
    <div class="stage">
      <div class="hexbg hex"></div>
      <div class="jars">${jarSvg("cream", locale === "en" ? "Royal blend" : "خلطة ملكية", "jar side")}${jarSvg("light", locale === "en" ? "Clover" : "برسيم", "jar")}${jarSvg("dark", locale === "en" ? "Black seed" : "حبة البركة", "jar side r")}</div>
      <div class="bee1">${beeSvg()}</div><div class="bee2">${beeSvg()}</div>
    </div>
  </div>
</section>
${bundle ? `<section class="bundle"><div class="honeycomb-soft" style="position:absolute;inset:0"></div><div class="wrap inner">
  <div>${jarSvg("bundle", null, "jar")}</div>
  <div>
    <p class="eyebrow" style="color:rgba(226,166,59,.9)">${esc(c.bundle.label)}</p>
    <h2 style="margin-top:.6rem">${esc(c.bundle.title)}</h2>
    <p class="body">${esc(c.bundle.body)}</p>
    <ul>${c.bundle.includes.map((l) => `<li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#e2a63b" stroke-width="2.4"><path d="M4 12.5l5 5L20 6.5" stroke-linecap="round" stroke-linejoin="round"/></svg>${esc(l)}</li>`).join("")}</ul>
    <div class="buy"><span class="price">${formatEgp(Number(bundle.price_piasters || 0), locale)}</span>
      <button class="btn btn-honey" type="button" data-add="${esc(bundle.id)}">${esc(c.bundle.cta)}</button></div>
  </div></div></section>` : ""}
<section class="section"><div class="wrap">
  <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:1rem">
    <div><p class="eyebrow">${esc(c.catalogue.label)}</p><h2 style="margin-top:.6rem">${esc(c.catalogue.title)}</h2><p class="lead" style="margin-top:.6rem;max-width:34rem">${esc(c.catalogue.body)}</p></div>
    <a class="btn btn-ghost" href="/${locale}/shop">${esc(c.browse)}</a></div>
  <div class="grid c4">${singles.map((p) => productCard(p, locale, c, wa)).join("")}</div>
</div></section>
<section class="section why"><div class="honeycomb" style="position:absolute;inset:0;opacity:.7"></div><div class="wrap" style="position:relative">
  <p class="eyebrow">${esc(c.why.label)}</p><h2 style="margin-top:.6rem;max-width:36rem">${esc(c.why.title)}</h2>
  <div class="grid c3">${c.why.items.map((it, i) => `<div class="card"><div class="num hex">${["١","٢","٣"][i]}</div><h3>${esc(it.title)}</h3><p>${esc(it.body)}</p></div>`).join("")}</div>
</div></section>
<section class="section"><div class="wrap"><div class="card storycard"><div class="honeycomb"></div><div class="inner">
  <div><p class="eyebrow">${esc(c.storyTeaser.label)}</p><h2 style="margin-top:.6rem">${esc(c.storyTeaser.title)}</h2><p class="lead" style="margin-top:.7rem;max-width:32rem">${esc(c.storyTeaser.body)}</p>
  <a class="btn btn-primary" style="margin-top:1.4rem" href="/${locale}/story">${esc(c.storyTeaser.cta)}</a></div>
  <div>${jarSvg("nuts", locale === "en" ? "With nuts" : "مكسرات", "jar")}</div>
</div></div></div></section>
<div class="wrap"><div class="waband"><h2>${locale === "en" ? "Not sure which jar? Ask us." : "مش عارف تختار إيه؟ اسألنا."}</h2>
  <p>${locale === "en" ? "We answer on WhatsApp from 10 am to 10 pm." : "بنجاوب على واتساب من ١٠ الصبح لـ ١٠ بالليل."}</p>
  <a class="btn btn-primary" style="margin-top:1.4rem" href="https://wa.me/${esc(wa)}" target="_blank" rel="noreferrer">${esc(settings.whatsapp)}</a></div></div>`;
}

export function shopPage({ locale, c, settings, products }) {
  return `<div class="pagehead"><div class="honeycomb"></div><div class="wrap inner">
    <p class="eyebrow">${esc(c.catalogue.label)}</p><h1 style="margin-top:.6rem;font-size:clamp(2.2rem,4.5vw,3.1rem)">${esc(c.catalogue.title)}</h1>
    <p class="lead" style="margin-top:.7rem;max-width:34rem">${esc(c.catalogue.body)}</p>
    <div class="grid c4" style="padding-bottom:2rem">${products.map((p) => productCard(p, locale, c, settings.whatsapp_intl)).join("")}</div>
  </div></div>`;
}

export function productPage({ locale, c, settings, product, others }) {
  const priced = product.price_piasters !== null && product.price_piasters !== undefined;
  const waText = encodeURIComponent(locale === "en" ? `Hello Dar Sulaf, I would like to order ${product.name_en}` : `السلام عليكم، عايز أطلب ${product.name_ar}`);
  return `<div class="wrap">
    <div class="crumb" style="padding-top:1.5rem"><a href="/${locale}/shop">${esc(c.nav.shop)}</a> / <span>${esc(nm(product, locale))}</span></div>
    <div class="pdp">
      <div class="art"><div class="honeycomb"></div>${jarSvg(product.jar_tone, tg(product, locale), "jar")}</div>
      <div style="padding-top:.5rem">
        <p class="eyebrow">${esc(tg(product, locale))}</p>
        <h1 style="margin-top:.5rem">${esc(nm(product, locale))}</h1>
        <p class="desc">${esc(ds(product, locale))}</p>
        <div class="chips"><span class="chip">${locale === "en" ? "500 g jar" : "برطمان ٥٠٠ جم"}</span><span class="chip">${locale === "en" ? "Gold lid" : "غطاء ذهبي"}</span><span class="chip">${locale === "en" ? "Egyptian honey" : "عسل مصري"}</span></div>
        <div class="rule"></div>
        ${priced ? `<div class="buyrow"><span class="price">${formatEgp(Number(product.price_piasters), locale)}</span>
            <button class="btn btn-honey" type="button" data-add="${esc(product.id)}">${esc(c.addToCart)}</button></div>`
          : `<div class="nopricebox"><strong>${esc(c.noPriceYet)}</strong><p>${esc(c.noPriceNote)}</p>
             <a class="btn btn-honey" style="margin-top:.9rem" href="https://wa.me/${esc(settings.whatsapp_intl)}?text=${waText}" target="_blank" rel="noreferrer">${esc(c.orderOnWhatsApp)} · ${esc(settings.whatsapp)}</a></div>`}
        <ul class="ticks">
          <li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c8850f" stroke-width="2.4"><path d="M4 12.5l5 5L20 6.5" stroke-linecap="round" stroke-linejoin="round"/></svg>${locale === "en" ? "Cash on delivery available" : "الدفع عند الاستلام متاح"}</li>
          <li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c8850f" stroke-width="2.4"><path d="M4 12.5l5 5L20 6.5" stroke-linecap="round" stroke-linejoin="round"/></svg>${locale === "en" ? "Delivery across Egypt" : "توصيل لكل محافظات مصر"}</li>
          <li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c8850f" stroke-width="2.4"><path d="M4 12.5l5 5L20 6.5" stroke-linecap="round" stroke-linejoin="round"/></svg>${locale === "en" ? "Any problem with the jar? Message us" : "أي مشكلة في البرطمان؟ كلمنا"}</li>
        </ul>
      </div>
    </div>
    ${others.length ? `<section class="section"><h2>${locale === "en" ? "More from the shelf" : "كمان من الرف"}</h2>
      <div class="grid c3">${others.map((p) => productCard(p, locale, c, settings.whatsapp_intl)).join("")}</div></section>` : ""}
  </div>`;
}

export function cartPage({ locale, c }) {
  return `<div class="wrap" style="max-width:760px;padding-top:2.5rem">
    <h1 style="font-size:clamp(2rem,4vw,2.7rem)">${esc(c.cart)}</h1>
    <p class="lead" style="margin-top:.4rem">${esc(c.cartEmptyBody)}</p>
    <div class="card" style="margin-top:1.5rem;padding:1.2rem 1.4rem" data-cart-items></div>
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;margin-top:1.2rem">
      <p style="font-size:14px;color:rgba(74,53,36,.8)">${esc(c.subtotal)}: <b data-cart-subtotal style="color:var(--cocoa)"></b></p>
      <a class="btn btn-honey" href="/${locale}/checkout" data-cart-checkout>${esc(c.checkout)}</a>
    </div>
    <p style="margin-top:1rem"><a class="linkbtn" style="font-size:13px" href="/${locale}/shop">${esc(c.browse)}</a></p>
  </div>`;
}

export function checkoutPage({ locale, c, settings, lines, error }) {
  const govs = locale === "en" ? GOVERNORATES_EN : GOVERNORATES;
  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
  const shipping = lines.length ? settings.shipping_piasters : 0;
  const total = subtotal + shipping;
  const itemsJson = esc(JSON.stringify(lines.map((l) => ({ productId: l.productId, quantity: l.quantity }))));
  if (!lines.length) {
    return `<div class="wrap" style="max-width:640px;padding-top:3rem"><h1 style="font-size:2rem">${esc(c.co.title)}</h1>
      <div class="card" style="margin-top:1.5rem;padding:2.5rem;text-align:center"><p class="display" style="font-size:19px">${esc(c.co.emptyCart)}</p>
      <a class="btn btn-primary" style="margin-top:1.2rem" href="/${locale}/shop">${esc(c.browse)}</a></div></div>`;
  }
  return `<div class="wrap" style="padding-top:2.5rem">
    <h1 style="font-size:clamp(2rem,4vw,2.7rem)">${esc(c.co.title)}</h1><p class="lead" style="margin-top:.4rem">${esc(c.co.lead)}</p>
    ${error ? `<div class="alert">${esc(error)}</div>` : ""}
    <form class="checkout" method="post" action="/${locale}/checkout">
      <input type="hidden" name="items" value="${itemsJson}">
      <div>
        <div class="form-grid two">
          <div><label class="label" for="name">${esc(c.co.name)}</label><input class="field" id="name" name="name" required minlength="3" autocomplete="name"></div>
          <div><label class="label" for="phone">${esc(c.co.phone)}</label><input class="field" id="phone" name="phone" required inputmode="tel" placeholder="01xxxxxxxxx" autocomplete="tel"></div>
        </div>
        <div style="margin-top:1rem"><label class="label" for="governorate">${esc(c.co.governorate)}</label>
          <select class="field" id="governorate" name="governorate" required><option value="">${esc(c.co.chooseGov)}</option>${govs.map((g) => `<option>${esc(g)}</option>`).join("")}</select></div>
        <div style="margin-top:1rem"><label class="label" for="address">${esc(c.co.address)}</label><textarea class="field" id="address" name="address" rows="3" required minlength="8" autocomplete="street-address"></textarea></div>
        <div style="margin-top:1rem"><label class="label" for="notes">${esc(c.co.notes)}</label><textarea class="field" id="notes" name="notes" rows="2" placeholder="${esc(c.co.notesPlaceholder)}"></textarea></div>
        <p class="label" style="margin-top:1.4rem">${esc(c.co.payment)}</p>
        <label class="paylabel"><input type="radio" name="payment" value="cod" checked><span><strong>${esc(c.co.cod)}</strong><small>${esc(c.co.codNote)}</small></span></label>
        <label class="paylabel"><input type="radio" name="payment" value="instapay"><span><strong>${esc(c.co.instapay)}</strong><small>${esc(c.co.walletNote)}</small></span></label>
        <label class="paylabel"><input type="radio" name="payment" value="vodafone_cash"><span><strong>${esc(c.co.vodafone)}</strong><small>${esc(c.co.walletNote)}</small></span></label>
      </div>
      <aside class="card summary">
        <h2 class="display" style="font-size:18px;margin-bottom:1rem">${esc(c.co.summary)}</h2>
        ${lines.map((l) => `<div class="sumrow"><span>${esc(locale === "en" ? l.nameEn : l.nameAr)} <span style="color:rgba(74,53,36,.6)">× ${l.quantity}</span></span><span>${formatEgp(l.lineTotal, locale)}</span></div>`).join("")}
        <div class="rule"></div>
        <div class="sumrow"><span style="color:rgba(74,53,36,.75)">${esc(c.subtotal)}</span><span>${formatEgp(subtotal, locale)}</span></div>
        <div class="sumrow"><span style="color:rgba(74,53,36,.75)">${esc(c.shipping)}</span><span>${shipping === 0 ? esc(c.freeDelivery) : formatEgp(shipping, locale)}</span></div>
        <div class="sumrow total"><span>${esc(c.total)}</span><span>${formatEgp(total, locale)}</span></div>
        <button class="btn btn-honey" style="width:100%;margin-top:1.2rem" type="submit">${esc(c.co.place)}</button>
        <p style="text-align:center;font-size:11.5px;color:rgba(74,53,36,.6);margin-top:.8rem">${locale === "en" ? "Questions? WhatsApp " : "أي سؤال؟ واتساب "}${esc(settings.whatsapp)}</p>
      </aside>
    </form></div>`;
}

export function orderPage({ locale, c, settings, order, items }) {
  const waText = encodeURIComponent(locale === "en" ? `Hello Dar Sulaf, my order is ${order.order_number}` : `السلام عليكم، طلبي رقم ${order.order_number}`);
  return `<div class="wrap" style="max-width:760px;padding-top:2.5rem"><div class="card" style="padding:2rem">
    <div style="display:flex;align-items:center;gap:.8rem"><span class="hex" style="width:44px;height:44px;display:grid;place-items:center;background:rgba(226,166,59,.25)"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8a5a06" stroke-width="2.4"><path d="M4 12.5l5 5L20 6.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      <h1 style="font-size:clamp(1.7rem,3.4vw,2.2rem)">${esc(c.order.thanks)}</h1></div>
    <p class="lead" style="margin-top:.8rem">${esc(c.order.lead)}</p>
    <div class="grid2" style="margin-top:1.4rem">
      <div class="stat"><small>${esc(c.order.number)}</small><b class="bignum">${esc(order.order_number)}</b></div>
      <div class="stat"><small>${esc(c.order.status)}</small><b>${esc(c.statuses[order.status] || order.status)}</b></div>
    </div>
    <div class="rule"></div>
    ${items.map((it) => `<div class="sumrow"><span>${esc(locale === "en" ? it.name_en : it.name_ar)} <span style="color:rgba(74,53,36,.6)">× ${it.quantity}</span></span><span>${formatEgp(Number(it.line_total_piasters), locale)}</span></div>`).join("")}
    <div class="rule"></div>
    <div class="sumrow"><span style="color:rgba(74,53,36,.75)">${esc(c.subtotal)}</span><span>${formatEgp(Number(order.subtotal_piasters), locale)}</span></div>
    <div class="sumrow"><span style="color:rgba(74,53,36,.75)">${esc(c.shipping)}</span><span>${Number(order.shipping_piasters) === 0 ? esc(c.freeDelivery) : formatEgp(Number(order.shipping_piasters), locale)}</span></div>
    <div class="sumrow total"><span>${esc(c.total)}</span><span>${formatEgp(Number(order.total_piasters), locale)}</span></div>
    <div class="sumrow" style="margin-top:.6rem"><span style="color:rgba(74,53,36,.7);font-size:13px">${esc(c.co.payment)}</span><span style="font-size:13px">${esc(c.payments[order.payment_method] || order.payment_method)}</span></div>
    <div style="display:flex;flex-wrap:wrap;gap:.7rem;margin-top:1.5rem">
      <a class="btn btn-honey" href="https://wa.me/${esc(settings.whatsapp_intl)}?text=${waText}" target="_blank" rel="noreferrer">${esc(c.order.contactWhatsApp)}</a>
      <a class="btn btn-ghost" href="/${locale}/track">${esc(c.order.track)}</a></div>
  </div></div>`;
}

export function trackPage({ locale, c, result, error }) {
  return `<div class="wrap" style="max-width:560px;padding-top:2.5rem">
    <h1 style="font-size:clamp(2rem,4vw,2.5rem)">${esc(c.track.title)}</h1><p class="lead" style="margin-top:.4rem">${esc(c.track.body)}</p>
    <form class="card" style="padding:1.5rem;margin-top:1.5rem" method="post" action="/${locale}/track">
      <div><label class="label" for="orderNumber">${esc(c.track.number)}</label><input class="field" id="orderNumber" name="orderNumber" required placeholder="DS-261229-ABCD"></div>
      <div style="margin-top:1rem"><label class="label" for="phone">${esc(c.track.phone)}</label><input class="field" id="phone" name="phone" required inputmode="tel" placeholder="01xxxxxxxxx"></div>
      ${error ? `<div class="alert">${esc(error)}</div>` : ""}
      ${result ? `<div class="okbox"><b class="bignum">${esc(result.order.order_number)}</b><p style="margin-top:.3rem">${esc(c.statuses[result.order.status] || result.order.status)}</p>
        <a class="linkbtn" style="font-size:13px" href="/${locale}/order/${esc(result.order.order_number)}">${esc(c.order.items)}</a></div>` : ""}
      <button class="btn btn-primary" style="width:100%;margin-top:1.2rem" type="submit">${esc(c.track.submit)}</button>
    </form></div>`;
}

export function storyPage({ locale, c, settings }) {
  return `<div class="pagehead"><div class="honeycomb"></div><div class="wrap inner">
    <p class="eyebrow">${esc(c.story.label)}</p><h1 style="margin-top:.5rem;font-size:clamp(2.2rem,4.6vw,3.2rem)">${esc(c.story.title)}</h1>
    <div style="display:grid;gap:2rem;margin-top:2rem" class="pdp">
      <div style="display:grid;gap:1rem">${c.story.paragraphs.map((p) => `<p class="lead">${esc(p)}</p>`).join("")}</div>
      <div>${jarSvg("dark", locale === "en" ? "Black seed" : "حبة البركة", "jar")}</div>
    </div>
    <div class="card" style="display:grid;gap:1rem;padding:1.8rem;margin-top:2.5rem;text-align:center" class="grid c3">
      ${[["٤", locale === "en" ? "flavours" : "نكهات"], ["٥٠٠", locale === "en" ? "grams per jar" : "جرام في البرطمان"], ["٢٧", locale === "en" ? "governorates" : "محافظة"]].map(([n, t]) => `<div><p class="display" style="font-size:28px;color:var(--amber)">${esc(n)}</p><p style="font-size:13px;color:rgba(74,53,36,.7)">${esc(t)}</p></div>`).join("")}
    </div>
    <div class="waband" style="margin-top:2.5rem;text-align:start"><h2 style="font-size:1.7rem">${locale === "en" ? "Questions about a jar?" : "عندك سؤال عن برطمان؟"}</h2>
      <p style="margin:.6rem 0 0">${locale === "en" ? "We answer on WhatsApp from 10 am to 10 pm." : "بنجاوب على واتساب من ١٠ الصبح لـ ١٠ بالليل."}</p>
      <a class="btn btn-primary" style="margin-top:1.2rem" href="https://wa.me/${esc(settings.whatsapp_intl)}" target="_blank" rel="noreferrer">${esc(settings.whatsapp)}</a></div>
  </div></div>`;
}

export function contactPage({ locale, c, settings }) {
  return `<div class="wrap" style="max-width:760px;padding-top:2.5rem">
    <p class="eyebrow">${esc(c.contact.label)}</p><h1 style="margin-top:.5rem;font-size:clamp(2rem,4vw,2.7rem)">${esc(c.contact.title)}</h1>
    <p class="lead" style="margin-top:.7rem;max-width:32rem">${esc(c.contact.body)}</p>
    <div class="grid c2" style="margin-top:1.6rem">
      <a class="card" style="padding:1.4rem" href="https://wa.me/${esc(settings.whatsapp_intl)}" target="_blank" rel="noreferrer"><p class="eyebrow">${esc(c.contact.whatsapp)}</p><p class="display" style="font-size:24px;margin-top:.4rem" dir="ltr">${esc(settings.whatsapp)}</p><p style="font-size:13px;color:rgba(74,53,36,.7);margin-top:.2rem">${esc(c.contact.hours)}</p></a>
      <a class="card" style="padding:1.4rem" href="tel:${esc(settings.whatsapp_intl)}"><p class="eyebrow">${esc(c.contact.call)}</p><p class="display" style="font-size:24px;margin-top:.4rem" dir="ltr">${esc(settings.whatsapp)}</p><p style="font-size:13px;color:rgba(74,53,36,.7);margin-top:.2rem">${esc(c.contact.hours)}</p></a>
    </div></div>`;
}

export function notFoundPage({ locale, c }) {
  return `<div class="wrap" style="max-width:520px;text-align:center;padding:5rem 1rem">
    <p class="display" style="font-size:48px;color:var(--amber)">٤٠٤</p>
    <h1 style="font-size:24px;margin-top:.6rem">${locale === "en" ? "Page not found" : "الصفحة مش موجودة"}</h1>
    <p style="color:rgba(74,53,36,.75);margin-top:.5rem">${locale === "en" ? "The link may be old or mistyped." : "يمكن اللينك قديم أو اتكتب غلط."}</p>
    <a class="btn btn-primary" style="margin-top:1.4rem" href="/${locale}/shop">${esc(c.nav.shop)}</a></div>`;
}
