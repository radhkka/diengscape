const canvas = document.querySelector('#canvas');
function fit() {
  canvas.style.zoom = Math.min(document.documentElement.clientWidth / 1280, 1.35);
}
fit();
window.addEventListener('resize',fit);
function locate(){
  const pin=location.hash.match(/^#pin([1-5])$/);
  if(!pin)return;
  const mobile=window.innerWidth<=760;
  document.querySelectorAll('.sat a').forEach(a=>a.classList.toggle('active',a.id==='m'+pin[1]));
  document.getElementById((mobile?'m':'pin')+pin[1])?.scrollIntoView({block:'center'});
}
window.addEventListener('load',locate);
window.addEventListener('hashchange',locate);
