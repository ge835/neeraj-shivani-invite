/* animations + activities */
(function(){
  var $=function(s){return document.querySelector(s)},$$=function(s){return document.querySelectorAll(s)};
  function el(html){var t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstChild}

  /* drifting clouds, hanging marigold toran */
  var hero=$('#hero');
  [[40,34,0],[190,48,-20],[520,40,-9]].forEach(function(c){var d=el('<i class="cloud"></i>');d.style.top=c[0]+'px';d.style.animationDuration=c[1]+'s';d.style.animationDelay=c[2]+'s';hero.appendChild(d)});
  function toran(sec){var t=el('<div class="toran" aria-hidden="true"></div>');for(var i=0;i<17;i++){var s=document.createElement('i');s.style.setProperty('--h',(i%4===0?52:i%2?26:39)+'px');s.style.animationDelay=(-i*.23)+'s';t.appendChild(s)}sec.appendChild(t)}

  /* activity sections */
  $('#invite').insertAdjacentHTML('beforebegin',
    '<section class="act" id="reveal"><h2 class="h">Find the Big Date</h2><p class="hint">Scratch the golden layer with your finger</p>'+
    '<div class="scratch rv zm"><span>Save the Date</span><b>10 Feb 2027</b><span>Neeraj ❤ Shivani</span><canvas></canvas></div></section><div class="band"></div>');

  var man=function(c){return '<svg viewBox="0 0 52 110"><circle cx="26" cy="22" r="11" fill="#e6b48c"/><path d="M13 18q13-18 26 0z" fill="#d9d2c0"/><rect x="13" y="15" width="26" height="6" fill="'+c+'"/><path d="M26 33L8 92h36z" fill="#f2ead8"/><rect x="14" y="58" width="24" height="6" fill="'+c+'"/><path d="M19 40L3 58M33 40l16-18" stroke="#f2ead8" stroke-width="6" stroke-linecap="round"/><path d="M20 92v16M32 92v16" stroke="#5b3a22" stroke-width="6"/></svg>'};
  var woman=function(c){return '<svg viewBox="0 0 52 110"><path d="M11 24q15-30 30 0l4 34H7z" fill="'+c+'"/><circle cx="26" cy="24" r="10" fill="#efc19b"/><circle cx="26" cy="19" r="2" fill="#b3122a"/><path d="M26 34L5 104h42z" fill="'+c+'"/><path d="M9 92h34" stroke="#f4c430" stroke-width="5"/><path d="M19 42L3 24M33 42l16 18" stroke="'+c+'" stroke-width="6" stroke-linecap="round"/><path d="M21 104v5M31 104v5" stroke="#5b3a22" stroke-width="5"/></svg>'};
  var dhol='<svg viewBox="0 0 150 100"><path d="M28 18Q75 2 122 18V82Q75 98 28 82Z" fill="#a8461f"/><path d="M28 18L52 90L76 10L100 90L122 18" fill="none" stroke="#f4c430" stroke-width="3"/><ellipse cx="28" cy="50" rx="14" ry="32" fill="#f3e3c3" stroke="#5b2a12" stroke-width="5"/><ellipse cx="122" cy="50" rx="14" ry="32" fill="#f3e3c3" stroke="#5b2a12" stroke-width="5"/></svg>';
  $('#events').insertAdjacentHTML('afterend',
    '<div class="band"></div><section id="nati"><p class="sub">Pahari Nati</p><h2 class="h">Play the Dhol, Join the Nati</h2>'+
    '<div class="dancers">'+man('#b3122a')+woman('#d7263d')+man('#1f6b45')+woman('#e8782d')+man('#b3122a')+woman('#8e2a8b')+'</div>'+
    '<button type="button" id="dhol" aria-label="Play the dhol">'+dhol+'</button><p class="small">Tap the dhol</p></section>');

  $('#end').insertAdjacentHTML('beforebegin',
    '<section class="act" id="ashirwad"><h2 class="h">Lamps of Blessing</h2><p class="hint">Light all five lamps to bless the couple</p>'+
    '<div class="diyas">'+new Array(6).join('<button type="button" class="diya" aria-label="Light the lamp"></button>')+'</div>'+
    '<p class="bless" role="status">Your blessings are received 🙏<br>Neeraj &amp; Shivani</p>'+
    '<div class="orn"></div><h2 class="h">Will You Join Us?</h2>'+
    '<form class="form rv" id="rsvp"><label for="gn">Your name</label><input id="gn" required maxlength="60" autocomplete="name">'+
    '<label>Number of guests</label><div class="step"><button type="button" data-v="-1" aria-label="Fewer">−</button><b id="gc">2</b><button type="button" data-v="1" aria-label="More">+</button></div>'+
    '<label for="gm">Message for the couple</label><textarea id="gm" rows="2" maxlength="200"></textarea>'+
    '<button class="btn" type="submit">Send on WhatsApp</button></form></section><div class="band"></div>');
  toran($('#events'));toran($('#nati'));toran($('#invite'));

  /* scroll variety */
  $$('.chap').forEach(function(c,i){c.classList.add(i%2?'fr2':'fl')});
  $$('.day').forEach(function(c,i){c.classList.add(i%2?'fr2':'fl')});
  $$('.door,.box,.cd').forEach(function(c){c.classList.add('rv','zm')});

  /* flower burst */
  var cols=['#d7263d','#ffb300','#ff7aa2','#e8552d','#fff1c9'];
  function burst(x,y,n){for(var i=0;i<n;i++){var p=el('<i class="burst"></i>'),a=Math.random()*6.283,r=60+Math.random()*190;p.style.left=x+'px';p.style.top=y+'px';p.style.background=cols[i%5];p.style.setProperty('--dx',Math.cos(a)*r+'px');p.style.setProperty('--dy',(Math.sin(a)*r+90)+'px');document.body.appendChild(p);setTimeout(p.remove.bind(p),1700)}}
  function at(e,n){var r=e.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,n)}

  /* sound: dhol taps are synthesised, the music is music.mp3 */
  var ac,out,on=false;
  function audio(){if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ac=new C();out=ac.createGain();out.gain.value=.5;out.connect(ac.destination)}if(ac.state==='suspended')ac.resume();return ac}
  function tone(f,t,d,v,type,end){var o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(end)o.frequency.exponentialRampToValueAtTime(end,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+(end?.005:.06));g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.05)}
  /* wedding song: the family's recording from 0:25, streamed so long files start at once */
  var tag=new Audio('music.mp3');tag.loop=true;tag.preload='auto';tag.volume=.6;
  function start(){var p=tag.play();if(p)p.catch(function(){})}
  function music(v){on=v;if(v){audio();start()}else tag.pause();var b=$('#mus');b.classList.toggle('off',!v);b.textContent=v?'\uD83D\uDD0A':'\uD83D\uDD07';b.setAttribute('aria-pressed',v)}
  var mus=el('<button type="button" class="fab off" id="mus" aria-label="Music on or off">🔇</button>'),flw=el('<button type="button" class="fab" id="flw" aria-label="Shower flowers">🌸</button>');
  document.body.appendChild(mus);document.body.appendChild(flw);
  mus.onclick=function(){music(!on)};
  flw.onclick=function(){burst(innerWidth/2,innerHeight*.35,60)};
  /* leaving for WhatsApp or Maps pauses the song; coming back carries on */
  function away(){if(on)tag.pause()}
  function back(){if(!on||document.hidden||!tag.paused)return;var p=tag.play();if(p)p.catch(function(){document.addEventListener('click',back,{once:true,capture:true})})}
  document.addEventListener('visibilitychange',function(){if(document.hidden)away();else back()});
  addEventListener('pagehide',away);addEventListener('pageshow',back);addEventListener('focus',back);
  $('#openBtn').addEventListener('click',function(){music(true);setTimeout(function(){burst(innerWidth/2,innerHeight*.55,70)},1500)});

  /* dhol */
  var dh=$('#dhol'),calm,duck,beat=new Audio('dhol.mp3');beat.preload='auto';
  dh.addEventListener('click',function(){beat.currentTime=0;var bp=beat.play();if(bp)bp.catch(function(){});if(on){tag.volume=.15;clearTimeout(duck);duck=setTimeout(function(){tag.volume=.6},1500)}dh.classList.add('hit');setTimeout(function(){dh.classList.remove('hit')},100);
    var s=$('#nati');s.style.setProperty('--beat','.6s');at(dh,14);clearTimeout(calm);calm=setTimeout(function(){s.style.removeProperty('--beat')},3000)});

  /* diyas */
  $$('.diya').forEach(function(d){d.addEventListener('click',function(){if(d.classList.contains('lit'))return;d.classList.add('lit');if(audio())tone(660+$$('.diya.lit').length*110,ac.currentTime,.5,.2,'sine');
    if($$('.diya.lit').length===5){$('.bless').classList.add('on');at($('.diyas'),70)}})});

  /* RSVP: opens WhatsApp with the message typed in; the guest presses send */
  var count=2;
  $$('.step button').forEach(function(b){b.addEventListener('click',function(){count=Math.min(20,Math.max(1,count+ +b.dataset.v));$('#gc').textContent=count})});
  $('#rsvp').addEventListener('submit',function(e){e.preventDefault();var m=$('#gm').value.trim(),txt='Hello! This is '+$('#gn').value.trim()+', and I am coming to Neeraj and Shivani’s wedding. Guests: '+count+(m?'\n'+m:'');
    window.open('https://wa.me/919868401761?text='+encodeURIComponent(txt),'_blank','noopener')});

  /* scratch card */
  var box=$('.scratch'),c=box.querySelector('canvas'),x=c.getContext('2d'),down=false;
  c.width=320;c.height=190;
  var g=x.createLinearGradient(0,0,320,190);g.addColorStop(0,'#b8860b');g.addColorStop(.5,'#f7d774');g.addColorStop(1,'#b8860b');
  x.fillStyle=g;x.fillRect(0,0,320,190);x.fillStyle='#6e0b17';x.textAlign='center';x.font='700 24px serif';x.fillText('Scratch here ✨',160,103);
  x.globalCompositeOperation='destination-out';
  var last=null;
  function rub(e){if(!down)return;var r=c.getBoundingClientRect(),px=(e.clientX-r.left)*320/r.width,py=(e.clientY-r.top)*190/r.height,q=last||[px,py];
    x.lineWidth=52;x.lineCap='round';x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(px+.1,py);x.stroke();last=[px,py];
    if(box.classList.contains('done'))return;
    var d=x.getImageData(0,0,320,190).data,clear=0,all=0;for(var i=3;i<d.length;i+=4*97){all++;if(d[i]<40)clear++}
    if(clear/all>.45){box.classList.add('done');at(box,80)}}
  c.addEventListener('pointerdown',function(e){down=true;last=null;c.setPointerCapture(e.pointerId);rub(e)});
  c.addEventListener('pointermove',rub);
  c.addEventListener('pointerup',function(){down=false});c.addEventListener('pointercancel',function(){down=false});

  /* countdown tick */
  if(window.MutationObserver)$$('.cd b').forEach(function(b){new MutationObserver(function(){b.classList.remove('tick');void b.offsetWidth;b.classList.add('tick')}).observe(b,{childList:true})});
})();
