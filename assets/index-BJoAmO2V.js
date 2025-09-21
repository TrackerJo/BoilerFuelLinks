(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const o of e)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function n(e){const o={};return e.integrity&&(o.integrity=e.integrity),e.referrerPolicy&&(o.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?o.credentials="include":e.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(e){if(e.ep)return;e.ep=!0;const o=n(e);fetch(e.href,o)}})();const i={googleGroups:"https://groups.google.com/g/hello-world-2025",playStore:"https://play.google.com/store/apps/details?id=com.njr.boilerFuel"};document.addEventListener("DOMContentLoaded",()=>{l(),d(),f()});function l(){const r=document.getElementById("google-groups-btn"),t=document.getElementById("play-store-btn");r&&(r.href=i.googleGroups,r.addEventListener("click",()=>{console.log("Google Groups link clicked"),r.style.transform="scale(0.95)",setTimeout(()=>{r.style.transform=""},150)})),t&&(t.href=i.playStore,t.addEventListener("click",()=>{console.log("Play Store link clicked"),t.style.transform="scale(0.95)",setTimeout(()=>{t.style.transform=""},150)}))}function d(){const r={threshold:.1,rootMargin:"0px 0px -50px 0px"},t=new IntersectionObserver(s=>{s.forEach(e=>{e.isIntersecting&&e.target.classList.add("animate-in")})},r);document.querySelectorAll(".feature-card, .info-card, .cta-section").forEach(s=>{t.observe(s)})}function f(){document.querySelectorAll(".feature-card").forEach(t=>{t.addEventListener("mouseenter",()=>{const n=t.querySelector(".feature-icon");n&&(n.style.transform="scale(1.1) rotate(5deg)")}),t.addEventListener("mouseleave",()=>{const n=t.querySelector(".feature-icon");n&&(n.style.transform="scale(1) rotate(0deg)")})})}const c=document.createElement("style");c.textContent=`
  .feature-icon {
    transition: transform 0.3s ease;
  }
  
  .feature-card, .info-card, .cta-section {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  
  .feature-card.animate-in, .info-card.animate-in, .cta-section.animate-in {
    opacity: 1;
    transform: translateY(0);
  }
  
  .cta-button {
    position: relative;
    overflow: hidden;
  }
  
  .cta-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
    transition: left 0.6s ease;
  }
  
  .cta-button:hover::before {
    left: 100%;
  }
`;document.head.appendChild(c);
