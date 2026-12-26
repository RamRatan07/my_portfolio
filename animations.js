(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let on = !reduced;
  const $ = s => [...document.querySelectorAll(s)];
  const css = document.createElement("style");
  css.textContent = `
  .fx header h1{background:linear-gradient(90deg,#f4f7ff,#5eead4,#818cf8,#f4f7ff);background-size:300%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 6s linear infinite}
  @keyframes shine{to{background-position:300% 0}}
  .fx [aria-label] .node{animation:pulse 2.4s ease-in-out infinite}
  .fx [aria-label] .node:nth-of-type(2){animation-delay:.8s}
  .fx [aria-label] .grid .node{animation-delay:1.6s}
  @keyframes pulse{50%{box-shadow:0 0 22px #5eead499;border-color:#5eead4}}
  .fx #projects article{transition:transform .25s,box-shadow .25s}
  .fx #projects article:hover{transform:translateY(-8px);box-shadow:0 12px 30px #5eead433}
  #bar{position:fixed;top:0;left:0;height:3px;width:100%;background:#5eead4;transform-origin:left;transform:scaleX(0);z-index:50}
  #fxbtn{position:fixed;right:12px;bottom:12px;z-index:50;background:#141d35;color:#f4f7ff;border:1px solid #5eead4;border-radius:99px;padding:.4rem .9rem;font-size:.8rem}`;
  document.head.append(css);
  const bar = Object.assign(document.createElement("div"), {id: "bar"});
  const btn = Object.assign(document.createElement("button"), {id: "fxbtn"});
  document.body.append(bar, btn);

  const rise = (el, delay = 0) => on && el.animate(
    [{opacity: 0, transform: "translateY(40px)"}, {opacity: 1, transform: "none"}],
    {duration: 800, delay, easing: "ease-out", fill: "backwards"});

  const io = new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting) return;
    rise(e.target);
    io.unobserve(e.target);
  }), {threshold: 0.1});

  const start = () => {
    document.documentElement.classList.toggle("fx", on);
    btn.textContent = on ? "Turn animations off" : "Turn animations on";
    if (!on) return;
    $("header > div").forEach((el, i) => rise(el, i * 250));
    $("section h2, section article, #stack .grid > div, #education h3").forEach(el => io.observe(el));
  };
  btn.onclick = () => { on = !on; start(); };
  addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  }, {passive: true});
  start();
})();