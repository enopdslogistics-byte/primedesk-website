(function(){
var mb=document.getElementById('menuBtn'),nl=document.getElementById('navLinks');
if(mb){mb.addEventListener('click',function(){var o=nl.classList.toggle('open');mb.setAttribute('aria-expanded',o);});}
document.querySelectorAll('.tab').forEach(function(t){t.addEventListener('click',function(){
  document.querySelectorAll('.tab').forEach(function(x){x.setAttribute('aria-selected','false');});
  t.setAttribute('aria-selected','true');var f=t.dataset.filter;
  document.querySelectorAll('.niche').forEach(function(c){c.classList.toggle('hide',f!=='all'&&c.dataset.cat!==f);});
});});
var ps=new URLSearchParams(location.search);
ps.forEach(function(v,k){document.querySelectorAll('select[name="'+k+'"]').forEach(function(s){
  for(var i=0;i<s.options.length;i++){if(s.options[i].text===v||s.options[i].value===v){s.selectedIndex=i;break;}}
});});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.1});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});}else{document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');});}
document.querySelectorAll('form.fs-form').forEach(function(form){
  var msg=form.querySelector('.form-msg'),btn=form.querySelector('button[type=submit]');
  form.addEventListener('submit',function(e){
    e.preventDefault();var label=btn.textContent;btn.disabled=true;btn.textContent='Sending...';
    fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}})
    .then(function(r){msg.style.display='block';
      if(r.ok){msg.style.color='#1E7D4F';msg.textContent='Thank you! We’ll get back to you soon. You can also reach us on WhatsApp: 0907 107 0438.';form.reset();}
      else{msg.style.color='#B42318';msg.textContent='Something went wrong. Please message us on WhatsApp (0907 107 0438) or email primedesk.dig@gmail.com.';}})
    .catch(function(){msg.style.display='block';msg.style.color='#B42318';msg.textContent='Network error. Please message us on WhatsApp (0907 107 0438) or email primedesk.dig@gmail.com.';})
    .then(function(){btn.disabled=false;btn.textContent=label;});
  });
});
var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
