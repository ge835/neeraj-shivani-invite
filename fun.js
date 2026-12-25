/* story player, envelope, activities for each day */
(function(){
  var $=function(s,p){return (p||document).querySelector(s)},$$=function(s,p){return [].slice.call((p||document).querySelectorAll(s))};
  function el(h){var t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild}
  function seen(node,cb,th){if(!('IntersectionObserver' in window))return cb(true);new IntersectionObserver(function(es){cb(es[0].isIntersecting)},{threshold:th||.5}).observe(node)}
  function pop(node,chars,n){var r=node.getBoundingClientRect();for(var i=0;i<n;i++){var p=el('<i class="pop">'+chars[i%chars.length]+'</i>');p.style.left=(r.left+Math.random()*r.width)+'px';p.style.top=(r.top+r.height*.7)+'px';p.style.setProperty('--dx',(Math.random()*120-60)+'px');p.style.animationDelay=Math.random()*.4+'s';document.body.appendChild(p);setTimeout(p.remove.bind(p),2100)}}

  /* ---- love story ---- */
  var story=$('#story'),chaps=$$('.chap',story),tags=['Chapter 1','Chapter 2','Chapter 3'];
  var pl=el('<div class="player rv zm" aria-roledescription="carousel"><div class="bars"></div><button type="button" class="nav p" aria-label="Previous">‹</button><button type="button" class="nav n" aria-label="Next">›</button></div>');
  var slides=chaps.map(function(c,i){var s=el('<div class="slide"></div>');var img=$('img',c);img.removeAttribute('loading');s.appendChild(img);
    var cap=el('<div class="cap"><small>'+tags[i]+'</small></div>');cap.appendChild($('h3',c));cap.appendChild($('p',c));s.appendChild(cap);pl.appendChild(s);$('.bars',pl).appendChild(document.createElement('i'));c.remove();return s});
  $$('.dot',story).forEach(function(d){d.remove()});
  var duo=el('<div class="duo" aria-hidden="true"><i>❤️</i><i>💛</i></div>');story.appendChild(duo);story.appendChild(pl);
  var love=el('<button type="button" class="love">❤️ Send love to the couple</button>');story.appendChild(love);
  var cur=0,timer,vis=false;
  function show(i){cur=(i+slides.length)%slides.length;slides.forEach(function(s,k){s.classList.toggle('on',k===cur)});
    $$('.bars i',pl).forEach(function(b,k){b.className=k<cur?'done':'';if(k===cur){void b.offsetWidth;b.className='now'}});
    clearTimeout(timer);if(vis)timer=setTimeout(function(){show(cur+1)},5500)}
  $('.nav.p',pl).onclick=function(e){e.stopPropagation();show(cur-1)};
  $('.nav.n',pl).onclick=function(e){e.stopPropagation();show(cur+1)};
  pl.addEventListener('click',function(){show(cur+1)});
  show(0);
  seen(pl,function(v){vis=v;pl.classList.toggle('paused',!v);if(v){duo.classList.add('on');show(cur)}else clearTimeout(timer)},.45);
  love.onclick=function(){pop(love,['❤️','💛','💕','🌸'],16)};

  /* ---- envelope that opens into the invitation ---- */
  var box=$('#invite .box');box.classList.add('shut');
  var env=el('<button type="button" class="env" aria-label="Open the invitation envelope"><span class="bk"></span><span class="lt">Neeraj &amp; Shivani</span><span class="fp"></span><span class="fl2"></span><span class="seal">N♥S</span><span class="tap">👆 Tap the seal</span></button>');
  box.parentNode.insertBefore(env,box);
  var auto,opened=false;
  function openEnv(){if(opened)return;opened=true;clearTimeout(auto);env.classList.add('open');
    setTimeout(function(){pop(env,['🌸','✨','💛'],18)},300);
    setTimeout(function(){env.remove();box.classList.remove('shut','rv','zm');box.classList.add('unfold')},1500)}
  env.onclick=openEnv;
  seen(env,function(v){clearTimeout(auto);if(v&&!opened)auto=setTimeout(openEnv,6000)},.8);

  /* ---- an activity inside each day ---- */
  var days=$$('#events .day');

  /* day 1: mehndi draws itself on the hand */
  var lines=['M75 150a18 18 0 1 1 .1 0','M75 141a9 9 0 1 1 .1 0','M75 104V92M75 96q-12-4-14-14M75 96q12-4 14-14','M50 128q-8-12 2-24M100 128q8-12-2-24','M42 68v-26M37 56l5-6 5 6','M63 62V20M58 40l5-7 5 7M58 52l5-7 5 7','M87 62V24M82 44l5-7 5 7M82 55l5-7 5 7','M108 72V42M103 58l5-6 5 6','M28 122q-6-10-14-16','M55 168h40M58 175h34'];
  days[0].appendChild(el('<div class="play"><h4>🌿 Apply the Mehndi</h4><svg class="hand" viewBox="0 0 150 190" role="button" tabindex="0" aria-label="Apply mehndi"><path d="M45 188v-30Q30 145 22 128L6 108q-5-12 8-12l20 18V42q0-10 8-10t8 10v42h4V18q0-11 9-11t9 11v66h4V22q0-11 9-11t9 11v64h4V40q0-10 8-10t8 10v86q0 24-13 34v28z" fill="#f0c29c" stroke="#b9825c" stroke-width="2"/>'+lines.map(function(d,i){return '<path class="m" pathLength="1" style="transition-delay:'+i*.28+'s" d="'+d+'"/>'}).join('')+'</svg><p class="msg" role="status">Tap the hand</p></div>'));
  var hand=$('.hand',days[0]);
  function mehndi(){var m=$('.msg',days[0]);if(hand.classList.contains('on')){hand.classList.remove('on');m.textContent='Tap the hand';return}
    hand.classList.add('on');m.textContent='The mehndi is setting…';setTimeout(function(){if(hand.classList.contains('on')){m.textContent='Lovely! The colour will be deep 🧡';pop(hand,['🧡','🌿'],10)}},3800)}
  hand.addEventListener('click',mehndi);hand.addEventListener('keydown',function(e){if(e.key==='Enter')mehndi()});

  /* day 2: send the baraat to the bride's home */
  var bsvg=($('#cover .baraat')||{}).innerHTML||'';
  days[1].appendChild(el('<div class="play"><h4>🐎 Send off the Baraat</h4><div class="track"><span class="from">🏡</span><span class="bar">'+bsvg+'</span><span class="to">🛕</span></div><button type="button" class="go">Start the Baraat!</button><p class="msg" role="status">Tikkri Ghuralan to Bharthwan</p></div>'));
  var trk=$('.track',days[1]),go=$('.go',days[1]),bm=$('.msg',days[1]),busy;
  go.onclick=function(){if(trk.classList.contains('go')){trk.classList.remove('go');bm.textContent='Tikkri Ghuralan to Bharthwan';go.textContent='Start the Baraat!';clearTimeout(busy);return}
    trk.classList.add('go');bm.textContent='The Baraat is on its way with drums…';go.textContent='↺ Again';
    busy=setTimeout(function(){bm.textContent='The Baraat has arrived! Welcome 🎉';pop(trk,['🎉','🌸','🥁'],14)},4100)};

  /* day 3: serve the dham on a leaf plate */
  var dishes=[['Rice','#fffdf3',50,50],['Madra','#f1e3b4',50,18],['Dal','#e8b53a',80,35],['Khatta','#a9502a',78,70],['Sweet','#f6a21e',50,83],['Rajma','#b0553a',21,69],['Kadhi','#f2cf4a',20,34]];
  days[2].appendChild(el('<div class="play"><h4>🍃 Serve the Dham</h4><div class="pattal">'+dishes.map(function(d){return '<i class="dish" style="left:'+d[2]+'%;top:'+d[3]+'%;background:'+d[1]+';font-style:normal'+(d[1]==='#a9502a'||d[1]==='#b0553a'?';color:#fff':'')+'">'+d[0]+'</i>'}).join('')+'</div><button type="button" class="go">Serve</button><p class="msg" role="status"></p></div>'));
  var ds=$$('.dish',days[2]),srv=$('.go',days[2]),dm=$('.msg',days[2]),n=0;
  srv.onclick=function(){if(n===ds.length){n=0;ds.forEach(function(d){d.classList.remove('on')});dm.textContent='';srv.textContent='Serve';return}
    ds[n++].classList.add('on');if(n===ds.length){dm.textContent='The Dham is ready, please enjoy 🙏';srv.textContent='↺ Again';pop($('.pattal',days[2]),['😋','✨'],12)}else srv.textContent='Serve more ('+n+'/'+ds.length+')'};
})();
