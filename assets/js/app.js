(function(){
  "use strict";
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  /* reveal */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.14,rootMargin:"0px 0px -8% 0px"});
  $$(".r").forEach(function(el){io.observe(el)});
  /* progress bar */
  var pb=$(".pbar");
  function onScroll(){
    var h=document.documentElement.scrollHeight-innerHeight;
    if(pb) pb.style.width=(h>0?scrollY/h*100:0)+"%";
    if(!reduce){$$("[data-par]").forEach(function(el){
      var r=el.getBoundingClientRect(),mid=r.top+r.height/2-innerHeight/2;
      el.style.transform="translate3d(0,"+(mid*-parseFloat(el.dataset.par||0.08)).toFixed(2)+"px,0)";
    });}
  }
  var tick=false;
  addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(function(){onScroll();tick=false})}},{passive:true});
  onScroll();
  /* counters */
  var co=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting) return; var el=e.target,to=parseFloat(el.dataset.count),dec=(el.dataset.dec||"0"),t0=null;
    if(reduce){el.textContent=to.toFixed(+dec);co.unobserve(el);return}
    function step(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/1100,1);var v=to*(1-Math.pow(1-p,3));el.textContent=v.toFixed(+dec);if(p<1)requestAnimationFrame(step)}
    requestAnimationFrame(step);co.unobserve(el);
  })},{threshold:.5});
  $$("[data-count]").forEach(function(el){co.observe(el)});
  /* burger */
  var bg=$(".burger"),nav=$(".nav");
  if(bg) bg.addEventListener("click",function(){nav.classList.toggle("open")});
  /* page transition */
  $$('a[href$=".html"]').forEach(function(a){
    a.addEventListener("click",function(ev){
      if(reduce||ev.metaKey||ev.ctrlKey) return;
      var href=a.getAttribute("href"); if(!href||href.charAt(0)==="#") return;
      ev.preventDefault();
      document.body.style.transition="opacity .28s ease";document.body.style.opacity="0";
      setTimeout(function(){location.href=href},270);
    });
  });
  addEventListener("pageshow",function(){document.body.style.opacity="1"});
  /* form -> whatsapp */
  var WA="https://wa.me/375296102001";
  $$("form.lead").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var g=function(n){var el=f.querySelector('[name="'+n+'"]');return el&&el.value?el.value.trim():""};
      var txt="Заявка с сайта — аренда лафета, Пинск\nИмя: "+g("name")+"\nТелефон: "+g("phone")+"\nЧто перевозим: "+g("cargo")+"\nДаты: "+g("dates")+"\nКомментарий: "+g("msg");
      window.open(WA+"?text="+encodeURIComponent(txt),"_blank");
    });
  });
  /* year */
  $$("[data-year]").forEach(function(el){el.textContent=new Date().getFullYear()});
})();
