const menu=document.querySelector('#menu'), nav=document.querySelector('#nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
function updateNav(){const id=location.hash||'#home';nav.querySelectorAll('a').forEach(a=>{a.classList.toggle('active',a.getAttribute('href')===id);});}
window.addEventListener('hashchange',updateNav);updateNav();
document.querySelector('#year').textContent=new Date().getFullYear();
document.querySelector('#copy').addEventListener('click',async()=>{const email='mamunxyzofficial@gmail.com',status=document.querySelector('#status');try{if(!navigator.clipboard)throw Error();await navigator.clipboard.writeText(email);status.textContent='Email copied.';}catch{status.textContent='Email: '+email;}});
