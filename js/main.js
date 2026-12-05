(function(){
  var nav=document.getElementById('nav'),links=document.getElementById('links'),btn=document.getElementById('menuBtn');
  window.addEventListener('scroll',function(){nav.classList.toggle('solid',window.scrollY>60)});
  btn.addEventListener('click',function(){var o=links.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
  links.addEventListener('click',function(e){if(e.target.tagName==='A'){links.classList.remove('open')}});

  // 倒數計時
  var target=new Date('2026-12-19T09:00:00+08:00').getTime(),cd=document.getElementById('countdown');
  function tick(){var d=target-Date.now();if(d<=0){cd.textContent='活動進行中／已結束，感謝參與！';return}
    var day=Math.floor(d/864e5),h=Math.floor(d/36e5)%24,m=Math.floor(d/6e4)%60,s=Math.floor(d/1e3)%60;
    cd.innerHTML='距離活動還有 <b>'+day+'</b>天 <b>'+h+'</b>時 <b>'+m+'</b>分 <b>'+s+'</b>秒'}
  tick();setInterval(tick,1000);

  // 照片牆
  var photos=[],box=document.getElementById('photos');
  for(var i=1;i<=16;i++)photos.push('images/g'+(i<10?'0':'')+i+'.jpg');
  photos.forEach(function(src,idx){var b=document.createElement('button');b.setAttribute('aria-label','放大第'+(idx+1)+'張照片');
    b.innerHTML='<img src="'+src+'" alt="風箏活動照片 '+(idx+1)+'" loading="lazy">';b.onclick=function(){open(idx)};box.appendChild(b)});
  var lb=document.getElementById('lightbox'),img=document.getElementById('lbImg'),cur=0;
  function open(i){cur=(i+photos.length)%photos.length;img.src=photos[cur];lb.hidden=false}
  document.getElementById('lbClose').onclick=function(){lb.hidden=true};
  document.getElementById('lbPrev').onclick=function(){open(cur-1)};
  document.getElementById('lbNext').onclick=function(){open(cur+1)};
  lb.addEventListener('click',function(e){if(e.target===lb)lb.hidden=true});
  document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowLeft')open(cur-1);if(e.key==='ArrowRight')open(cur+1)});

  // 捲動淡入
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}})},{threshold:.15});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
})();
