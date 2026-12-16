/* 로비케이드 공용 모듈: 언어 자동 감지·번역, 효과음, 상단 도구 막대 */
(function(){
var D={
ko:{lang:'한국어',arcade:'로비케이드',lead:'설치 없이 바로 하는 원터치 미니게임 세 개. 휴대폰은 탭, PC는 마우스나 스페이스바로 플레이해요.',play:'플레이',footer:'로비케이드 · 모든 게임은 무료입니다.',
score:'점수',best:'최고',lives:'목숨',floors:'층',again:'탭해서 다시 하기',newbest:'새 기록!',perfect:'완벽!',combo:'콤보',soundOn:'소리 켜짐',soundOff:'소리 꺼짐',home:'← 게임 목록',
},
en:{lang:'English',arcade:'ROVIKADE',lead:'Three one-touch mini games, no install needed. Tap on your phone, or click or press Space on a computer.',play:'Play',footer:'ROVIKADE · All games are free.',
score:'Score',best:'Best',lives:'Lives',floors:'Layers',again:'Tap to play again',newbest:'New best!',perfect:'Perfect!',combo:'Combo',soundOn:'Sound on',soundOff:'Sound off',home:'← All games',
},
ja:{lang:'日本語',arcade:'ROVIKADE',lead:'インストール不要のワンタッチミニゲーム3本。スマホはタップ、PCはマウスかスペースキーで遊べます。',play:'プレイ',footer:'ROVIKADE · すべて無料です。',
score:'スコア',best:'ベスト',lives:'ライフ',floors:'段',again:'タップでもう一度',newbest:'新記録！',perfect:'パーフェクト！',combo:'コンボ',soundOn:'サウンド オン',soundOff:'サウンド オフ',home:'← ゲーム一覧',
},
zh:{lang:'中文',arcade:'ROVIKADE',lead:'三款免安装的一键小游戏。手机点击即可，电脑用鼠标或空格键游玩。',play:'开始玩',footer:'ROVIKADE · 所有游戏完全免费。',
score:'分数',best:'最高',lives:'生命',floors:'层',again:'点击再玩一次',newbest:'新纪录！',perfect:'完美！',combo:'连击',soundOn:'声音开',soundOff:'声音关',home:'← 游戏列表',
},
es:{lang:'Español',arcade:'ROVIKADE',lead:'Tres minijuegos de un toque, sin instalar nada. Toca en el móvil, o haz clic o pulsa Espacio en el ordenador.',play:'Jugar',footer:'ROVIKADE · Todos los juegos son gratis.',
score:'Puntos',best:'Récord',lives:'Vidas',floors:'Capas',again:'Toca para jugar otra vez',newbest:'¡Nuevo récord!',perfect:'¡Perfecto!',combo:'Combo',soundOn:'Sonido sí',soundOff:'Sonido no',home:'← Todos los juegos',
},
fr:{lang:'Français',arcade:'ROVIKADE',lead:'Trois mini-jeux à une touche, sans installation. Touchez sur mobile, ou cliquez et appuyez sur Espace sur ordinateur.',play:'Jouer',footer:'ROVIKADE · Tous les jeux sont gratuits.',
score:'Score',best:'Record',lives:'Vies',floors:'Étages',again:'Touchez pour rejouer',newbest:'Nouveau record !',perfect:'Parfait !',combo:'Combo',soundOn:'Son activé',soundOff:'Son coupé',home:'← Tous les jeux',
}
};
var X={
ko:{lead:'설치 없이 브라우저에서 바로 하는 무료 3D FPS 게임이에요.',arena:'네온 아레나',arenaDesc:'네온 경기장에서 몰려오는 드론을 쓸어버리는 3D FPS.',arenaStart:'클릭해서 시작',arenaHint:'WASD 이동 · 마우스 조준 · 클릭 사격 · R 재장전 · Shift 달리기 · Space 점프',arenaHintTouch:'왼쪽 드래그 이동 · 오른쪽 드래그 조준 · 버튼으로 사격',arenaPaused:'일시정지 · 클릭해서 계속',arenaOver:'웨이브 {w} · 점수 {n}',wave:'웨이브',hp:'체력',ammo:'탄약',reloading:'재장전 중',waveClear:'웨이브 클리어!',fire:'사격',reload:'재장전',kills:'처치'},
en:{lead:'Free 3D FPS games in your browser, no install.',arena:'Neon Arena',arenaDesc:'A 3D FPS: clear waves of drones in a neon arena.',arenaStart:'Click to start',arenaHint:'WASD move · mouse aim · click shoot · R reload · Shift sprint · Space jump',arenaHintTouch:'Drag left to move · drag right to aim · tap the button to shoot',arenaPaused:'Paused · click to resume',arenaOver:'Wave {w} · Score {n}',wave:'Wave',hp:'Health',ammo:'Ammo',reloading:'Reloading',waveClear:'Wave cleared!',fire:'Fire',reload:'Reload',kills:'Kills'},
ja:{lead:'インストール不要、ブラウザですぐ遊べる無料3D FPS。',arena:'ネオンアリーナ',arenaDesc:'ネオンのアリーナで押し寄せるドローンを倒す3D FPS。',arenaStart:'クリックでスタート',arenaHint:'WASD 移動 · マウス 照準 · クリック 射撃 · R リロード · Shift ダッシュ · Space ジャンプ',arenaHintTouch:'左ドラッグで移動 · 右ドラッグで照準 · ボタンで射撃',arenaPaused:'一時停止 · クリックで再開',arenaOver:'ウェーブ {w} · スコア {n}',wave:'ウェーブ',hp:'体力',ammo:'弾薬',reloading:'リロード中',waveClear:'ウェーブクリア！',fire:'射撃',reload:'リロード',kills:'撃破'},
zh:{lead:'免安装，打开浏览器就能玩的免费3D射击游戏。',arena:'霓虹竞技场',arenaDesc:'在霓虹竞技场里消灭一波波无人机的3D射击游戏。',arenaStart:'点击开始',arenaHint:'WASD 移动 · 鼠标 瞄准 · 点击 射击 · R 换弹 · Shift 冲刺 · 空格 跳跃',arenaHintTouch:'左侧拖动移动 · 右侧拖动瞄准 · 按钮射击',arenaPaused:'已暂停 · 点击继续',arenaOver:'第 {w} 波 · 分数 {n}',wave:'波次',hp:'生命',ammo:'弹药',reloading:'换弹中',waveClear:'本波清除！',fire:'射击',reload:'换弹',kills:'击杀'},
es:{lead:'Juegos FPS en 3D gratis en el navegador, sin instalar nada.',arena:'Arena Neón',arenaDesc:'Un FPS en 3D: acaba con oleadas de drones en una arena de neón.',arenaStart:'Haz clic para empezar',arenaHint:'WASD moverse · ratón apuntar · clic disparar · R recargar · Shift correr · Espacio saltar',arenaHintTouch:'Arrastra a la izquierda para moverte · a la derecha para apuntar · botón para disparar',arenaPaused:'En pausa · haz clic para seguir',arenaOver:'Oleada {w} · Puntos {n}',wave:'Oleada',hp:'Vida',ammo:'Munición',reloading:'Recargando',waveClear:'¡Oleada superada!',fire:'Disparar',reload:'Recargar',kills:'Bajas'},
fr:{lead:'Des FPS en 3D gratuits dans le navigateur, sans installation.',arena:'Arène Néon',arenaDesc:'Un FPS en 3D : éliminez des vagues de drones dans une arène néon.',arenaStart:'Cliquez pour commencer',arenaHint:'ZQSD/WASD bouger · souris viser · clic tirer · R recharger · Maj sprinter · Espace sauter',arenaHintTouch:'Glissez à gauche pour bouger · à droite pour viser · bouton pour tirer',arenaPaused:'Pause · cliquez pour reprendre',arenaOver:'Vague {w} · Score {n}',wave:'Vague',hp:'Vie',ammo:'Munitions',reloading:'Rechargement',waveClear:'Vague terminée !',fire:'Tirer',reload:'Recharger',kills:'Éliminations'}
};
for(var xl in X)for(var xk in X[xl])D[xl][xk]=X[xl][xk];
var Y={
ko:{freeHint:'마우스 고정이 안 되는 브라우저예요. 마우스를 화면 가장자리에 대면 그쪽으로 돌아요 (Q/E도 가능). 크롬·엣지에서 열면 자유롭게 돌릴 수 있어요.',sens:'감도',arena:'강철 기지',arenaDesc:'군사 기지에서 적 병사들과 싸우는 3D FPS. 블랙홀이 나가는 총도 쏠 수 있어요.',arenaHintTouch:'왼쪽 드래그 이동 · 오른쪽 드래그 시점 · 버튼으로 사격·조준',ads:'조준',headshot:'헤드샷',killed:'처치',kMove:'이동',kAim:'시점',kRun:'달리기',kCrouch:'앉기',kJump:'점프'},
en:{freeHint:'This browser blocks mouse lock. Move the mouse to a screen edge to turn that way (or Q/E). Open in Chrome or Edge for free 360° look.',sens:'Sensitivity',arena:'Iron Yard',arenaDesc:'A 3D FPS in a military yard, with a gun that shoots black holes.',arenaHintTouch:'Drag left to move · drag right to look · buttons to shoot and aim',ads:'Aim',headshot:'Headshot',killed:'Kill',kMove:'Move',kAim:'Look',kRun:'Sprint',kCrouch:'Crouch',kJump:'Jump'},
ja:{freeHint:'このブラウザはマウス固定に対応していません。画面の端にマウスを寄せるとその方向に回ります（Q/Eも可）。ChromeかEdgeなら自由に回せます。',sens:'感度',arena:'アイアンヤード',arenaDesc:'軍事基地で敵兵と戦う3D FPS。ブラックホールを撃てる銃もあります。',arenaHintTouch:'左ドラッグで移動 · 右ドラッグで視点 · ボタンで射撃・エイム',ads:'エイム',headshot:'ヘッドショット',killed:'キル',kMove:'移動',kAim:'視点',kRun:'ダッシュ',kCrouch:'しゃがみ',kJump:'ジャンプ'},
zh:{freeHint:'此浏览器不支持鼠标锁定。把鼠标移到屏幕边缘即可朝该方向转动（也可用Q/E）。在Chrome或Edge中可自由360°转动。',sens:'灵敏度',arena:'钢铁基地',arenaDesc:'在军事基地与敌兵交火的3D射击游戏，还有能发射黑洞的枪。',arenaHintTouch:'左侧拖动移动 · 右侧拖动视角 · 按钮射击和瞄准',ads:'瞄准',headshot:'爆头',killed:'击杀',kMove:'移动',kAim:'视角',kRun:'冲刺',kCrouch:'蹲下',kJump:'跳跃'},
es:{freeHint:'Este navegador bloquea el bloqueo del ratón. Lleva el ratón al borde para girar (o Q/E). En Chrome o Edge puedes mirar 360° libremente.',sens:'Sensibilidad',arena:'Patio de Hierro',arenaDesc:'Un FPS en 3D en una base militar, con una pistola que dispara agujeros negros.',arenaHintTouch:'Arrastra a la izquierda para moverte · a la derecha para mirar · botones para disparar y apuntar',ads:'Apuntar',headshot:'Disparo a la cabeza',killed:'Baja',kMove:'Moverse',kAim:'Mirar',kRun:'Correr',kCrouch:'Agacharse',kJump:'Saltar'},
fr:{freeHint:'Ce navigateur bloque le verrouillage de la souris. Placez la souris au bord de l’écran pour tourner (ou Q/E). Dans Chrome ou Edge, la vue 360° est libre.',sens:'Sensibilité',arena:'Cour de Fer',arenaDesc:'Un FPS en 3D dans une base militaire, avec un fusil qui tire des trous noirs.',arenaHintTouch:'Glissez à gauche pour bouger · à droite pour regarder · boutons pour tirer et viser',ads:'Viser',headshot:'Tir à la tête',killed:'Élimination',kMove:'Bouger',kAim:'Regarder',kRun:'Sprint',kCrouch:'S’accroupir',kJump:'Sauter'}
};
for(var yl in Y)for(var yk in Y[yl])D[yl][yk]=Y[yl][yk];
var Z={
ko:{soet:'쇳바람',soetDesc:'버려진 조선소에서 리벳건으로 기계들을 막는 3D FPS. 친구와 네 명까지 온라인으로 할 수 있어요.',aim:'에임 연습장',aimDesc:'FPS 게임을 위한 에임 연습. 플릭, 멀티 타깃, 트래킹을 연습해요.',isNew:'새 게임'},
en:{soet:'Steel Wind',soetDesc:'Hold a dead shipyard against its machines with a rivet gun. Online for up to four. The game text is in Korean.',aim:'Aim Range',aimDesc:'Aim training for FPS games: flicks, multi-target and tracking.',isNew:'New'},
ja:{soet:'鉄の風',soetDesc:'廃造船所でリベットガンを手に機械の群れを食い止める3D FPS。最大4人でオンライン対応。ゲーム内の文字は韓国語です。',aim:'エイム練習場',aimDesc:'FPSのためのエイム練習。フリック、マルチターゲット、トラッキング。',isNew:'新作'},
zh:{soet:'铁风',soetDesc:'在废弃造船厂用铆钉枪抵挡机器的3D射击游戏，最多四人联机。游戏文字为韩语。',aim:'瞄准练习场',aimDesc:'FPS瞄准练习：甩枪、多目标、跟枪。',isNew:'新游戏'},
es:{soet:'Viento de Acero',soetDesc:'Defiende un astillero abandonado de sus máquinas con una remachadora. Hasta cuatro jugadores en línea. El texto del juego está en coreano.',aim:'Campo de Puntería',aimDesc:'Entrena tu puntería para FPS: flicks, varios blancos y seguimiento.',isNew:'Nuevo'},
fr:{soet:'Vent d’Acier',soetDesc:'Défendez un chantier naval abandonné contre ses machines avec une riveteuse. Jusqu’à quatre joueurs en ligne. Le texte du jeu est en coréen.',aim:'Stand de Visée',aimDesc:'Entraînement à la visée pour FPS : flicks, cibles multiples et suivi.',isNew:'Nouveau'}
};
for(var zl in Z)for(var zk in Z[zl])D[zl][zk]=Z[zl][zk];
var S={"ko": "로비케이드 ROVIKADE | 무료 웹게임 · 3D FPS", "en": "ROVIKADE | Free Browser Games & 3D FPS", "ja": "ROVIKADE | 無料ブラウザゲーム・3D FPS", "zh": "ROVIKADE | 免费网页游戏 · 3D射击", "es": "ROVIKADE | Juegos gratis en el navegador y FPS 3D", "fr": "ROVIKADE | Jeux gratuits dans le navigateur et FPS 3D"};for(var sl in S)D[sl].siteTitle=S[sl];
var ORDER=['ko','en','ja','zh','es','fr'];
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function detect(){var q=null;try{q=new URLSearchParams(location.search).get('lang')}catch(e){}if(q&&D[q])return q;
 var s=store('arcade-lang');if(s&&D[s])return s;var L=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'en'];
 for(var i=0;i<L.length;i++){var p=String(L[i]).toLowerCase().split('-')[0];if(D[p])return p}return 'en'}
var lang=detect(),subs=[];
function t(k,v){var s=(D[lang]&&D[lang][k])||D.en[k]||k;if(v)for(var x in v)s=s.split('{'+x+'}').join(v[x]);return s}
function apply(){document.documentElement.lang=lang;
 var n=document.querySelectorAll('[data-t]');for(var i=0;i<n.length;i++)n[i].textContent=t(n[i].getAttribute('data-t'));
 var tk=document.documentElement.getAttribute('data-title');if(tk)document.title=tk==='siteTitle'?t(tk):t(tk)+' | '+t('arcade');
 var sel=document.getElementById('lang');if(sel)sel.value=lang;paintSnd();
 for(var j=0;j<subs.length;j++)subs[j](lang)}
function setLang(l){if(!D[l])return;lang=l;store('arcade-lang',l);apply()}
/* 효과음: Web Audio로 합성, 첫 터치 뒤에 켜짐 */
var ac=null,muted=store('arcade-mute')==='1';
function au(){if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{ac=new C()}catch(e){return null}}if(ac.state==='suspended')ac.resume();return ac}
function tone(f,d,type,v,f2,delay){if(muted)return;var a=au();if(!a)return;var t0=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();
 o.type=type||'sine';o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+d);
 g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(v||.15,t0+.012);g.gain.exponentialRampToValueAtTime(.0001,t0+d);
 o.connect(g);g.connect(a.destination);o.start(t0);o.stop(t0+d+.03)}
function noise(d,v,cut){if(muted)return;var a=au();if(!a)return;var len=Math.floor(a.sampleRate*d),b=a.createBuffer(1,len,a.sampleRate),c=b.getChannelData(0);
 for(var i=0;i<len;i++)c[i]=(Math.random()*2-1)*(1-i/len);var s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();
 s.buffer=b;f.type='lowpass';f.frequency.value=cut||900;g.gain.value=v||.25;s.connect(f);f.connect(g);g.connect(a.destination);s.start()}
var SCALE=[523,587,659,784,880,1047,1175,1319,1568,1760];
var sfx={
 tap:function(){tone(420,.07,'triangle',.08,620)},
 coin:function(n){var f=SCALE[Math.min(SCALE.length-1,n||0)];tone(f,.12,'square',.06);tone(f*1.5,.16,'sine',.08,null,.05)},
 thud:function(h){tone(140+(h||0)*6,.12,'sine',.22,70);noise(.06,.12,500)},
 perfect:function(n){var f=SCALE[Math.min(SCALE.length-1,n||0)];tone(f,.1,'sine',.12);tone(f*1.25,.1,'sine',.1,null,.07);tone(f*1.5,.2,'sine',.1,null,.14)},
 hurt:function(){tone(300,.25,'sawtooth',.1,90);noise(.15,.15,1200)},
 crash:function(){noise(.5,.35,800);tone(200,.5,'sawtooth',.1,40)},
 warn:function(){tone(880,.06,'square',.04)},
 shot:function(){noise(.09,.22,2400);tone(180,.08,'square',.06,60)},
 empty:function(){tone(1200,.03,'square',.04)},
 reload:function(){tone(500,.05,'square',.05);tone(700,.05,'square',.05,null,.35)},
 kill:function(){tone(660,.08,'square',.07);tone(990,.14,'triangle',.08,null,.06)},
 hit:function(){tone(1500,.04,'square',.04)},
 eshot:function(d){var v=Math.max(.04,.16-(d||10)*.003);noise(.08,v,1400)},
 start:function(){tone(523,.08,'triangle',.1);tone(784,.12,'triangle',.1,null,.08)}
};
var SPK='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>';
function paintSnd(){var b=document.getElementById('snd');if(b){b.innerHTML=SPK+(muted?'<path d="M16 9l6 6M22 9l-6 6"/>':'<path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>')+'</svg>';b.setAttribute('aria-label',t(muted?'soundOff':'soundOn'));b.title=t(muted?'soundOff':'soundOn')}}
function tools(){var host=document.getElementById('tools');if(!host)return;
 var st=document.createElement('style');st.textContent='.tools{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.tools select,.tools button{font:inherit;font-size:15px;min-height:40px;border-radius:999px;border:1.5px solid currentColor;background:transparent;color:inherit;padding:0 12px;cursor:pointer}.tools button{min-width:44px;padding:0}.tools select option{color:#222;background:#fff}';
 document.head.appendChild(st);host.className='tools';
 var sel=document.createElement('select');sel.id='lang';sel.setAttribute('aria-label','Language');
 for(var i=0;i<ORDER.length;i++){var o=document.createElement('option');o.value=ORDER[i];o.textContent=D[ORDER[i]].lang;sel.appendChild(o)}
 sel.addEventListener('change',function(){setLang(sel.value)});host.appendChild(sel);
 if(host.hasAttribute('data-sound')){var b=document.createElement('button');b.id='snd';b.type='button';
  b.addEventListener('click',function(){muted=!muted;store('arcade-mute',muted?'1':'0');paintSnd();if(!muted)sfx.tap()});host.appendChild(b)}}
window.A={t:t,sfx:sfx,lang:function(){return lang},onLang:function(f){subs.push(f)},unlock:au,tone:tone,noise:noise};
function boot(){tools();apply()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
