(() => {
const menu=document.querySelector(".menu"),nav=document.querySelector("#nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.firstChild.textContent=open?"× ":"☰ ";});
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.firstChild.textContent="☰ ";document.querySelectorAll("#nav a").forEach(x=>x.classList.remove("active"));a.classList.add("active");}));
const filters=document.querySelectorAll("[data-filter]"),cards=document.querySelectorAll(".project");
filters.forEach(btn=>btn.addEventListener("click",()=>{filters.forEach(x=>x.classList.toggle("chosen",x===btn));const filter=btn.dataset.filter;cards.forEach(card=>{card.hidden=filter!=="all"&&!card.dataset.category.split(" ").includes(filter);});}));
const sections=[...document.querySelectorAll("main section[id]")],links=[...document.querySelectorAll("#nav a")];
if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id));}}),{rootMargin:"-35% 0px -55% 0px"});sections.forEach(section=>observer.observe(section));}
document.querySelector("#year").textContent=new Date().getFullYear();
})();