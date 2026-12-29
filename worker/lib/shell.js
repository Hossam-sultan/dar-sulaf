import { CSS } from "./styles.js";
import { beeSvg } from "./jar.js";
import { esc } from "./util.js";

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&display=swap" rel="stylesheet">`;

export function logo(size = 36) {
  return `<svg viewBox="0 0 40 40" width="${size}" height="${size}" aria-hidden="true">
    <path d="M20 3l14.5 8.4v16.8L20 36.6 5.5 28.2V11.4z" fill="#241a10"/>
    <path d="M20 9l9.6 5.6v11.2L20 31.4l-9.6-5.6V14.6z" fill="#e2a63b"/>
    <circle cx="20" cy="20" r="3.4" fill="#241a10"/></svg>`;
}

function intro(c) {
  const cells = [0, 1, 2, 3, 4, 5, 6]
    .map((i) => `<path d="M150 8l13 7.5v15L150 38l-13-7.5v-15z" fill="none" stroke="#c9a227" stroke-width="1.4" style="animation:cellIn .5s ${0.08 * i}s ease both;transform-origin:150px 23px" transform="translate(${(i - 3) * 27} ${i % 2 === 0 ? 0 : -14})"/>`)
    .join("");
  return `<div id="intro" aria-hidden="true">
    <div class="honeycomb bg"></div><div class="veil"></div>
    <div class="mark">
      <svg viewBox="0 0 300 120">${cells}
        <text x="150" y="88" text-anchor="middle" font-size="34" fill="#241a10" font-family="Amiri, serif" style="animation:fadeIn .7s .35s ease both">${esc(c.brand)}</text>
        <text x="150" y="108" text-anchor="middle" font-size="10.5" fill="#b87210" letter-spacing="2" font-family="'IBM Plex Sans Arabic', sans-serif" style="animation:fadeIn .7s .55s ease both">${esc(c.tagline)}</text>
      </svg>
    </div>
    <div class="bee b1">${beeSvg()}</div><div class="bee b2">${beeSvg()}</div><div class="bee b3">${beeSvg()}</div>
  </div>`;
}

export function shell({ locale, c, settings, title, body, active = "", cartJson = "[]", adminEmail = null }) {
  const href = (p) => `/${locale}${p === "/" ? "" : p}`;
  const other = locale === "ar" ? "en" : "ar";
  const announce = locale === "en" ? settings.announcementEn : settings.announcementAr;
  const nav = [["/shop", c.nav.shop], ["/story", c.nav.story], ["/track", c.nav.track], ["/contact", c.nav.contact]]
    .map(([p, label]) => `<a href="${href(p)}"${active === p ? ' style="color:var(--cocoa);font-weight:600"' : ""}>${esc(label)}</a>`)
    .join("");

  return `<!doctype html><html lang="${locale}" dir="${c.dir}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(c.tagline)} — ${esc(c.brand)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(c.tagline)}"><meta property="og:type" content="website">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">${FONTS}
<style>${CSS}</style></head><body>
${intro(c)}
<div class="announce"><span>✦</span> ${esc(announce)}</div>
<header class="site"><div class="wrap nav">
  <a class="brand" href="${href("/")}">${logo(34)}<span><span class="wordmark">${esc(c.brand)}</span><span class="latin">${esc(c.brandLatin)}</span></span></a>
  <nav class="links">${nav}</nav>
  <div class="actions">
    <a class="pill" href="/${other}${active || "/"}">${other === "en" ? "EN" : "ع"}</a>
    <button class="cartbtn" type="button" data-open-cart aria-label="${esc(c.cart)}">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 7h12l-1.2 12.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7z" stroke-linejoin="round"/><path d="M9 7a3 3 0 0 1 6 0" stroke-linecap="round"/></svg>
      <span>${esc(c.cart)}</span><span class="count" data-cart-count hidden>0</span>
    </button>
  </div>
</div></header>
<main>${body}</main>
<footer class="site"><div class="honeycomb-soft"><div class="wrap">
  <div class="cols">
    <div>
      <div class="brand">${logo(38)}<span><span class="wordmark" style="color:#fbf5e9">${esc(c.brand)}</span><span class="latin" style="color:rgba(226,166,59,.7)">${esc(c.brandLatin)}</span></span></div>
      <p style="color:rgba(251,245,233,.7);font-size:14px;margin-top:1.1rem;max-width:22rem">${esc(c.tagline)}</p>
    </div>
    <div><h4>${esc(c.footer.links)}</h4>
      <a href="${href("/shop")}">${esc(c.nav.shop)}</a><a href="${href("/story")}">${esc(c.nav.story)}</a>
      <a href="${href("/track")}">${esc(c.nav.track)}</a><a href="${href("/contact")}">${esc(c.nav.contact)}</a></div>
    <div><h4>${esc(c.footer.contact)}</h4>
      <a href="https://wa.me/${esc(settings.whatsappIntl)}" dir="ltr">${esc(settings.whatsapp)}</a>
      <a href="tel:${esc(settings.whatsappIntl)}" dir="ltr">${esc(c.contact.call)}</a></div>
  </div>
  <div class="bottom"><span>© ${new Date().getFullYear()} ${esc(c.brand)} · ${esc(c.footer.rights)}</span><span>${esc(c.footer.madeIn)}</span></div>
</div></div></footer>

<div class="drawer" id="cartDrawer" data-cart-drawer>
  <button class="scrim" type="button" data-close-cart aria-label="close"></button>
  <aside class="panel">
    <header><h2 class="display" style="font-size:19px">${esc(c.cart)} <span data-cart-count-text style="font-size:13px;font-weight:400;color:var(--bark)"></span></h2>
      <button class="iconbtn" type="button" data-close-cart aria-label="close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6L6 18" stroke-linecap="round"/></svg></button></header>
    <div class="items" data-cart-items></div>
    <footer>
      <div class="sumrow"><span style="color:rgba(74,53,36,.8)">${esc(c.subtotal)}</span><b data-cart-subtotal>—</b></div>
      <a class="btn btn-honey" style="width:100%" href="${href("/checkout")}" data-cart-checkout>${esc(c.checkout)}</a>
      <button class="linkbtn" style="width:100%;margin:.6rem 0 0;text-align:center" type="button" data-close-cart>${esc(c.continueShopping)}</button>
    </footer>
  </aside>
</div>
<script>window.__SULAF__=${JSON.stringify({ locale, products: JSON.parse(cartJson), copy: { cart: c.cart, checkout: c.checkout, empty: c.cartEmpty, emptyBody: c.cartEmptyBody, subtotal: c.subtotal, remove: c.remove, add: c.addToCart, added: c.added, browse: c.browse } })};</script>
<script>${CLIENT}</script>
</body></html>`;
}

const CLIENT = String.raw`
(function(){
  var S = window.__SULAF__, KEY = "sulaf-cart-v1";
  var byId = {}; (S.products||[]).forEach(function(p){ byId[p.id]=p; });
  function read(){ try{ var v=JSON.parse(localStorage.getItem(KEY)||"[]"); return Array.isArray(v)?v.filter(function(l){return l&&typeof l.productId==="string"&&l.quantity>0;}):[]; }catch(e){ return []; } }
  function write(v){ localStorage.setItem(KEY, JSON.stringify(v)); render(); }
  function money(p){ try{ return new Intl.NumberFormat(S.locale==="en"?"en-EG":"ar-EG",{style:"currency",currency:"EGP",maximumFractionDigits:(p%100)?2:0,minimumFractionDigits:(p%100)?2:0}).format(p/100); }catch(e){ return (p/100)+" EGP"; } }
  function lines(){ return read().map(function(l){ var p=byId[l.productId]; return p&&p.price!=null?{l:l,p:p}:null; }).filter(Boolean); }
  function render(){
    var ls = lines(), count = ls.reduce(function(s,x){return s+x.l.quantity;},0), sub = ls.reduce(function(s,x){return s+x.p.price*x.l.quantity;},0);
    document.querySelectorAll("[data-cart-count]").forEach(function(el){ el.textContent=count; el.hidden = count===0; });
    var t = document.querySelector("[data-cart-count-text]"); if(t) t.textContent = count? "("+count+")" : "";
    var boxes = document.querySelectorAll("[data-cart-items]"); boxes.forEach(function(box){
      if(!ls.length){ box.innerHTML = '<div style="text-align:center;padding:3rem 1rem"><p class="display" style="font-size:18px">'+S.copy.empty+'</p><p style="font-size:13.5px;color:rgba(74,53,36,.8);margin-top:.5rem">'+S.copy.emptyBody+'</p></div>'; }
      else { box.innerHTML = ls.map(function(x){
        return '<div class="cartline"><div class="thumb"><div class="hex" style="background:rgba(226,166,59,.3)"></div></div>'+
        '<div class="info"><div class="name">'+(S.locale==="en"?x.p.nameEn:x.p.nameAr)+'</div><div class="unit">'+money(x.p.price)+'</div>'+
        '<div class="qty"><button type="button" data-dec="'+x.p.id+'">−</button><span>'+x.l.quantity+'</span><button type="button" data-inc="'+x.p.id+'">+</button></div>'+
        '<button class="linkbtn" type="button" data-del="'+x.p.id+'">'+S.copy.remove+'</button></div>'+
        '<div style="font-weight:600;font-size:14px">'+money(x.p.price*x.l.quantity)+'</div></div>'; }).join(""); }
    });
    document.querySelectorAll("[data-cart-subtotal]").forEach(function(st){ st.textContent = money(sub); });
    document.querySelectorAll("[data-cart-checkout]").forEach(function(co){ co.href = "/"+S.locale+"/checkout?items="+encodeURIComponent(JSON.stringify(ls.map(function(x){return {productId:x.p.id,quantity:x.l.quantity};}))); });
  }
  function add(id,q){ var v=read(), f=v.filter(function(l){return l.productId===id;})[0]; if(f){ f.quantity=Math.min(20,f.quantity+(q||1)); } else { v.push({productId:id,quantity:q||1}); } write(v); openDrawer(); }
  function openDrawer(){ var d=document.querySelector("[data-cart-drawer]"); if(d) d.classList.add("open"); }
  document.addEventListener("click", function(e){
    var t=e.target.closest?e.target.closest("[data-open-cart],[data-close-cart],[data-add],[data-inc],[data-dec],[data-del]"):null;
    if(!t) return;
    if(t.hasAttribute("data-open-cart")){ openDrawer(); e.preventDefault(); }
    else if(t.hasAttribute("data-close-cart")){ document.querySelector("[data-cart-drawer]").classList.remove("open"); e.preventDefault(); }
    else if(t.hasAttribute("data-add")){ add(t.getAttribute("data-add"), Number(t.getAttribute("data-q")||1)); var o=t.textContent; t.textContent=S.copy.added; setTimeout(function(){t.textContent=o;},1600); e.preventDefault(); }
    else if(t.hasAttribute("data-inc")||t.hasAttribute("data-dec")||t.hasAttribute("data-del")){
      var id=t.getAttribute("data-inc")||t.getAttribute("data-dec")||t.getAttribute("data-del"), v=read();
      if(t.hasAttribute("data-del")){ v=v.filter(function(l){return l.productId!==id;}); }
      else { var d=t.hasAttribute("data-inc")?1:-1; v=v.map(function(l){ return l.productId===id?{productId:id,quantity:l.quantity+d}:l; }).filter(function(l){return l.quantity>0;}); }
      write(v); e.preventDefault();
    }
  });
  var intro=document.getElementById("intro");
  if(intro){ var seen=false; try{ seen=sessionStorage.getItem("sulaf-intro")==="1"; }catch(e){}
    if(seen||window.matchMedia("(prefers-reduced-motion: reduce)").matches){ intro.classList.add("done"); }
    else { try{ sessionStorage.setItem("sulaf-intro","1"); }catch(e){}
      setTimeout(function(){ intro.classList.add("out"); }, 2350);
      setTimeout(function(){ intro.classList.add("done"); }, 3150); } }
  render();
  document.addEventListener("submit", function(e){
    var f=e.target; if(f && f.hasAttribute && f.hasAttribute("data-cart-form")){
      var v=read(); var input=f.querySelector('input[name="items"]'); if(input) input.value=JSON.stringify(v.map(function(l){return {productId:l.productId,quantity:l.quantity};}));
    }
  });
})();
`;
