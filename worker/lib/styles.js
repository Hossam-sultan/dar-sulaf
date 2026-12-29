export const CSS = `
:root{
  --cream:#fbf5e9;--paper:#fffdf7;--sand:#f1e3c6;--honey:#e2a63b;--honey-deep:#c8850f;
  --amber:#b87210;--cocoa:#241a10;--bark:#4a3524;--gold:#c9a227;
  --display:"Amiri","Times New Roman",serif;--body:"IBM Plex Sans Arabic",system-ui,sans-serif;
}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html{scroll-behavior:smooth;overflow-x:clip}
body{margin:0;background:var(--cream);color:var(--cocoa);font-family:var(--body);overflow-x:clip;-webkit-font-smoothing:antialiased;line-height:1.6}
h1,h2,h3,.display{font-family:var(--display);font-weight:700;line-height:1.15;margin:0}
p{margin:0}
a{color:inherit;text-decoration:none}
img,svg{display:block}
::selection{background:var(--honey);color:var(--cocoa)}
.wrap{max-width:1120px;margin:0 auto;padding:0 18px}
.honeycomb{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='96' viewBox='0 0 56 96'%3E%3Cg fill='none' stroke='%23b87210' stroke-opacity='0.14' stroke-width='1.2'%3E%3Cpath d='M28 0l24 14v28L28 56 4 42V14z'/%3E%3Cpath d='M28 48l24 14v28L28 104 4 90V62z'/%3E%3C/g%3E%3C/svg%3E");background-size:56px 96px}
.honeycomb-soft{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='96' viewBox='0 0 56 96'%3E%3Cg fill='none' stroke='%23fbf5e9' stroke-opacity='0.10' stroke-width='1.2'%3E%3Cpath d='M28 0l24 14v28L28 56 4 42V14z'/%3E%3Cpath d='M28 48l24 14v28L28 104 4 90V62z'/%3E%3C/g%3E%3C/svg%3E");background-size:56px 96px}
.hex{clip-path:polygon(25% 3%,75% 3%,100% 50%,75% 97%,25% 97%,0% 50%)}
.eyebrow{font-size:.78rem;letter-spacing:.22em;text-transform:uppercase;color:var(--amber);font-weight:500}
[dir="rtl"] .eyebrow{letter-spacing:.06em}
.lead{font-size:1.05rem;line-height:1.95;color:var(--bark)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.55rem;border-radius:999px;padding:.85rem 1.5rem;font-weight:600;font-size:.96rem;font-family:var(--body);transition:transform .18s ease,background .18s ease,border-color .18s ease;cursor:pointer;border:1px solid transparent;background:none}
.btn:hover{transform:translateY(-1px)}
.btn-primary{background:var(--cocoa);color:var(--cream);box-shadow:0 10px 24px -14px rgba(36,26,16,.9)}
.btn-honey{background:linear-gradient(160deg,#efbb55,var(--honey-deep));color:#2a1c07;box-shadow:0 14px 28px -16px rgba(200,133,15,.9)}
.btn-ghost{border-color:rgba(36,26,16,.22);color:var(--cocoa)}
.btn-ghost:hover{border-color:var(--cocoa)}
.btn-sm{padding:.5rem .9rem;font-size:.82rem}
.card{background:var(--paper);border:1px solid rgba(184,114,16,.16);border-radius:26px;box-shadow:0 20px 40px -34px rgba(36,26,16,.55)}
.chip{display:inline-flex;align-items:center;gap:.4rem;border-radius:999px;border:1px solid rgba(184,114,16,.28);padding:.28rem .7rem;font-size:.76rem;color:var(--bark);background:rgba(255,253,247,.7)}
.field{width:100%;border-radius:14px;border:1px solid rgba(36,26,16,.18);background:var(--paper);padding:.78rem .9rem;font-size:.96rem;color:var(--cocoa);font-family:var(--body)}
.field:focus{outline:none;border-color:var(--honey-deep);box-shadow:0 0 0 3px rgba(226,166,59,.22)}
.label{display:block;font-size:.85rem;font-weight:600;color:var(--bark);margin-bottom:.35rem}
.announce{background:var(--cocoa);color:var(--cream);text-align:center;font-size:12.5px;padding:.5rem 1rem;letter-spacing:.02em}
.announce span{color:var(--honey)}
header.site{position:sticky;top:0;z-index:50;border-bottom:1px solid rgba(226,166,59,.18);background:rgba(251,245,233,.92);backdrop-filter:blur(10px)}
.nav{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.8rem 0}
.brand{display:flex;align-items:center;gap:.65rem}
.brand .wordmark{display:block;font-family:var(--display);font-size:19px;line-height:1}
.brand .latin{display:block;font-size:8.5px;letter-spacing:.28em;text-transform:uppercase;color:rgba(74,53,36,.6);margin-top:3px}
.links{display:flex;gap:1.6rem;font-size:14.5px;color:var(--bark)}
.links a:hover{color:var(--cocoa)}
.actions{display:flex;align-items:center;gap:.5rem}
.pill{border:1px solid rgba(36,26,16,.15);border-radius:999px;padding:.5rem .8rem;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;background:none;cursor:pointer;font-family:var(--body);color:var(--cocoa)}
.pill:hover{border-color:rgba(36,26,16,.4)}
.cartbtn{position:relative;display:inline-flex;align-items:center;gap:.45rem;border:1px solid rgba(36,26,16,.15);border-radius:999px;padding:.5rem .9rem;font-size:13.5px;font-weight:500;background:none;cursor:pointer;font-family:var(--body);color:var(--cocoa)}
.cartbtn .count[hidden]{display:none}
.cartbtn .count{position:absolute;inset-inline-end:-4px;top:-6px;min-width:19px;height:19px;border-radius:999px;background:var(--honey-deep);color:var(--cream);font-size:11px;font-weight:700;display:grid;place-items:center;padding:0 4px}
.hero{position:relative;overflow:hidden}
.hero .bg{position:absolute;inset:0;opacity:.85}
.hero .glow{position:absolute;inset:0;background:radial-gradient(ellipse at 75% 20%,rgba(255,253,247,.95),rgba(251,245,233,.35) 55%,rgba(241,227,198,.5))}
.hero .inner{position:relative;display:grid;gap:2.2rem;align-items:center;padding:3.2rem 0 4rem}
@media(min-width:960px){.hero .inner{grid-template-columns:1.05fr .95fr;padding:4.5rem 0 5.5rem}}
.hero h1{font-size:clamp(2.6rem,6vw,4.3rem);letter-spacing:normal}
.hero .lead{margin-top:1.2rem;max-width:30rem}
.hero .cta{display:flex;flex-wrap:wrap;gap:.75rem;margin-top:1.9rem}
.hero .facts{display:flex;flex-wrap:wrap;gap:.6rem 1.5rem;margin-top:2.3rem;font-size:13px;color:rgba(74,53,36,.75)}
.hero .facts i{display:inline-block;width:6px;height:6px;border-radius:999px;background:var(--honey-deep);margin-inline-end:.45rem}
.stage{position:relative;max-width:430px;margin:0 auto}
.stage .hexbg{position:absolute;inset:1.5rem -1.5rem .5rem;background:rgba(241,227,198,.7)}
.stage .jars{position:relative;display:flex;align-items:flex-end;justify-content:center;gap:.2rem;padding-bottom:1.4rem}
.stage svg.jar{height:290px;width:auto}
.stage svg.jar.side{height:210px;opacity:.95;transform:translateY(1rem)}
.stage svg.jar.side.r{height:225px;transform:translateY(1.6rem)}
.stage .bee1{position:absolute;left:-8px;top:1rem;width:56px;animation:float 6s ease-in-out infinite}
.stage .bee2{position:absolute;right:-4px;bottom:6rem;width:40px;animation:float 7.5s .8s ease-in-out infinite}
.bundle{position:relative;overflow:hidden;background:var(--cocoa);color:var(--cream)}
.bundle .inner{position:relative;display:grid;gap:2.2rem;align-items:center;padding:3.5rem 0}
@media(min-width:900px){.bundle .inner{grid-template-columns:.9fr 1.1fr}}
.bundle h2{color:var(--cream);font-size:clamp(2rem,4vw,3rem)}
.bundle .body{color:rgba(251,245,233,.75);margin-top:.8rem;max-width:34rem;font-size:15px}
.bundle ul{list-style:none;padding:0;margin:1.4rem 0 0;display:grid;gap:.5rem}
@media(min-width:600px){.bundle ul{grid-template-columns:1fr 1fr}}
.bundle li{font-size:13.5px;color:rgba(251,245,233,.85);display:flex;gap:.5rem;align-items:center}
.bundle .price{font-family:var(--display);font-size:2.4rem;color:var(--honey)}
.bundle .buy{display:flex;flex-wrap:wrap;align-items:center;gap:1.2rem;margin-top:1.8rem}
.section{padding:4.5rem 0}
.section h2{font-size:clamp(1.9rem,3.4vw,2.7rem)}
.grid{display:grid;gap:1.5rem;margin-top:2.2rem}
@media(min-width:640px){.grid.c2{grid-template-columns:1fr 1fr}}
@media(min-width:640px){.grid.c3{grid-template-columns:repeat(3,1fr)}}
@media(min-width:900px){.grid.c4{grid-template-columns:repeat(4,1fr)}}
.product{display:flex;flex-direction:column;overflow:hidden}
.product .art{position:relative;background:rgba(241,227,198,.4);overflow:hidden}
.product .art .honeycomb{position:absolute;inset:0;opacity:.6}
.product .art svg.jar{position:relative;height:250px;width:auto;margin:0 auto;padding:1.1rem 0;transition:transform .5s ease}
.product:hover .art svg.jar{transform:scale(1.04)}
.product .body{display:flex;flex-direction:column;gap:.5rem;padding:1.2rem;flex:1}
.product h3{font-size:20px}
.product .desc{font-size:13.5px;color:rgba(74,53,36,.78);line-height:1.75}
.product .foot{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:.75rem;padding-top:.8rem}
.product .pricetag{font-family:var(--display);font-size:18px}
.product .noprice{font-size:12.5px;font-weight:600;color:var(--amber)}
.why{background:rgba(241,227,198,.45);position:relative;overflow:hidden}
.why .card{height:100%;padding:1.5rem}
.why h3{font-size:19px;margin-top:1rem}
.why p{font-size:14px;color:rgba(74,53,36,.82);margin-top:.4rem;line-height:1.8}
.why .num{width:46px;height:46px;display:grid;place-items:center;background:var(--cocoa);color:var(--honey);font-family:var(--display);font-size:18px}
.storycard{position:relative;overflow:hidden;padding:2.4rem}
.storycard .honeycomb{position:absolute;inset:0;opacity:.4}
.storycard .inner{position:relative;display:grid;gap:1.5rem;align-items:center}
@media(min-width:820px){.storycard .inner{grid-template-columns:1.2fr .8fr}}
.storycard svg.jar{height:230px;width:auto;margin:0 auto}
.waband{border-radius:32px;background:linear-gradient(160deg,#efbb55,#c8850f);padding:3rem 1.8rem;text-align:center;margin:0 auto}
.waband h2{color:#2a1c07;font-size:clamp(1.6rem,3vw,2.2rem)}
.waband p{color:rgba(58,39,8,.8);margin:.8rem auto 0;max-width:26rem;font-size:14.5px}
footer.site{margin-top:5rem;background:var(--cocoa);color:var(--cream)}
footer.site .cols{display:grid;gap:2.2rem;padding:3.4rem 0}
@media(min-width:760px){footer.site .cols{grid-template-columns:2fr 1fr 1fr}}
footer.site h4{font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:rgba(226,166,59,.85);margin:0 0 1rem;font-weight:500}
footer.site a{color:rgba(251,245,233,.78);font-size:14px;display:block;margin-bottom:.6rem}
footer.site a:hover{color:#fff}
footer.site .bottom{border-top:1px solid rgba(251,245,233,.12);padding:1.1rem 0;font-size:12px;color:rgba(251,245,233,.5);display:flex;flex-wrap:wrap;gap:.5rem;justify-content:space-between}
.pagehead{position:relative;padding:3rem 0 0}
.pagehead .honeycomb{position:absolute;inset:0 0 auto;height:16rem;opacity:.6}
.pagehead .inner{position:relative}
.crumb{font-size:12.5px;color:rgba(74,53,36,.6);margin-bottom:1rem}
.pdp{display:grid;gap:2.2rem;margin-top:1.5rem}
@media(min-width:900px){.pdp{grid-template-columns:1fr 1fr}}
.pdp .art{position:relative;border-radius:32px;background:rgba(241,227,198,.5);overflow:hidden}
.pdp .art .honeycomb{position:absolute;inset:0;opacity:.7}
.pdp .art svg.jar{position:relative;height:420px;width:auto;margin:0 auto;padding:2rem 0}
.pdp h1{font-size:clamp(2rem,4vw,2.8rem)}
.pdp .desc{margin-top:1rem;font-size:15px;line-height:1.95;color:rgba(74,53,36,.85)}
.pdp .chips{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1.3rem}
.pdp .buyrow{display:flex;flex-wrap:wrap;align-items:center;gap:1rem;margin-top:1.6rem}
.pdp .price{font-family:var(--display);font-size:1.9rem}
.nopricebox{margin-top:1.5rem;border:1px solid rgba(226,166,59,.35);background:rgba(226,166,59,.1);border-radius:18px;padding:1.2rem}
.nopricebox strong{font-family:var(--display);font-size:18px;display:block}
.nopricebox p{font-size:13.5px;color:rgba(74,53,36,.78);margin-top:.3rem}
.rule{height:1px;background:linear-gradient(to right,transparent,rgba(184,114,16,.35),transparent);margin:1.6rem 0}
.ticks{list-style:none;padding:0;margin:1.5rem 0 0;display:grid;gap:.6rem;font-size:13.5px;color:rgba(74,53,36,.82)}
.ticks li{display:flex;gap:.5rem;align-items:center}
.ticks svg{flex:none}
.cartline{display:flex;gap:1rem;align-items:center;padding:1rem 0;border-bottom:1px solid rgba(226,166,59,.15)}
.cartline:last-child{border-bottom:0}
.cartline .thumb{width:56px;height:70px;border-radius:12px;background:rgba(241,227,198,.6);padding:4px;flex:none}
.cartline .thumb div{width:100%;height:100%}
.cartline .info{flex:1;min-width:0}
.cartline .name{font-weight:600}
.cartline .unit{font-size:13px;color:rgba(74,53,36,.7)}
.qty{display:inline-flex;align-items:center;border:1px solid rgba(36,26,16,.15);border-radius:999px;margin-top:.5rem}
.qty button{border:0;background:none;padding:.15rem .65rem;font-size:15px;cursor:pointer;color:var(--cocoa)}
.qty span{min-width:22px;text-align:center;font-size:13.5px}
.linkbtn{border:0;background:none;padding:0;font-size:12px;color:rgba(74,53,36,.6);text-decoration:underline;cursor:pointer;font-family:var(--body);margin-inline-start:.6rem}
.checkout{display:grid;gap:2rem;margin-top:2rem}
@media(min-width:900px){.checkout{grid-template-columns:1.15fr .85fr;align-items:start}}
.form-grid{display:grid;gap:1rem}
@media(min-width:600px){.form-grid.two{grid-template-columns:1fr 1fr}}
.paylabel{display:flex;gap:.75rem;align-items:flex-start;border:1px solid rgba(36,26,16,.15);background:var(--paper);border-radius:18px;padding:1rem;cursor:pointer;margin-bottom:.6rem;transition:border-color .15s ease,background .15s ease}
.paylabel:has(input:checked){border-color:var(--honey-deep);background:rgba(226,166,59,.1)}
.paylabel input{margin-top:.3rem;accent-color:var(--honey-deep)}
.paylabel strong{display:block;font-size:14.5px}
.paylabel small{display:block;font-size:12.5px;color:rgba(74,53,36,.72);margin-top:.15rem}
.summary{position:sticky;top:5.5rem;padding:1.4rem}
.sumrow{display:flex;justify-content:space-between;font-size:14px;margin-bottom:.5rem}
.sumrow.total{font-weight:700;font-size:16px;margin-top:.7rem}
.alert{background:#fdecec;color:#a11d1d;border-radius:12px;padding:.8rem 1rem;font-size:13.5px;margin-top:1rem}
.okbox{background:rgba(226,166,59,.12);border-radius:12px;padding:.9rem 1rem;font-size:13.5px;margin-top:1rem}
.bignum{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:19px;font-weight:700;letter-spacing:.04em}
.grid2{display:grid;gap:.8rem}
@media(min-width:560px){.grid2{grid-template-columns:1fr 1fr}}
.stat{background:rgba(241,227,198,.5);border-radius:18px;padding:1rem}
.stat small{display:block;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:rgba(74,53,36,.6)}
.stat b{display:block;font-family:var(--display);font-size:22px;margin-top:.3rem;font-weight:700}
table{width:100%;border-collapse:collapse;font-size:14px}
th{text-align:start;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:rgba(74,53,36,.7);background:rgba(241,227,198,.5);padding:.7rem .9rem;font-weight:600}
td{padding:.8rem .9rem;border-top:1px solid rgba(226,166,59,.15);vertical-align:top}
tr:hover td{background:rgba(241,227,198,.2)}
.adminbar{background:var(--cocoa);color:var(--cream);border-radius:24px;padding:1rem 1.4rem;display:flex;flex-wrap:wrap;gap:1rem;justify-content:space-between;align-items:center}
.adminbar small{display:block;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:rgba(226,166,59,.8)}
.adnav{display:flex;flex-wrap:wrap;gap:.5rem;margin:1rem 0 1.5rem}
.adnav a{border:1px solid rgba(36,26,16,.15);border-radius:999px;padding:.5rem 1rem;font-size:13.5px}
.adnav a:hover{border-color:rgba(36,26,16,.4)}
.adnav a.on{background:var(--cocoa);color:var(--cream);border-color:var(--cocoa)}
.drawer{position:fixed;inset:0;z-index:90;display:none}
.drawer.open{display:block}
.drawer .scrim{position:absolute;inset:0;background:rgba(36,26,16,.4);backdrop-filter:blur(2px);border:0;width:100%}
.drawer .panel{position:absolute;inset-block:0;inset-inline-end:0;width:min(420px,100%);background:var(--cream);display:flex;flex-direction:column;box-shadow:0 0 60px rgba(0,0,0,.25);animation:rise .3s ease both}
.drawer header{display:flex;align-items:center;justify-content:space-between;padding:1rem 1.2rem;border-bottom:1px solid rgba(226,166,59,.2)}
.drawer .items{flex:1;overflow:auto;padding:1rem 1.2rem}
.drawer footer{border-top:1px solid rgba(226,166,59,.2);padding:1rem 1.2rem}
.iconbtn{border:0;background:none;cursor:pointer;padding:.4rem;color:var(--cocoa)}
#intro{position:fixed;inset:0;z-index:100;display:grid;place-items:center;overflow:hidden;background:var(--cream)}
#intro.done{display:none}
#intro .bg{position:absolute;inset:0;opacity:.7}
#intro .veil{position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,rgba(255,253,247,.95),rgba(251,245,233,.4))}
#intro .mark{position:relative;text-align:center;z-index:2;max-width:min(86vw,420px)}
#intro .mark svg.comb{width:min(150px,38vw);margin:0 auto 1.2rem}
#intro .intro-brand{font-family:var(--display);font-size:clamp(2rem,7vw,2.9rem);line-height:1.25;color:var(--cocoa);letter-spacing:normal;animation:introLine .9s .15s cubic-bezier(.22,1,.36,1) both}
#intro .intro-tag{margin-top:.7rem;font-size:clamp(.78rem,3vw,.95rem);color:var(--amber);letter-spacing:normal;animation:introLine .9s .45s cubic-bezier(.22,1,.36,1) both}
#intro .bee{position:absolute}
#intro .bee{z-index:1;opacity:0}
#intro .bee.b1{left:2%;bottom:12%;width:46px;animation:beeArc 2.8s .2s ease-in-out forwards}
#intro .bee.b2{right:3%;top:12%;width:38px;animation:beeArc2 3s .35s ease-in-out forwards}
#intro .bee.b3{left:8%;top:16%;width:30px;animation:beeArc3 3.2s .5s ease-in-out forwards}
#intro.out{animation:introLift .85s ease forwards;pointer-events:none}
@keyframes rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
@keyframes wing{0%,100%{transform:scaleY(1);opacity:.85}50%{transform:scaleY(.55);opacity:.55}}
@keyframes beeArc{0%{transform:translate(-20px,30px) rotate(-6deg);opacity:0}20%{opacity:1}60%{transform:translate(26px,-46px) rotate(6deg)}100%{transform:translate(64px,-84px) rotate(-4deg);opacity:0}}
@keyframes beeArc2{0%{transform:translate(18px,-26px) rotate(8deg);opacity:0}20%{opacity:1}65%{transform:translate(-30px,34px) rotate(-5deg)}100%{transform:translate(-58px,72px) rotate(4deg);opacity:0}}
@keyframes beeArc3{0%{transform:translate(-14px,22px) rotate(4deg);opacity:0}25%{opacity:1}100%{transform:translate(44px,-30px) rotate(-6deg);opacity:0}}
@keyframes introLift{0%,60%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(-4%)}}
@keyframes cellFade{from{opacity:0}to{opacity:1}}
@keyframes introLine{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.wing{transform-origin:center;animation:wing .16s linear infinite}
.fadeup{animation:rise .8s cubic-bezier(.22,1,.36,1) both}
[dir="rtl"] .eyebrow,[dir="rtl"] th,[dir="rtl"] .stat small,[dir="rtl"] .adminbar small,[dir="rtl"] footer.site h4,[dir="rtl"] .announce,[dir="rtl"] h1,[dir="rtl"] h2,[dir="rtl"] h3,[dir="rtl"] .display,[dir="rtl"] .lead,[dir="rtl"] p,[dir="rtl"] a,[dir="rtl"] li,[dir="rtl"] label,[dir="rtl"] td,[dir="rtl"] button{letter-spacing:normal}
[dir="rtl"] .brand .latin,[dir="rtl"] .bignum,[dir="rtl"] .intro-latin{letter-spacing:.24em}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}html{scroll-behavior:auto}}
@media(max-width:720px){.links{display:none}.stage svg.jar{height:210px}.stage svg.jar.side{height:150px}.stage{max-width:330px}.pdp .art svg.jar{height:300px}.section{padding:3rem 0}.brand .wordmark{font-size:17px}}
@media(max-width:430px){.stage svg.jar.side{display:none}.stage svg.jar{height:230px}}
`;
