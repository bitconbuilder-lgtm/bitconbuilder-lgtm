window.addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('hide'),750));
const header=document.querySelector('.header'), topBtn=document.getElementById('top');
window.addEventListener('scroll',()=>{header.classList.toggle('scrolled',window.scrollY>60);topBtn.classList.toggle('show',window.scrollY>500);});
document.getElementById('menu').addEventListener('click',()=>document.getElementById('nav').classList.toggle('show'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('nav').classList.remove('show')));
const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('active')})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
document.querySelectorAll('.faq-item button').forEach(btn=>btn.addEventListener('click',()=>btn.parentElement.classList.toggle('open')));
topBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));