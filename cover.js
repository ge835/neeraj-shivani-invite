/* opening scene: knock, doors open, walk in */
(function(){
  var cover=document.getElementById('cover'),btn=document.getElementById('openBtn');
  var scene=cover.querySelector('.scene'),house=cover.querySelector('.house');
  function uri(s){return 'url("data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)+'")'}

  /* one carved door leaf */
  function flower(cx,cy,r){var s='';for(var i=0;i<8;i++)s+='<ellipse cx="'+cx+'" cy="'+(cy-r*.55)+'" rx="'+r*.2+'" ry="'+r*.45+'" fill="#c98a43" stroke="#3b1f0c" stroke-width="1" transform="rotate('+i*45+' '+cx+' '+cy+')"/>';return s+'<circle cx="'+cx+'" cy="'+cy+'" r="'+r*.22+'" fill="#e2ac3b"/>'}
  function panel(y,h){return '<rect x="14" y="'+y+'" width="72" height="'+h+'" rx="5" fill="#7c451f" stroke="#3b1f0c" stroke-width="3"/><rect x="20" y="'+(y+6)+'" width="60" height="'+(h-12)+'" rx="3" fill="none" stroke="#d29a4c" stroke-width="1.5"/>'}
  var studs='';for(var y=12;y<300;y+=24)studs+='<circle cx="6" cy="'+y+'" r="2.6" fill="#e2ac3b"/><circle cx="94" cy="'+y+'" r="2.6" fill="#e2ac3b"/>';
  var leaf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 300" preserveAspectRatio="none"><rect width="100" height="300" fill="#925628"/>'+
    '<path d="M25 0v300M50 0v300M75 0v300" stroke="#6b3a17" stroke-width="1.5"/>'+panel(34,82)+flower(50,75,27)+panel(126,58)+
    '<path d="M50 134l18 21-18 21-18-21z" fill="#c98a43" stroke="#3b1f0c" stroke-width="2"/><circle cx="50" cy="155" r="6" fill="#e2ac3b"/>'+
    panel(196,88)+flower(50,240,27)+studs+'</svg>';
  cover.style.setProperty('--leaf',uri(leaf));

  /* snow and garland */
  for(var i=0;i<22;i++){var f=document.createElement('i');f.className='snow';f.style.left=Math.random()*100+'%';f.style.animationDuration=6+Math.random()*7+'s';f.style.animationDelay=-Math.random()*12+'s';f.style.scale=.5+Math.random();scene.appendChild(f)}
  var g=cover.querySelector('.garland');
  for(var j=0;j<15;j++){var b=document.createElement('i');b.style.setProperty('--h',[44,22,33,22][j%4]+'px');b.style.animationDelay=-j*.2+'s';g.appendChild(b)}

  /* little baraat: drummer, ransingha player, palki */
  function man(x,c,extra){return '<g class="w"><g transform="translate('+x+' 0)"><circle cx="15" cy="16" r="7" fill="#e6b48c"/><path d="M7 13q8-13 16 0z" fill="#ddd5c2"/><rect x="7" y="11" width="16" height="4" fill="'+c+'"/><path d="M15 23L5 52h20z" fill="#f2ead8"/><rect x="8" y="36" width="14" height="4" fill="'+c+'"/><path d="M11 52v12M19 52v12" stroke="#3b2416" stroke-width="4"/>'+(extra||'')+'</g></g>'}
  var drum='<ellipse cx="24" cy="38" rx="11" ry="8" fill="#a8461f" stroke="#f4c430" stroke-width="2"/>';
  var horn='<path d="M19 20q22 0 22-17" fill="none" stroke="#f4c430" stroke-width="3"/><circle cx="41" cy="3" r="3.5" fill="#f4c430"/>';
  var palki='<g class="w"><path d="M128 27h104" stroke="#e2ac3b" stroke-width="3"/><path d="M158 24q22-22 44 0z" fill="#d7263d"/><circle cx="180" cy="6" r="3" fill="#f4c430"/><rect x="161" y="24" width="38" height="27" fill="#b3122a"/><rect x="170" y="29" width="20" height="18" rx="9" fill="#ffd88a"/><rect x="159" y="49" width="42" height="4" fill="#f4c430"/></g>';
  cover.querySelector('.baraat').innerHTML='<svg viewBox="0 0 260 66">'+man(4,'#b3122a',drum)+man(58,'#1f6b45',horn)+man(122,'#e8782d')+palki+man(208,'#b3122a')+'</svg>';

  /* knock sound, synthesised */
  function knock(){var C=window.AudioContext||window.webkitAudioContext;if(!C)return;var a=new C(),o,v,t;
    [0,.22].forEach(function(d){t=a.currentTime+d;o=a.createOscillator();v=a.createGain();o.type='triangle';o.frequency.setValueAtTime(190,t);o.frequency.exponentialRampToValueAtTime(70,t+.1);v.gain.setValueAtTime(.7,t);v.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(v);v.connect(a.destination);o.start(t);o.stop(t+.2)});
    setTimeout(function(){a.close()},900)}

  house.addEventListener('click',function(){if(!btn.disabled)btn.click()});
  btn.addEventListener('click',function(){
    btn.disabled=true;knock();cover.classList.add('knocking');
    setTimeout(function(){cover.classList.add('opening')},600);
    setTimeout(function(){var r=house.querySelector('.way').getBoundingClientRect(),s=scene.getBoundingClientRect();cover.style.setProperty('--zy',(r.top+r.height*.45-s.top)+'px');cover.classList.add('zoom')},3500);
    setTimeout(function(){cover.classList.add('gone');document.body.classList.remove('lock')},4300);
  });
})();
