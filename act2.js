/* baraat scene with crackers, dham plate, children's message */
(function(){
  var days=document.querySelectorAll('#events .day');if(days.length<3)return;
  function muted(){var m=document.getElementById('mus');return !m||m.classList.contains('off')}

  /* ---------- baraat ---------- */
  function house(x,y,w,h,label,big){var s='<g transform="translate('+x+' '+y+')">',r=big?30:20;
    s+='<rect y="'+r+'" width="'+w+'" height="'+(h-r)+'" fill="#c98b4a"/>';
    for(var i=r+12;i<h-14;i+=14)s+='<rect y="'+i+'" width="'+w+'" height="3" fill="#6b3f1d"/>';
    s+='<rect y="'+(h-14)+'" width="'+w+'" height="14" fill="#a99a84"/>';
    s+='<path d="M-10 '+(r+4)+'L'+w*.2+' 4H'+w*.8+'L'+(w+10)+' '+(r+4)+'Z" fill="#47535f" stroke="#e2ac3b" stroke-width="2"/>';
    for(var t=-4;t<w+2;t+=9)s+='<path d="M'+t+' '+(r+4)+'h8l-4 7z" fill="#7a451f"/>';
    s+='<path d="M'+w/2+' 4v-9" stroke="#e2ac3b" stroke-width="2"/><circle cx="'+w/2+'" cy="-6" r="3" fill="#f4c430"/>';
    var dw=w*.36,dx=(w-dw)/2,dh=(h-r)*.62;
    s+='<path d="M'+dx+' '+h+'V'+(h-dh)+'a'+dw/2+' '+dw/2+' 0 0 1 '+dw+' 0V'+h+'Z" fill="'+(big?'#ffcf6a':'#4a2710')+'" stroke="#8e1220" stroke-width="3"/>';
    s+='<rect x="4" y="'+(r+20)+'" width="'+(dx-9)+'" height="18" rx="6" fill="#ffd98a" stroke="#4a2710" stroke-width="2"/><rect x="'+(dx+dw+5)+'" y="'+(r+20)+'" width="'+(dx-9)+'" height="18" rx="6" fill="#ffd98a" stroke="#4a2710" stroke-width="2"/>';
    s+='</g>';return s}
  function man(x,y,coat,extra){return '<g class="hop"><g transform="translate('+x+' '+y+')"><circle cx="11" cy="9" r="7" fill="#e6b48c"/><path d="M3 6q8-12 16 0z" fill="#e8e0cc"/><rect x="3" y="4" width="16" height="4" fill="#b3122a"/><path d="M11 16L1 43h20z" fill="'+coat+'"/><rect x="5" y="28" width="12" height="3" fill="#f4c430"/><path d="M7 43v11M15 43v11" stroke="#3b2416" stroke-width="4"/>'+(extra||'')+'</g></g>'}
  var groom='<g class="hop"><g transform="translate(112 112)">'+
    '<path d="M22 66l-4 26M36 68v24M66 68v24M78 64l5 27" stroke="#f3f0ea" stroke-width="6" stroke-linecap="round"/>'+
    '<ellipse cx="48" cy="58" rx="36" ry="17" fill="#fffdf8"/><path d="M74 52q10-24 24-28l8 12q-12 6-17 26z" fill="#fffdf8"/><path d="M98 24l4-9 4 11z" fill="#fffdf8"/><circle cx="100" cy="29" r="1.8" fill="#222"/>'+
    '<path d="M13 52q-14 8-9 26" stroke="#d9cbb0" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M30 44h36l-3 26H33z" fill="#b3122a" stroke="#f4c430" stroke-width="2"/>'+
    '<path d="M40 46l-2-22q10-8 20 0l-2 22z" fill="#8e1220"/><circle cx="48" cy="17" r="8" fill="#e6b48c"/><path d="M38 14q10-18 20 0z" fill="#f4c430"/><path d="M40 14v12M44 14v9M52 14v9M56 14v12" stroke="#ffe9a8" stroke-width="1.6"/>'+
    '<path d="M46 26q5 12 12 0" stroke="#ff7a2e" stroke-width="4" fill="none"/><path d="M42 68l12 12" stroke="#f2ead8" stroke-width="6"/>'+
    '<path d="M22 56V-12" stroke="#e2ac3b" stroke-width="3"/><path d="M0-10q22-24 46 0z" fill="#d7263d" stroke="#f4c430" stroke-width="2"/><path d="M2-10v8M13-10v8M24-10v8M35-10v8M44-10v8" stroke="#f4c430" stroke-width="2"/></g></g>';
  var drum='<ellipse cx="17" cy="29" rx="12" ry="9" fill="#a8461f" stroke="#f4c430" stroke-width="2"/>';
  var horn='<path d="M14 14q22 0 22-22" fill="none" stroke="#f4c430" stroke-width="3.500"/><circle cx="36" cy="-9" r="4" fill="#f4c430"/>';
  var arms='<path d="M9 22L-3 8M13 22L25 8" stroke="#f2ead8" stroke-width="4" stroke-linecap="round"/>';
  var stars='';for(var i=0;i<40;i++)stars+='<circle cx="'+(i*97%400)+'" cy="'+(i*41%90+6)+'" r="'+(i%3?1:1.6)+'" fill="#fff"/>';
  var lamps='';for(var k=0;k<13;k++)lamps+='<circle cx="'+(288+k*8.500)+'" cy="'+(112+Math.sin(k/12*3.14)*9)+'" r="3" fill="'+['#f4c430','#ff5d73','#7ee0a0'][k%3]+'"/>';
  var svg='<svg viewBox="0 0 400 236" role="img" aria-label="Baraat"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#171244"/><stop offset=".7" stop-color="#7a3f6e"/><stop offset="1" stop-color="#e8955a"/></linearGradient><clipPath id="door"><rect x="-60" y="0" width="399" height="236"/></clipPath></defs>'+
    '<rect width="400" height="236" fill="url(#sk)"/>'+stars+'<circle cx="200" cy="40" r="13" fill="#ffe9a8"/>'+
    '<path d="M0 160L60 90 105 135 170 70 240 145 300 95 400 165V236H0Z" fill="#4a4a72"/><path d="M170 70l-19 22 12-3 8 8 9-9 10 5zM60 90l-14 16 9-2 6 6 7-8 8 4z" fill="#fff"/><path d="M0 172Q100 138 200 168T400 160V236H0Z" fill="#2c4a3a"/>'+
    house(8,112,62,92,'Tikkri Ghuralan')+house(284,86,108,118,'Bharthwan',true)+
    '<rect y="206" width="400" height="30" fill="#2a1a14"/><path d="M0 204h400" stroke="#c9a06a" stroke-width="6"/>'+
    '<g class="lamps">'+lamps+'</g>'+
    '<text x="52" y="226" text-anchor="middle" font-size="15" fill="#ffe9a8">Tikkri Ghuralan</text><text x="338" y="226" text-anchor="middle" font-size="15" fill="#ffe9a8">Bharthwan</text>'+
    '<g clip-path="url(#door)"><g class="party">'+man(0,148,'#e8782d',arms)+man(24,150,'#1f6b45',arms)+man(50,149,'#7a2a8b',drum)+man(84,149,'#f2ead8',horn)+groom+man(228,150,'#b3122a',arms)+'</g></g></svg>';
  var p2=days[1].querySelector('.play');
  p2.innerHTML='<h4>🐎 Send off the Baraat</h4><div class="scene2">'+svg+'</div><button type="button" class="go">Start the Baraat!</button><p class="msg" role="status">Tikkri Ghuralan to Bharthwan</p>';
  var sc=p2.querySelector('.scene2'),go=p2.querySelector('.go'),msg=p2.querySelector('.msg'),ac;

  function bang(){if(muted())return;var C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=ac||new C();if(ac.state==='suspended')ac.resume();
    var n=ac.sampleRate*.35,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,4)*(Math.random()<.5?1:.3);
    var s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=.5;s.connect(g);g.connect(ac.destination);s.start()}
  var cols=['#ffd54a','#ff5d73','#7ee0a0','#6fc3ff','#ff9a3c','#e59bff'];
  function cracker(){var x=12+Math.random()*76,y=10+Math.random()*45,c=cols[Math.floor(Math.random()*6)];bang();
    for(var i=0;i<24;i++){var e=document.createElement('i'),a=i/24*6.283,r=30+Math.random()*48;e.className='spark';e.style.left=x+'%';e.style.top=y+'%';e.style.color=i%5?c:'#fff';e.style.setProperty('--dx',Math.cos(a)*r+'px');e.style.setProperty('--dy',Math.sin(a)*r+14+'px');sc.appendChild(e);setTimeout(e.remove.bind(e),1300)}}
  function show(){var n=0,t=setInterval(function(){cracker();if(++n%2===0)cracker();if(n>=9)clearInterval(t)},330)}
  go.onclick=function(){
    if(sc.classList.contains('done'))return show();
    if(sc.classList.contains('go'))return;
    sc.classList.add('go');go.disabled=true;go.textContent='Baraat on the way…';msg.textContent='The Baraat sets off with drums 🥁';
    setTimeout(function(){sc.classList.add('done');go.disabled=false;go.textContent='🎆 More fireworks';msg.textContent='The Baraat has arrived! Welcome 🎉';show()},7100)};

  /* ---------- dham ---------- */
  function bowl(inner){return '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="#7d9a3e"/><path d="M50 1v98M1 50h98M15 15l70 70M85 15L15 85" stroke="#5f7a2b" stroke-width="1.5"/><circle cx="50" cy="50" r="41" fill="#5f7a2b"/>'+inner+'</svg>'}
  var sd=3;function r(){sd=(sd*16807)%2147483647;return sd/2147483647}
  function bits(n,rad,fn){var s='';for(var i=0;i<n;i++){var a=r()*6.283,d=Math.sqrt(r())*rad;s+=fn(50+Math.cos(a)*d,50+Math.sin(a)*d,r()*180)}return s}
  function grain(c){return function(x,y,a){return '<ellipse cx="'+x+'" cy="'+y+'" rx="3.400" ry="1.300" fill="'+c+'" stroke="#0002" stroke-width=".4" transform="rotate('+a+' '+x+' '+y+')"/>'}}
  function bean(c,rx,ry){return function(x,y,a){return '<g transform="rotate('+a+' '+x+' '+y+')"><ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'"/><ellipse cx="'+(x-1.500)+'" cy="'+(y-1.500)+'" rx="'+rx*.35+'" ry="'+ry*.25+'" fill="#fff" opacity=".35"/></g>'}}
  function gravy(c){return '<circle cx="50" cy="50" r="38" fill="'+c+'"/><path d="M26 38q14-16 34-10" stroke="#fff" stroke-width="3" fill="none" opacity=".3" stroke-linecap="round"/>'}
  function leaf(x,y,a){return '<path d="M'+x+' '+y+'q4-4 8 0q-4 4-8 0z" fill="#2f7a2c" transform="rotate('+a+' '+x+' '+y+')"/>'}
  var food=[
    ['Rice',50,50,bowl('<circle cx="50" cy="50" r="35" fill="#f1ede0"/>'+bits(170,33,grain('#fffefa'))),'mid'],
    ['Rajma Madra',50,17,bowl(gravy('#d9a05a')+bits(20,28,bean('#7d2a1c',7,4.500))+bits(9,30,leaf))],
    ['Teliya Mah',78,33,bowl(gravy('#4a3a22')+bits(60,31,bean('#241a10',3.800,2.800))+bits(9,28,function(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="1.800" fill="#f2b632"/>'}))],
    ['Chana Khatta',78,67,bowl(gravy('#7c3b17')+bits(17,27,bean('#d99a4e',6,5.500))+bits(6,26,leaf))],
    ['Sweet Rice',50,83,bowl('<circle cx="50" cy="50" r="36" fill="#e99a16"/>'+bits(130,33,grain('#ffc83a'))+bits(8,26,bean('#f6e7c4',5,3))+bits(9,28,bean('#5a2316',3,2.500)))],
    ['Kadhi',22,67,bowl(gravy('#f0c933')+bits(5,22,function(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="10" fill="#c98a1e"/><circle cx="'+(x-3)+'" cy="'+(y-3)+'" r="4" fill="#e6b04a"/>'})+bits(12,30,function(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="1.300" fill="#3b2a10"/>'}))],
    ['Sepu Badi',22,33,bowl(gravy('#5d7a22')+bits(9,24,function(x,y,a){return '<rect x="'+(x-7)+'" y="'+(y-6)+'" width="14" height="12" rx="3" fill="#b9a24a" stroke="#6b5a1c" stroke-width="1.500" transform="rotate('+a+' '+x+' '+y+')"/>'}))]];
  var veins='';for(var v=0;v<24;v++){var a=v/24*6.283;veins+='<path d="M50 50L'+(50+Math.cos(a)*50)+' '+(50+Math.sin(a)*50)+'" stroke="#a9cf7a" stroke-width=".5"/>'}
  var p3=days[2].querySelector('.play');
  p3.innerHTML='<h4>🍃 Serve the Dham</h4><div class="pattal2"><svg viewBox="0 0 100 100" aria-hidden="true">'+veins+'</svg>'+food.map(function(f){return '<div class="food '+(f[4]||'')+'" style="left:'+f[1]+'%;top:'+f[2]+'%">'+f[3]+'<b>'+f[0]+'</b></div>'}).join('')+'</div><button type="button" class="go">Serve</button><p class="msg" role="status">Serve the dishes one by one</p>';
  var fs=p3.querySelectorAll('.food'),srv=p3.querySelector('.go'),dm=p3.querySelector('.msg'),n=0;
  srv.onclick=function(){if(n===fs.length){n=0;[].forEach.call(fs,function(f){f.classList.remove('on')});srv.textContent='Serve';dm.textContent='Serve the dishes one by one';return}
    var f=fs[n++];f.classList.add('on');dm.textContent=f.querySelector('b').textContent+' is served 😋';srv.textContent='Serve more ('+n+'/'+fs.length+')';
    if(n===fs.length){dm.textContent='The Dham is ready, please enjoy 🙏';srv.textContent='↺ Again'}};

  /* ---------- children's balloons ---------- */
  var wrap=document.querySelector('#end .balloons');if(!wrap)return;
  var box=wrap.parentNode,old=box.querySelector('.said'),redo=box.querySelector('.redo');
  var note=document.createElement('div');note.className='note2';note.setAttribute('role','status');old.parentNode.replaceChild(note,old);
  var first='<small>From the children</small>A parade of happiness is coming to our home.<br>Your visit will double the joy! 💛';
  var lines=['Everyone please come, we’ll dance a lot together! 💃','Don’t go back without tasting the Dham! 🍃','Your blessings are the sweetest gift 🙏','We’ll be waiting for you at the door! 🤗'];
  function say(h){note.innerHTML=h;note.classList.remove('new');void note.offsetWidth;note.classList.add('new')}
  say(first);
  var bals=wrap.querySelectorAll('.bal'),popped=0;
  [].forEach.call(bals,function(b,i){var prev=b.onclick;b.onclick=function(){if(b.classList.contains('gone'))return;if(prev)prev.call(b);popped++;if(popped===bals.length)setTimeout(function(){if(popped===bals.length)wrap.style.display='none'},600);
    say('<small>'+b.textContent+'’s message</small>'+lines[i]+(popped===bals.length?'<br>— <b>Darshu, Om, Shivi & Kuku</b>':''))}});
  redo.onclick=function(){popped=0;wrap.style.display='';[].forEach.call(bals,function(b){b.classList.remove('gone')});say(first)};
})();
