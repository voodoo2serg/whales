"use strict";
document.querySelectorAll("[data-print]").forEach(b=>b.addEventListener("click",()=>window.print()));
document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",async()=>{const t=document.getElementById(b.dataset.copy),p=b.closest(".dp-card")?.querySelector(".dp-feedback");if(!t)return;try{await navigator.clipboard.writeText(t.value);if(p)p.textContent="Текст скопирован.";}catch{t.focus();t.select();if(p)p.textContent="Текст выделен — скопируйте вручную.";}}));
