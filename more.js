/* photo deck + movement on every slide */
(function(){
  var $=function(s,p){return (p||document).querySelector(s)},$$=function(s,p){return [].slice.call((p||document).querySelectorAll(s))};
  function el(h){var t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild}
  function watch(node,cb,th){if(!('IntersectionObserver' in window))return cb(true);new IntersectionObserver(function(es){cb(es[0].isIntersecting)},{threshold:th||.3}).observe(node)}

  /* ---- photo deck ---- */
  var old=$('#gal'),caps=['Together','Forever','One Glance','Engagement Day'];
  var deck=el('<div class="deck" aria-label="Photo"></div>'),dots=el('<div class="dots"></div>');
  var shots=$$('img',old).map(function(im,i){var src=im.getAttribute('src'),f=el('<figure class="shot"><div class="ph"><i></i><img alt="Neeraj and Shivani"></div><figcaption>'+caps[i]+'</figcaption></figure>');
    $('img',f).src=src;$('i',f).style.backgroundImage='url("'+src+'")';deck.appendChild(f);dots.appendChild(document.createElement('i'));return f});
  old.parentNode.replaceChild(deck,old);
  var tip=el('<p class="tiny">👈 Swipe the photos 👉</p>'),zoom=el('<button type="button" class="zoom">🔍 View larger</button>');
  deck.after(dots,tip,zoom);
  var order=shots.map(function(_,i){return i}),busy=false,timer,vis=false,tilt=[0,-5,4,-3];
  function lay(){order.forEach(function(id,d){var s=shots[id];s.style.zIndex=10-d;s.style.transform='translateY('+d*9+'px) scale('+(1-d*.035)+') rotate('+(d?tilt[d%4]:-1)+'deg)';s.classList.toggle('top',!d)});
    $$('i',dots).forEach(function(x,i){x.classList.toggle('on',i===order[0])})}
  function next(left){if(busy)return;busy=true;var s=shots[order[0]];s.classList.add('out');if(left)s.classList.add('lf');
    setTimeout(function(){order.push(order.shift());s.classList.remove('out','lf');lay();busy=false},420);plan()}
  function plan(){clearTimeout(timer);if(vis)timer=setTimeout(function(){next(Math.random()<.5)},3600)}
  var x0=null;
  deck.addEventListener('pointerdown',function(e){x0=e.clientX});
  deck.addEventListener('pointerup',function(e){if(x0===null)return;next(e.clientX-x0<-30);x0=null});
  zoom.onclick=function(){var lb=$('#lb');lb.firstElementChild.src=$('img',shots[order[0]]).src;lb.classList.add('on')};
  lay();watch(deck,function(v){vis=v;plan()},.5);

  /* ---- countdown mandala ---- */
  $('#count').appendChild(el('<i class="mandala" aria-hidden="true"></i>'));

  /* ---- sky lanterns behind the blessings ---- */
  var sky=$('#ashirwad');
  for(var i=0;i<12;i++){var l=el('<i class="lant" aria-hidden="true"></i>');l.style.left=Math.random()*92+'%';l.style.animationDuration=(11+Math.random()*10)+'s';l.style.animationDelay=(-Math.random()*18)+'s';l.style.scale=.5+Math.random()*.7;sky.appendChild(l)}
  $$('.diya').forEach(function(d){d.addEventListener('click',function(){if($$('.diya.lit').length===5)sky.classList.add('all')})});

  /* ---- headings rise when they come into view ---- */
  $$('main .h').forEach(function(h){h.classList.add('wait');watch(h,function(v){if(v)h.classList.remove('wait')},.6)});

  /* ---- floating flowers on the quieter slides ---- */
  [['#invite',['🌸','🌼']],['#reveal',['✨','💛']],['#count',['🌼','🌸']],['#end',['🌼','💮']]].forEach(function(p){var s=$(p[0]);for(var i=0;i<7;i++){var m=el('<i class="mari" aria-hidden="true">'+p[1][i%2]+'</i>');m.style.left=(i%2?3+Math.random()*10:82+Math.random()*10)+'%';m.style.top=(10+i*12)+'%';m.style.animationDelay=(-i*.9)+'s';m.style.fontStyle='normal';s.appendChild(m)}});

  /* ---- family slide: balloons for the little ones, birds, walking baraat ---- */
  var end=$('#end'),names=$$('.sub',end)[0];
  var kids=[['Darshu','#d7263d','Do come to the wedding! 💃'],['Om','#1f7a52','Don’t leave without the Dham! 🍃'],['Shivi','#e8782d','We’ll dance the Nati together! 🥁'],['Kuku','#7a2a8b','We’ll be waiting for you! 🤗']];
  var wrap=el('<div><p class="tiny">Pop the balloons to hear from the children</p><div class="balloons">'+kids.map(function(k){return '<button type="button" class="bal" style="--c:'+k[1]+'">'+k[0]+'</button>'}).join('')+'</div><p class="said" role="status"></p><button type="button" class="redo">↺ Bring back the balloons</button></div>');
  names.after(wrap);
  var bals=$$('.bal',wrap),said=$('.said',wrap);
  bals.forEach(function(b,i){b.onclick=function(){b.classList.add('gone');said.textContent=kids[i][0]+': '+kids[i][2];var r=b.getBoundingClientRect(),c=['🎉','✨','🌸','💛'];
    for(var n=0;n<10;n++){var p=el('<i class="pop">'+c[n%4]+'</i>');p.style.left=(r.left+r.width/2)+'px';p.style.top=(r.top+20)+'px';p.style.setProperty('--dx',(Math.random()*180-90)+'px');document.body.appendChild(p);setTimeout(p.remove.bind(p),1600)}}});
  $('.redo',wrap).onclick=function(){bals.forEach(function(b){b.classList.remove('gone')});said.textContent=''};
  var hill=$('.hills',end),stage=el('<div style="position:relative;margin:6px -22px 0"></div>');
  hill.parentNode.insertBefore(stage,hill);stage.appendChild(hill);hill.style.margin='0';hill.style.width='100%';
  var walk=el('<div class="walk" aria-hidden="true"></div>');walk.innerHTML=($('#cover .baraat')||{}).innerHTML||'';stage.appendChild(walk);
  [[18,13,0],[34,17,-6],[8,21,-11]].forEach(function(b){var d=el('<i class="bird" aria-hidden="true"></i>');d.style.top=b[0]+'px';d.style.animationDuration=b[1]+'s';d.style.animationDelay=b[2]+'s';stage.appendChild(d)});
})();

/* show every story photo uncropped; let the envelope fade out before the card arrives */
(function(){
  [].forEach.call(document.querySelectorAll('.slide'),function(s){var im=s.querySelector('img'),ph=document.createElement('div'),bg=document.createElement('i');ph.className='ph';bg.style.backgroundImage='url("'+im.getAttribute('src')+'")';s.insertBefore(ph,s.firstChild);ph.appendChild(bg);ph.appendChild(im)});
  var env=document.querySelector('.env');
  if(env&&window.MutationObserver)new MutationObserver(function(m,o){if(env.classList.contains('open')){o.disconnect();setTimeout(function(){env.classList.add('away')},1100)}}).observe(env,{attributes:true});
})();

/* replace the emoji burst on "send love" */
(function(){
  var btn=document.querySelector('.love'),story=document.getElementById('story'),player=document.querySelector('.player'),total=0;
  if(!btn||!player)return;
  var shades=[['#ff8fa3','#e0284f'],['#ffd1dc','#ff5d7d'],['#ffe08a','#f4a621']];
  function heart(k){var id='hg'+Math.random().toString(36).slice(2,7),c=shades[k%3];return '<svg viewBox="0 0 32 29"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient></defs><path fill="url(#'+id+')" d="M16 28C6 21 1 15.5 1 9.5C1 4.5 4.8 1 9 1c3 0 5.6 1.7 7 4.3C17.4 2.7 20 1 23 1c4.2 0 8 3.500 8 8.500C31 15.500 26 21 16 28Z"/><path d="M6 9c0-2.500 1.500-4 3.500-4.300" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/></svg>'}
  function add(parent,cls,html,life){var e=document.createElement('i');e.className=cls;e.innerHTML=html;parent.appendChild(e);setTimeout(function(){e.remove()},life);return e}
  btn.onclick=function(){
    total++;btn.textContent='\u2764\uFE0F Love sent \u00D7 '+total;
    add(player,'bigh',heart(0),1850);
    var box=story.getBoundingClientRect(),b=btn.getBoundingClientRect();
    for(var n=0;n<9;n++){var size=16+Math.random()*20,e=add(story,'fh',heart(n),3800);
      e.style.width=size+'px';e.style.left=(b.left-box.left+(n+.5)*b.width/9-size/2)+'px';e.style.bottom=(box.bottom-b.top-10)+'px';e.style.animationDelay=(n%3*.18+Math.random()*.35)+'s';e.firstChild.style.animationDelay=-Math.random()+'s'}
  };
})();
