export const CSS = `
html.nm-open,html.nm-open body{overflow:hidden}
.nm-root{position:fixed;inset:0;z-index:5000;background:#000;color:#fff;font:15px/1.35 "Helvetica Neue",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;user-select:none;overflow:hidden}
.nm-root button{font:inherit;color:inherit;cursor:pointer}
.nm-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
.nm-bar{position:absolute;left:0;right:0;height:5.5vh;background:#000;z-index:2;transition:height .6s}
.nm-bar.t{top:0}.nm-bar.b{bottom:0}
.nm-root.nm-ttl .nm-bar{height:9vh}
.nm-fade{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;z-index:3}
.nm-fade.out{animation:nmfade .55s ease-out}
@keyframes nmfade{from{opacity:1}to{opacity:0}}
.nm-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:4}
.nm-flash.on{animation:nmflash .7s ease-out}
@keyframes nmflash{0%{opacity:0}8%{opacity:.95}100%{opacity:0}}
.nm-day{position:absolute;left:18px;top:calc(5.5vh + 12px);z-index:5;display:flex;align-items:center;gap:10px;text-shadow:0 2px 8px #000a}
.nm-day i{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;font:800 19px/1 Helvetica,Arial,sans-serif;font-style:normal;box-shadow:0 2px 10px #0008}
.nm-day span{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#e6e6e6}
.nm-day span b{display:block;font:400 21px/1 Anton,Impact,"Arial Narrow",sans-serif;letter-spacing:.04em;color:#fff}
.nm-clock{font:400 30px/1 Anton,Impact,"Arial Narrow",sans-serif;letter-spacing:.03em;margin-left:8px;color:#fccc0a}
.nm-mapw{position:absolute;left:18px;bottom:calc(5.5vh + 18px);z-index:5;width:150px;height:150px;border-radius:50%;overflow:hidden;border:3px solid #fff;box-shadow:0 6px 24px #000a;transition:opacity .4s}
.nm-map{width:100%;height:100%;display:block}
.nm-root.nm-ttl .nm-polas,.nm-root.nm-ttl .nm-mapw,.nm-root.nm-ttl .nm-day,.nm-root.nm-ttl .nm-leg{opacity:0}
.nm-leg{position:absolute;left:50%;top:calc(5.5vh + 14px);transform:translate(-50%,-8px);z-index:5;display:flex;align-items:center;gap:10px;background:#0e1424e0;border:1px solid #ffffff26;padding:8px 16px 8px 10px;border-radius:99px;font-weight:700;font-size:15px;opacity:0;transition:.4s;white-space:nowrap;max-width:calc(100vw - 32px);overflow:hidden;text-overflow:ellipsis}
.nm-leg.on{opacity:1;transform:translate(-50%,0)}
.nm-leg small{color:#aab3c5;font-weight:500;margin-left:4px}
.nm-leg span{font-size:18px}
.nm-lb{display:grid;place-items:center;min-width:30px;height:30px;border-radius:50%;font:800 17px/1 Helvetica,Arial,sans-serif;font-style:normal}
.nm-place{position:absolute;right:28px;bottom:calc(5.5vh + 150px);z-index:5;text-align:right;opacity:0;transform:translateX(30px);transition:opacity .5s,transform .6s cubic-bezier(.2,.9,.2,1);text-shadow:0 3px 12px #000c,0 0 2px #000;max-width:70vw}
.nm-place.on{opacity:1;transform:none}
.nm-place.long b{font-size:clamp(24px,3.3vw,44px)}
.nm-place small{display:block;font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fccc0a}
.nm-place b{display:block;font:400 clamp(30px,4.6vw,60px)/.95 Anton,Impact,"Arial Narrow",sans-serif;letter-spacing:.01em;color:#fff;-webkit-text-stroke:1px #0006}
.nm-place em{display:block;font-style:normal;font-size:16px;color:#e8e8e8;margin-top:6px}
.nm-bubs{position:absolute;inset:0;z-index:6;pointer-events:none}
.nm-bub{position:absolute;left:0;top:0;max-width:min(330px,60vw);background:#fffdf6;color:#151515;padding:9px 13px 10px;border-radius:16px;box-shadow:0 6px 18px #0007;font-size:16px;line-height:1.3;opacity:0;transition:opacity .2s;margin-top:-14px}
.nm-bub.on{opacity:1}
.nm-bub:after{content:"";position:absolute;left:50%;bottom:-11px;margin-left:-9px;border:10px solid transparent;border-top-color:#fffdf6;border-bottom:0}
.nm-bub b{display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:2px}
.nm-bub[data-i="0"] b{color:#b8860b}.nm-bub[data-i="1"] b{color:#d32f2f}.nm-bub[data-i="2"] b{color:#1f5fc4}
.nm-cap{position:absolute;left:50%;bottom:calc(5.5vh + 92px);transform:translateX(-50%);z-index:6;background:#000b;padding:8px 16px;border-radius:8px;font-size:18px;max-width:min(760px,86vw);text-align:center;opacity:0;transition:opacity .2s}
.nm-cap.on{opacity:1}.nm-cap b{color:#fccc0a;margin-right:6px}
.nm-polas{position:absolute;right:20px;top:calc(5.5vh + 70px);z-index:5;width:120px;pointer-events:none}
.nm-polas figure,.nm-book figure{margin:0;background:#fbfaf6;color:#222;padding:7px 7px 6px;box-shadow:0 8px 22px #0009;transform:rotate(var(--r))}
.nm-polas figure{position:absolute;right:0;top:0;width:120px;opacity:0;transition:transform .9s cubic-bezier(.2,.9,.2,1),opacity .4s,width .9s,right .9s,top .9s}
.nm-polas figure.in{opacity:1}
.nm-polas figure.in:not(.parked){width:min(250px,44vw);right:min(18vw,200px);top:4vh;transform:rotate(var(--r)) scale(1)}
.nm-polas figure.parked{transform:rotate(var(--r)) translateY(calc(var(--n,0) * 14px))}
.nm-polas .ph,.nm-book .ph{aspect-ratio:1;background:#30384a center/cover no-repeat;display:grid;place-items:center;font:400 46px Anton,Impact,sans-serif;color:#ffffff66}
.nm-polas figcaption,.nm-book figcaption{font:700 19px/1.05 Caveat,"Bradley Hand","Segoe Print",cursive;padding:6px 2px 2px;text-align:center}
.nm-polas figcaption small,.nm-book figcaption small{display:block;font-size:14px;color:#666}
.nm-titlec{position:absolute;inset:0;z-index:5;display:grid;place-items:center;text-align:center;pointer-events:none;opacity:0;transition:opacity .8s}
.nm-titlec.on{opacity:1}
.nm-titlec>div{padding:0 24px;animation:nmrise 1.4s cubic-bezier(.2,.9,.2,1)}
.nm-titlec small{font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:#fccc0a;font-size:14px}
.nm-titlec h1{font:400 clamp(36px,6.5vw,86px)/1 Anton,Impact,"Arial Narrow",sans-serif;margin:10px auto 12px;max-width:1100px;text-shadow:0 6px 30px #000a}
.nm-titlec p{margin:4px 0;color:#e6e6e6;font-size:17px;text-shadow:0 2px 8px #000}
.nm-titlec .nm-np{margin-top:18px;font-weight:700;color:#fff}.nm-np span{color:#bbb;font-weight:500}
@keyframes nmrise{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
.nm-end{position:absolute;inset:0;z-index:7;display:none;place-items:center;background:radial-gradient(#000a,#000e);overflow:auto;padding:9vh 16px}
.nm-end.on{display:grid;animation:nmfade2 .8s}
@keyframes nmfade2{from{opacity:0}to{opacity:1}}
.nm-end .in{max-width:980px;text-align:center}
.nm-end small{font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#fccc0a}
.nm-end h2{font:400 clamp(30px,5vw,58px)/1.02 Anton,Impact,sans-serif;margin:8px 0}
.nm-end p{color:#ccc;margin:0 0 18px}
.nm-book{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:18px;margin:10px 0 26px}
.nm-acts{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.nm-acts button{min-height:46px;padding:0 20px;border-radius:99px;border:1.5px solid #ffffff55;background:#ffffff14;font-weight:700}
.nm-acts button.pri{background:#fccc0a;color:#111;border-color:#fccc0a}
.nm-song{position:absolute;right:18px;bottom:calc(5.5vh + 18px);z-index:8;width:300px;max-width:calc(100vw - 190px)}
.nm-songb{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:#0e1424e6;border:1px solid #ffffff22;border-radius:12px;padding:8px 12px;transition:transform .4s}
.nm-song.pop .nm-songb{transform:scale(1.05);border-color:#1ed760}
.nm-songb b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nm-songb small{display:block;color:#aab3c5;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nm-songb>span:last-child{min-width:0}
.nm-eq{display:flex;align-items:flex-end;gap:2px;width:18px;height:16px;flex:none}
.nm-eq i{flex:1;background:#1ed760;height:30%;border-radius:1px}
.nm-root.nm-music .nm-eq i{animation:nmeq .9s ease-in-out infinite alternate}.nm-eq i:nth-child(2){animation-delay:-.3s!important}.nm-eq i:nth-child(3){animation-delay:-.6s!important}
@keyframes nmeq{from{height:20%}to{height:100%}}
.nm-spotw{margin-top:8px;background:#0e1424f0;border-radius:12px;padding:6px;border:1px solid #ffffff22;height:0;opacity:0;overflow:hidden;padding:0;transition:opacity .3s}
.nm-song.open .nm-spotw,.nm-root:not(.nm-music) .nm-spotw{height:auto;opacity:1;padding:6px}
.nm-spotw p{margin:6px 4px 2px;font-size:11.5px;color:#aab3c5}.nm-spotw a{color:#1ed760}
.nm-spot iframe{border-radius:10px;display:block}
.nm-ctl{position:absolute;left:0;right:0;bottom:0;z-index:9;padding:0 18px calc(env(safe-area-inset-bottom) + 6px);opacity:0;transition:opacity .35s}
.nm-root.ui .nm-ctl,.nm-root.paused .nm-ctl{opacity:1}
.nm-prog{display:flex;gap:2px;height:5px;margin:0 0 6px}
.nm-prog i{position:relative;background:#ffffff33;cursor:pointer;border-radius:2px;overflow:hidden}
.nm-prog i.st{background:color-mix(in srgb,var(--c) 45%,transparent)}
.nm-prog i.done u{width:100%!important}
.nm-prog u{position:absolute;left:0;top:0;bottom:0;width:0;background:#fff}
.nm-prog i.st u{background:var(--c)}
.nm-btns{display:flex;justify-content:center;gap:6px}
.nm-btns button{min-width:44px;height:40px;border:0;border-radius:99px;background:#ffffff1a;font-size:16px;padding:0 12px}
.nm-btns button:hover{background:#ffffff33}
.nm-btns button[aria-pressed=false]{opacity:.45}
.nm-btns .nm-pp{background:#fccc0a;color:#111;font-weight:800;min-width:56px}
@media(max-width:640px){
 .nm-mapw{width:96px;height:96px;bottom:calc(5.5vh + 64px)}
 .nm-day{left:12px}.nm-clock{font-size:24px}
 .nm-leg{top:calc(5.5vh + 62px);font-size:13px}
 .nm-place{right:14px;bottom:calc(5.5vh + 150px)}
 .nm-song{right:10px;width:200px;max-width:calc(100vw - 130px);bottom:calc(5.5vh + 64px)}
 .nm-polas{right:10px;width:84px;top:calc(5.5vh + 110px)}.nm-polas figure{width:84px}
 .nm-bub{font-size:14px}
}
@media(prefers-reduced-motion:reduce){.nm-titlec>div,.nm-fade.out{animation:none}}
`;
