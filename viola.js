var V_NOTES=[
  {n:'Do',f:261.63},{n:'Do#',f:277.18,b:1},{n:'Re',f:293.66},{n:'Re#',f:311.13,b:1},{n:'Mi',f:329.63},
  {n:'Fa',f:349.23},{n:'Fa#',f:369.99,b:1},{n:'Sol',f:392.00},{n:'Sol#',f:415.30,b:1},{n:'La',f:440.00},{n:'La#',f:466.16,b:1},{n:'Si',f:493.88},
  {n:'Do²',f:523.25},{n:'Do#',f:554.37,b:1},{n:'Re²',f:587.33},{n:'Re#',f:622.25,b:1},{n:'Mi²',f:659.25},
  {n:'Fa²',f:698.46},{n:'Fa#',f:739.99,b:1},{n:'Sol²',f:783.99},{n:'Sol#',f:830.61,b:1},{n:'La²',f:880.00},{n:'La#',f:932.33,b:1},{n:'Si²',f:987.77},{n:'Do³',f:1046.50}
];
function playV(freq,i){
  try{
    if(!window.VCTX)window.VCTX=new(window.AudioContext||window.webkitAudioContext)();
    if(VCTX.state==='suspended')VCTX.resume();
    var t=VCTX.currentTime,o1=VCTX.createOscillator(),o2=VCTX.createOscillator(),fl=VCTX.createBiquadFilter(),g=VCTX.createGain();
    o1.type='sawtooth';o2.type='triangle';o1.frequency.setValueAtTime(freq,t);o2.frequency.setValueAtTime(freq*1.003,t);
    fl.type='lowpass';fl.frequency.setValueAtTime(1180,t);
    g.gain.setValueAtTime(0.001,t);g.gain.linearRampToValueAtTime(0.15,t+0.12);g.gain.exponentialRampToValueAtTime(0.0008,t+1.3);
    o1.connect(fl);o2.connect(fl);fl.connect(g);g.connect(VCTX.destination);
    o1.start(t);o2.start(t);o1.stop(t+1.35);o2.stop(t+1.35);
    var k=document.getElementById('vk'+i);if(k){k.style.filter='brightness(1.35)';setTimeout(function(){k.style.filter='';},320);}
  }catch(e){}
}
function playMedici2(){
  [[7,0],[7,400],[9,800],[7,1200],[12,1620],[11,2150],[7,2800],[7,3200],[9,3600],[7,4000],[14,4420],[12,4950],[16,5500],[19,5950],[24,6450]].forEach(function(s){setTimeout(function(){playV(V_NOTES[s[0]].f,s[0]);},s[1]);});
}
function renderViolaTab(card){
  card.appendChild(el('div','sub','Codex Atlanticus, fol. 213r, 586r & Madrid II, fol. 76r • 1488–1489'));
  card.appendChild(el('h2','','Viola Organista di Leonardo (25 клавиш)','color:#f7d78b;margin:4px 0 8px;font-weight:normal;text-align:center'));
  card.appendChild(el('div','museum','🏛 Оригинальные чертежи: Библиотека Амброзиана (Милан) и Национальная библиотека Испании (Мадрид)'));
  var bi=el('div','bilingual');
  bi.appendChild(el('div','col-it'+(MIRROR?' mirror':''),'La musica è la figurazione delle cose invisibili. Nel mio strumento (48–61 tasti nelle versioni grandi) una ruota sfrega le corde come un arco infinito, unendo la dolcezza della viola alla maestà dell’organo.'));
  bi.appendChild(trBox('«Музыка — это воплощение невидимого. В моём инструменте (в больших концертных эскизах 1488–1489 гг. — от 48 до 61 клавиши, 4 полные октавы) вращающееся колесо с конским волосом касается жильных струн как бесконечный смычок, соединяя певучесть виолы с мощью органа».','col-ru'));
  card.appendChild(bi);
  var pRow=el('div','','','text-align:center;margin:14px 0 8px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap');
  var demo=el('button','btn','✨ Мелодия Медичи (2 октавы)');demo.onclick=playMedici2;
  var vSpk=el('button','pill','🔊 Голос Леонардо (IT)');vSpk.onclick=function(){speakIt('La musica è la figurazione delle cose invisibili.');};
  pRow.appendChild(demo);pRow.appendChild(vSpk);card.appendChild(pRow);
  var sc=el('div','','','overflow-x:auto;padding:8px 0 12px');
  var kbd=el('div','','','position:relative;display:flex;width:680px;height:156px;margin:0 auto;user-select:none');
  var wIdx=0;
  V_NOTES.forEach(function(nt,i){
    if(!nt.b){
      var k=el('div','',nt.n,'flex:1;height:152px;background:linear-gradient(180deg,#f6ecd6,#dfc99a);border:1.5px solid #8a621c;border-radius:0 0 10px 10px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding-bottom:8px;color:#2c1e12;font-weight:bold;font-size:11px;cursor:pointer;box-shadow:0 5px 10px rgba(0,0,0,.45)');
      k.id='vk'+i;k.onpointerdown=function(){playV(nt.f,i);};kbd.appendChild(k);wIdx++;
    }
  });
  var bPos=[0,1,3,4,5,7,8,10,11,12];var bCount=0;
  V_NOTES.forEach(function(nt,i){
    if(nt.b){
      var leftPct=((bPos[bCount]+0.68)*(100/15));bCount++;
      var bk=el('div','',nt.n,'position:absolute;top:0;left:'+leftPct+'%;width:4.4%;height:94px;background:linear-gradient(180deg,#2b1d12,#0e0804);border:1.5px solid #c59b48;border-radius:0 0 7px 7px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding-bottom:6px;color:#f7d78b;font-size:9px;cursor:pointer;z-index:2;box-shadow:0 4px 8px rgba(0,0,0,.7)');
      bk.id='vk'+i;bk.onpointerdown=function(e){e.stopPropagation();playV(nt.f,i);};kbd.appendChild(bk);
    }
  });
  sc.appendChild(kbd);card.appendChild(sc);
  card.appendChild(el('div','','↔ Проведи пальцем влево/вправо по клавиатуре, чтобы сыграть на всех 25 клавишах (2 полные октавы)','text-align:center;font-size:12px;color:#c9b286'));
}
