const $=s=>document.querySelector(s),listen=$('#listen'),library=$('#library');
const player='<svg><use href="#play"/></svg>';
const url=i=>'https://www.youtube.com/watch?v='+tracks[i][2];
document.querySelectorAll('.social a:nth-child(-n+2)').forEach(a=>{const b=a.cloneNode(true);b.append(a.ariaLabel);$('#services').append(b)});
function render(){
 const q=$('input').value.toLowerCase().trim();
 $('#rows').innerHTML=tracks.map(([title,time],i)=>title.toLowerCase().includes(q)?'<a href="'+url(i)+'">'+player+title+'<time>'+time+'</time></a>':'').join('')||'No matching tracks. Try another title.';
}
$('input').oninput=render;render();
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d && !d.matches(':hover'))d.close()}});
function active(){document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash===(location.hash||'#home')))}
window.onhashchange=active;active();
