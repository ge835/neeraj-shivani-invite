/* Himachali art, drawn in code (no third-party images) */
(function(){
  var uri=function(s){return 'url("data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)+'")'};
  var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
  function grad(id,a,b){return '<linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>'}
  function poly(p,f){return '<path fill="'+f+'" d="M'+p+'Z"/>'}

  /* Kullu shawl border band: repeats sideways */
  var kullu='<svg xmlns="http://www.w3.org/2000/svg" width="48" height="30" viewBox="0 0 48 30">'+
    '<rect width="48" height="30" fill="#8e1220"/><rect y="2" width="48" height="2" fill="#f4c430"/><rect y="26" width="48" height="2" fill="#f4c430"/>'+
    '<path d="M0 6h6v3h6v3h6v-3h6V6h6v3h6v3h6v-3h6V6" fill="none" stroke="#f7efe0" stroke-width="1.6"/>'+
    '<path d="M12 11l7 6-7 6-7-6z" fill="#1d6b45"/><path d="M12 14l3.5 3-3.5 3-3.5-3z" fill="#f4c430"/>'+
    '<path d="M36 11l7 6-7 6-7-6z" fill="#111"/><path d="M36 14l3.5 3-3.5 3-3.5-3z" fill="#e8552d"/>'+
    '<path d="M21 23l3-5 3 5zM-3 23l3-5 3 5zM45 23l3-5 3 5z" fill="#f4c430"/></svg>';

  /* deodar with drooping, two-tone branches */
  function deodar(x,y,h,dark,lite){var s='<rect x="'+(x-h*.025)+'" y="'+(y-h*.12)+'" width="'+h*.05+'" height="'+h*.12+'" fill="#3a2a1c"/>';
    for(var i=0;i<7;i++){var t=y-h+i*h*.11,w=h*(.07+i*.033),b=t+h*.22;
      s+='<path fill="'+dark+'" d="M'+x+' '+t+'Q'+(x+w*.5)+' '+(b-h*.08)+' '+(x+w)+' '+b+'Q'+(x+w*.45)+' '+(b-h*.05)+' '+x+' '+(b-h*.03)+'Q'+(x-w*.45)+' '+(b-h*.05)+' '+(x-w)+' '+b+'Q'+(x-w*.5)+' '+(b-h*.08)+' '+x+' '+t+'Z"/>'+
         '<path fill="'+lite+'" d="M'+x+' '+t+'Q'+(x-w*.5)+' '+(b-h*.08)+' '+(x-w)+' '+b+'Q'+(x-w*.45)+' '+(b-h*.07)+' '+x+' '+(b-h*.09)+'Z"/>'}
    return s}

  /* snow peak: shadow face, lit face, snow that follows the ridges */
  function peak(x,y,w,base){var L=x-w,R=x+w*1.05,h=base-y;
    return poly(L+' '+base+'L'+(x-w*.45)+' '+(y+h*.42)+'L'+(x-w*.28)+' '+(y+h*.36)+'L'+x+' '+y+'L'+(x+w*.3)+' '+(y+h*.33)+'L'+(x+w*.48)+' '+(y+h*.4)+'L'+R+' '+base,'url(#rk)')+
      poly(x+' '+y+'L'+(x+w*.3)+' '+(y+h*.33)+'L'+(x+w*.48)+' '+(y+h*.4)+'L'+R+' '+base+'L'+(x+w*.2)+' '+base+'L'+(x+w*.08)+' '+(y+h*.45),'#5f7799')+
      poly(x+' '+y+'L'+(x-w*.28)+' '+(y+h*.36)+'L'+(x-w*.15)+' '+(y+h*.31)+'L'+(x-w*.13)+' '+(y+h*.47)+'L'+(x-w*.02)+' '+(y+h*.33)+'L'+(x+w*.05)+' '+(y+h*.42),'#fff')+
      poly(x+' '+y+'L'+(x+w*.05)+' '+(y+h*.42)+'L'+(x+w*.12)+' '+(y+h*.29)+'L'+(x+w*.25)+' '+(y+h*.46)+'L'+(x+w*.24)+' '+(y+h*.3)+'L'+(x+w*.33)+' '+(y+h*.34),'#cfdcee')}

  /* slate roof drawn tile row by tile row */
  function slate(cx,top,topHalf,botHalf,h,id){var s='<clipPath id="'+id+'"><path d="M'+(cx-topHalf)+' '+top+'H'+(cx+topHalf)+'L'+(cx+botHalf)+' '+(top+h)+'H'+(cx-botHalf)+'Z"/></clipPath><g clip-path="url(#'+id+')"><rect x="'+(cx-botHalf)+'" y="'+top+'" width="'+botHalf*2+'" height="'+h+'" fill="#3d4956"/>',rows=Math.max(3,Math.round(h/6)),rh=h/rows,tw=Math.max(7,botHalf/13),c=['#55636f','#62707d','#4a5763','#6d7a86','#515e6b'];
    for(var r=0;r<rows;r++)for(var x=cx-botHalf-(r%2)*tw/2;x<cx+botHalf;x+=tw){var yy=top+r*rh;s+='<path d="M'+x+' '+yy+'h'+(tw-.8)+'v'+(rh*.7)+'q'+(-(tw-.8)/2)+' '+(rh*.6)+' '+(-(tw-.8))+' 0z" fill="'+c[Math.floor(rnd()*5)]+'"/>'}
    return s+'</g><path d="M'+(cx-topHalf)+' '+top+'H'+(cx+topHalf)+'" stroke="#2c353f" stroke-width="3"/>'}

  /* hanging carved wooden fringe under the eaves */
  function jhalar(x1,x2,y,len){var s='<rect x="'+x1+'" y="'+y+'" width="'+(x2-x1)+'" height="3.5" fill="#e2ac3b"/>';
    for(var x=x1;x<x2-3;x+=7)s+='<path d="M'+x+' '+(y+3.5)+'h6v'+len*.55+'l-3 '+len*.45+'l-3 -'+len*.45+'z" fill="#7a451f" stroke="#3b1f0c" stroke-width=".6"/>';return s}
  function win(x,y,w,h){return '<path d="M'+x+' '+(y+h)+'V'+(y+w/2)+'a'+w/2+' '+w/2+' 0 0 1 '+w+' 0V'+(y+h)+'Z" fill="url(#gl)" stroke="#3b1f0c" stroke-width="1.8"/><path d="M'+(x+w/2)+' '+y+'v'+h+'M'+x+' '+(y+h*.62)+'h'+w+'" stroke="#3b1f0c" stroke-width="1"/>'}

  /* two storey kath-kuni house: stone and timber base, wooden balcony, slate roofs */
  function house(cx,base){var s='<ellipse cx="'+cx+'" cy="'+(base+1)+'" rx="62" ry="6" fill="#000" opacity=".25"/>',y=base-28;
    for(var r=0;r<4;r++){var yy=y+r*7;s+='<rect x="'+(cx-36)+'" y="'+yy+'" width="72" height="5" fill="#c4b59d"/>';for(var x=cx-36+(r%2)*6;x<cx+34;x+=12)s+='<path d="M'+x+' '+yy+'v5" stroke="#8b7d69" stroke-width="1"/>';s+='<rect x="'+(cx-38)+'" y="'+(yy+5)+'" width="76" height="2" fill="#6b3f1d"/>'}
    s+=win(cx-27,base-22,11,14)+win(cx+16,base-22,11,14)+'<path d="M'+(cx-9)+' '+base+'v-17a9 9 0 0 1 18 0v17z" fill="#4a2710" stroke="#e2ac3b" stroke-width="1.4"/><path d="M'+cx+' '+(base-25)+'v25" stroke="#2a1508"/>';
    s+='<rect x="'+(cx-48)+'" y="'+(base-58)+'" width="96" height="30" fill="url(#wd)"/>';
    for(var k=0;k<5;k++)s+=win(cx-41+k*18,base-55,11,19);
    s+='<rect x="'+(cx-52)+'" y="'+(base-40)+'" width="104" height="3" fill="#e2ac3b"/>';
    for(var b=cx-50;b<=cx+49;b+=5)s+='<path d="M'+b+' '+(base-37)+'v9" stroke="#8a5328" stroke-width="2"/>';
    s+='<rect x="'+(cx-53)+'" y="'+(base-29)+'" width="106" height="4" fill="#5d3416"/>';
    s+=slate(cx,base-78,40,66,20,'r1')+jhalar(cx-62,cx+62,base-58,6);
    s+='<rect x="'+(cx-20)+'" y="'+(base-92)+'" width="40" height="15" fill="url(#wd)"/>'+win(cx-12,base-91,8,11)+win(cx+4,base-91,8,11);
    s+=slate(cx,base-108,4,32,17,'r2')+jhalar(cx-28,cx+28,base-91,4)+'<path d="M'+cx+' '+(base-108)+'v-9" stroke="#e2ac3b" stroke-width="2"/><circle cx="'+cx+'" cy="'+(base-119)+'" r="3" fill="#f4c430"/>';
    return s}

  function hills(){seed=11;
    var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" preserveAspectRatio="none"><defs>'+grad('rk','#a9bedb','#7d97b8')+grad('h1','#86a69a','#557a6c')+grad('h2','#5d8a5e','#2f5a40')+grad('h3','#3f6e43','#1e4530')+grad('wd','#a96a33','#6b3a18')+grad('gl','#fff3b0','#f2a12b')+
      '<radialGradient id="sun"><stop stop-color="#ffd66e"/><stop offset="1" stop-color="#ffd66e" stop-opacity="0"/></radialGradient></defs>'+
      '<circle cx="345" cy="62" r="70" fill="url(#sun)"/><circle cx="345" cy="62" r="19" fill="#ffd873"/>'+
      peak(52,74,85,190)+peak(410,60,110,190)+peak(175,28,128,190)+peak(292,88,80,190)+
      '<path d="M-10 150q70-16 150 0t170-4 180 6v20q-90-10-180 0t-160-4-160 6z" fill="#fff" opacity=".55"/>'+
      '<path fill="url(#h1)" d="M0 162Q60 118 130 150T260 148Q330 112 400 138T480 140V260H0Z"/>';
    for(var i=0;i<46;i++){var x=rnd()*480;s+=deodar(x,160+rnd()*14,13+rnd()*9,'#44695a','#5c8270')}
    s+='<path d="M0 180q80-16 170 4t160-8 150 4v16q-80-8-150 0t-170 0-160-4z" fill="#fff" opacity=".22"/>'+
      '<path fill="url(#h2)" d="M0 196Q90 160 175 192Q240 172 320 190Q400 158 480 184V260H0Z"/>'+
      '<g fill="none" stroke="#a9c26b" stroke-width="2" opacity=".55"><path d="M86 214q50-14 92-2M70 226q62-16 116-1M300 212q45-14 96 0M292 226q62-17 124 0"/></g>';
    [[22,214,52],[46,206,38],[100,198,34],[130,204,26],[356,200,30],[386,206,44],[440,208,54],[466,198,40]].forEach(function(t){s+=deodar(t[0],t[1],t[2],'#20492f','#3c6a47')});
    s+='<path fill="url(#h3)" d="M0 228Q110 206 240 232T480 220V260H0Z"/>'+
      '<path d="M236 236q14 8-4 14t-2 12h24q-6-8 10-13t-12-13z" fill="#d9c39a"/>'+
      house(240,238);
    [[14,256,92],[52,260,70],[86,252,46],[398,252,50],[432,262,76],[466,258,98]].forEach(function(t){s+=deodar(t[0],t[1],t[2],'#123522','#2b5a3a')});
    for(var f=0;f<46;f++){var fx=rnd()*480;if(fx>190&&fx<290)continue;s+='<circle cx="'+fx+'" cy="'+(244+rnd()*14)+'" r="'+(1+rnd()*1.6)+'" fill="'+['#d7263d','#f4c430','#fff1c9'][f%3]+'"/>'}
    return s+'</svg>'}

  /* carved two tier roof for the photo frame */
  function roof(){seed=5;return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 100" preserveAspectRatio="none">'+
    slate(160,19,6,78,23,'t1')+'<rect x="103" y="42" width="114" height="10" fill="#6b3a18"/>'+jhalar(84,236,39,7)+
    slate(160,50,92,158,35,'t2')+'<path d="M68 50L2 85M252 50L318 85" stroke="#e2ac3b" stroke-width="3"/><rect x="2" y="84" width="316" height="4" fill="#4a2710"/>'+jhalar(6,314,87,11)+
    '<path d="M160 19V8" stroke="#e2ac3b" stroke-width="3"/><circle cx="160" cy="8" r="4.5" fill="#f4c430"/><circle cx="160" cy="2.5" r="2.2" fill="#f4c430"/></svg>'}

  var r=document.documentElement.style;
  r.setProperty('--kullu',uri(kullu));r.setProperty('--hills',uri(hills()));r.setProperty('--roof',uri(roof()));
})();
