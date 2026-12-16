/* 로비케이드 공용 모듈: 언어 자동 감지·번역, 효과음, 상단 도구 막대 */
(function(){
var D={
ko:{lang:'한국어',arcade:'로비케이드',lead:'설치 없이 바로 하는 원터치 미니게임 세 개. 휴대폰은 탭, PC는 마우스나 스페이스바로 플레이해요.',play:'플레이',footer:'로비케이드 · 모든 게임은 무료입니다.',
score:'점수',best:'최고',lives:'목숨',floors:'층',again:'탭해서 다시 하기',newbest:'새 기록!',perfect:'완벽!',combo:'콤보',soundOn:'소리 켜짐',soundOff:'소리 꺼짐',home:'← 게임 목록',
orbit:'궤도 수확',orbitDesc:'탭으로 궤도를 바꿔 별을 모으고 운석을 피하세요.',orbitStart:'탭하거나 스페이스를 눌러 시작',orbitHint:'누를 때마다 궤도를 바꿔요 · 별은 먹고 운석은 피하기',orbitOver:'점수 {n}',
cake:'케이크 타워',cakeDesc:'미끄러지는 케이크 층을 딱 맞춰 높이 쌓아요.',cakeStart:'탭하거나 스페이스로 시작',cakeHint:'움직이는 층을 아래 층에 딱 맞춰 내려놓아요',cakeOver:'{n}층 완성!',
firefly:'반딧불 정원',fireflyDesc:'반딧불이로 꺼져 가는 등불을 밝히고 박쥐를 피해요.',fireflyStart:'탭하거나 스페이스로 시작',fireflyHint:'손가락·마우스·방향키로 반딧불을 움직여 꺼져 가는 등불을 밝혀요',fireflyOver:'정원이 어두워졌어요 · {n}점'},
en:{lang:'English',arcade:'ROVIKADE',lead:'Three one-touch mini games, no install needed. Tap on your phone, or click or press Space on a computer.',play:'Play',footer:'ROVIKADE · All games are free.',
score:'Score',best:'Best',lives:'Lives',floors:'Layers',again:'Tap to play again',newbest:'New best!',perfect:'Perfect!',combo:'Combo',soundOn:'Sound on',soundOff:'Sound off',home:'← All games',
orbit:'Orbit Harvest',orbitDesc:'Tap to switch orbits, collect stars and dodge meteors.',orbitStart:'Tap or press Space to start',orbitHint:'Every tap switches orbit · grab stars, avoid rocks',orbitOver:'Score {n}',
cake:'Cake Tower',cakeDesc:'Stack the sliding cake layers as precisely as you can.',cakeStart:'Tap or press Space to start',cakeHint:'Drop each moving layer right on top of the last one',cakeOver:'{n} layers baked!',
firefly:'Firefly Garden',fireflyDesc:'Guide a firefly to relight fading lanterns and dodge the bats.',fireflyStart:'Tap or press Space to start',fireflyHint:'Move the firefly with your finger, mouse or arrow keys to relight the lanterns',fireflyOver:'The garden went dark · {n} pts'},
ja:{lang:'日本語',arcade:'ROVIKADE',lead:'インストール不要のワンタッチミニゲーム3本。スマホはタップ、PCはマウスかスペースキーで遊べます。',play:'プレイ',footer:'ROVIKADE · すべて無料です。',
score:'スコア',best:'ベスト',lives:'ライフ',floors:'段',again:'タップでもう一度',newbest:'新記録！',perfect:'パーフェクト！',combo:'コンボ',soundOn:'サウンド オン',soundOff:'サウンド オフ',home:'← ゲーム一覧',
orbit:'軌道ハーベスト',orbitDesc:'タップで軌道を切り替えて星を集め、隕石をよけよう。',orbitStart:'タップかスペースでスタート',orbitHint:'タップするたびに軌道チェンジ · 星を取って隕石をよけよう',orbitOver:'スコア {n}',
cake:'ケーキタワー',cakeDesc:'すべるケーキの層をぴったり重ねて高く積もう。',cakeStart:'タップかスペースでスタート',cakeHint:'動く層を下の層にぴったり重ねよう',cakeOver:'{n}段完成！',
firefly:'ホタルの庭',fireflyDesc:'ホタルを動かして消えかけの灯りをともし、コウモリをよけよう。',fireflyStart:'タップかスペースでスタート',fireflyHint:'指・マウス・矢印キーでホタルを動かして灯りをともそう',fireflyOver:'庭が暗くなった · {n}点'},
zh:{lang:'中文',arcade:'ROVIKADE',lead:'三款免安装的一键小游戏。手机点击即可，电脑用鼠标或空格键游玩。',play:'开始玩',footer:'ROVIKADE · 所有游戏完全免费。',
score:'分数',best:'最高',lives:'生命',floors:'层',again:'点击再玩一次',newbest:'新纪录！',perfect:'完美！',combo:'连击',soundOn:'声音开',soundOff:'声音关',home:'← 游戏列表',
orbit:'轨道收获',orbitDesc:'点击切换轨道，收集星星，躲避陨石。',orbitStart:'点击或按空格开始',orbitHint:'每次点击切换轨道 · 吃星星，躲陨石',orbitOver:'分数 {n}',
cake:'蛋糕塔',cakeDesc:'把滑动的蛋糕层精准地越叠越高。',cakeStart:'点击或按空格开始',cakeHint:'把移动的蛋糕层对准下面一层放下',cakeOver:'完成 {n} 层！',
firefly:'萤火虫花园',fireflyDesc:'操控萤火虫点亮快要熄灭的灯笼，躲开蝙蝠。',fireflyStart:'点击或按空格开始',fireflyHint:'用手指、鼠标或方向键移动萤火虫，点亮灯笼',fireflyOver:'花园变暗了 · {n} 分'},
es:{lang:'Español',arcade:'ROVIKADE',lead:'Tres minijuegos de un toque, sin instalar nada. Toca en el móvil, o haz clic o pulsa Espacio en el ordenador.',play:'Jugar',footer:'ROVIKADE · Todos los juegos son gratis.',
score:'Puntos',best:'Récord',lives:'Vidas',floors:'Capas',again:'Toca para jugar otra vez',newbest:'¡Nuevo récord!',perfect:'¡Perfecto!',combo:'Combo',soundOn:'Sonido sí',soundOff:'Sonido no',home:'← Todos los juegos',
orbit:'Cosecha Orbital',orbitDesc:'Toca para cambiar de órbita, recoge estrellas y esquiva meteoritos.',orbitStart:'Toca o pulsa Espacio para empezar',orbitHint:'Cada toque cambia de órbita · coge estrellas, esquiva rocas',orbitOver:'Puntos {n}',
cake:'Torre de Pastel',cakeDesc:'Apila las capas de pastel que se deslizan con la mayor precisión.',cakeStart:'Toca o pulsa Espacio para empezar',cakeHint:'Suelta cada capa justo encima de la anterior',cakeOver:'¡{n} capas horneadas!',
firefly:'Jardín de Luciérnagas',fireflyDesc:'Guía a una luciérnaga para reavivar los farolillos y esquiva los murciélagos.',fireflyStart:'Toca o pulsa Espacio para empezar',fireflyHint:'Mueve la luciérnaga con el dedo, el ratón o las flechas para encender los farolillos',fireflyOver:'El jardín se apagó · {n} pts'},
fr:{lang:'Français',arcade:'ROVIKADE',lead:'Trois mini-jeux à une touche, sans installation. Touchez sur mobile, ou cliquez et appuyez sur Espace sur ordinateur.',play:'Jouer',footer:'ROVIKADE · Tous les jeux sont gratuits.',
score:'Score',best:'Record',lives:'Vies',floors:'Étages',again:'Touchez pour rejouer',newbest:'Nouveau record !',perfect:'Parfait !',combo:'Combo',soundOn:'Son activé',soundOff:'Son coupé',home:'← Tous les jeux',
orbit:'Récolte Orbitale',orbitDesc:'Touchez pour changer d’orbite, attrapez les étoiles et évitez les météores.',orbitStart:'Touchez ou appuyez sur Espace pour commencer',orbitHint:'Chaque touche change d’orbite · étoiles oui, rochers non',orbitOver:'Score {n}',
cake:'Tour de Gâteau',cakeDesc:'Empilez les étages de gâteau qui glissent, au millimètre près.',cakeStart:'Touchez ou appuyez sur Espace pour commencer',cakeHint:'Posez chaque étage pile sur le précédent',cakeOver:'{n} étages cuits !',
firefly:'Jardin des Lucioles',fireflyDesc:'Guidez une luciole pour rallumer les lanternes et évitez les chauves-souris.',fireflyStart:'Touchez ou appuyez sur Espace pour commencer',fireflyHint:'Déplacez la luciole au doigt, à la souris ou avec les flèches pour rallumer les lanternes',fireflyOver:'Le jardin s’est éteint · {n} pts'}
};
var X={
ko:{lead:'설치 없이 바로 하는 무료 미니게임 모음. 원터치 게임부터 3D FPS까지, 휴대폰과 PC에서 플레이해요.',arena:'네온 아레나',arenaDesc:'네온 경기장에서 몰려오는 드론을 쓸어버리는 3D FPS.',arenaStart:'클릭해서 시작',arenaHint:'WASD 이동 · 마우스 조준 · 클릭 사격 · R 재장전 · Shift 달리기 · Space 점프',arenaHintTouch:'왼쪽 드래그 이동 · 오른쪽 드래그 조준 · 버튼으로 사격',arenaPaused:'일시정지 · 클릭해서 계속',arenaOver:'웨이브 {w} · 점수 {n}',wave:'웨이브',hp:'체력',ammo:'탄약',reloading:'재장전 중',waveClear:'웨이브 클리어!',fire:'사격',reload:'재장전',kills:'처치'},
en:{lead:'Free browser mini games, no install. From one-touch games to a 3D FPS, on phone or PC.',arena:'Neon Arena',arenaDesc:'A 3D FPS: clear waves of drones in a neon arena.',arenaStart:'Click to start',arenaHint:'WASD move · mouse aim · click shoot · R reload · Shift sprint · Space jump',arenaHintTouch:'Drag left to move · drag right to aim · tap the button to shoot',arenaPaused:'Paused · click to resume',arenaOver:'Wave {w} · Score {n}',wave:'Wave',hp:'Health',ammo:'Ammo',reloading:'Reloading',waveClear:'Wave cleared!',fire:'Fire',reload:'Reload',kills:'Kills'},
ja:{lead:'インストール不要の無料ミニゲーム集。ワンタッチゲームから3D FPSまで、スマホでもPCでも遊べます。',arena:'ネオンアリーナ',arenaDesc:'ネオンのアリーナで押し寄せるドローンを倒す3D FPS。',arenaStart:'クリックでスタート',arenaHint:'WASD 移動 · マウス 照準 · クリック 射撃 · R リロード · Shift ダッシュ · Space ジャンプ',arenaHintTouch:'左ドラッグで移動 · 右ドラッグで照準 · ボタンで射撃',arenaPaused:'一時停止 · クリックで再開',arenaOver:'ウェーブ {w} · スコア {n}',wave:'ウェーブ',hp:'体力',ammo:'弾薬',reloading:'リロード中',waveClear:'ウェーブクリア！',fire:'射撃',reload:'リロード',kills:'撃破'},
zh:{lead:'免安装的免费小游戏合集。从一键小游戏到3D射击，手机和电脑都能玩。',arena:'霓虹竞技场',arenaDesc:'在霓虹竞技场里消灭一波波无人机的3D射击游戏。',arenaStart:'点击开始',arenaHint:'WASD 移动 · 鼠标 瞄准 · 点击 射击 · R 换弹 · Shift 冲刺 · 空格 跳跃',arenaHintTouch:'左侧拖动移动 · 右侧拖动瞄准 · 按钮射击',arenaPaused:'已暂停 · 点击继续',arenaOver:'第 {w} 波 · 分数 {n}',wave:'波次',hp:'生命',ammo:'弹药',reloading:'换弹中',waveClear:'本波清除！',fire:'射击',reload:'换弹',kills:'击杀'},
es:{lead:'Minijuegos gratis en el navegador, sin instalar. De juegos de un toque a un FPS en 3D, en móvil o PC.',arena:'Arena Neón',arenaDesc:'Un FPS en 3D: acaba con oleadas de drones en una arena de neón.',arenaStart:'Haz clic para empezar',arenaHint:'WASD moverse · ratón apuntar · clic disparar · R recargar · Shift correr · Espacio saltar',arenaHintTouch:'Arrastra a la izquierda para moverte · a la derecha para apuntar · botón para disparar',arenaPaused:'En pausa · haz clic para seguir',arenaOver:'Oleada {w} · Puntos {n}',wave:'Oleada',hp:'Vida',ammo:'Munición',reloading:'Recargando',waveClear:'¡Oleada superada!',fire:'Disparar',reload:'Recargar',kills:'Bajas'},
fr:{lead:'Mini-jeux gratuits dans le navigateur, sans installation. Des jeux à une touche jusqu’à un FPS en 3D, sur mobile ou PC.',arena:'Arène Néon',arenaDesc:'Un FPS en 3D : éliminez des vagues de drones dans une arène néon.',arenaStart:'Cliquez pour commencer',arenaHint:'ZQSD/WASD bouger · souris viser · clic tirer · R recharger · Maj sprinter · Espace sauter',arenaHintTouch:'Glissez à gauche pour bouger · à droite pour viser · bouton pour tirer',arenaPaused:'Pause · cliquez pour reprendre',arenaOver:'Vague {w} · Score {n}',wave:'Vague',hp:'Vie',ammo:'Munitions',reloading:'Rechargement',waveClear:'Vague terminée !',fire:'Tirer',reload:'Recharger',kills:'Éliminations'}
};
for(var xl in X)for(var xk in X[xl])D[xl][xk]=X[xl][xk];
var Y={
ko:{freeHint:'마우스 고정이 안 되는 브라우저예요. 마우스를 화면 가장자리에 대면 그쪽으로 돌아요 (Q/E도 가능). 크롬·엣지에서 열면 자유롭게 돌릴 수 있어요.',sens:'감도',arena:'강철 기지',arenaDesc:'버려진 군사 기지에서 적 병사들과 총격전을 벌이는 3D 밀리터리 FPS.',arenaHintTouch:'왼쪽 드래그 이동 · 오른쪽 드래그 시점 · 버튼으로 사격·조준',ads:'조준',headshot:'헤드샷',killed:'처치',kMove:'이동',kAim:'시점',kRun:'달리기',kCrouch:'앉기',kJump:'점프'},
en:{freeHint:'This browser blocks mouse lock. Move the mouse to a screen edge to turn that way (or Q/E). Open in Chrome or Edge for free 360° look.',sens:'Sensitivity',arena:'Iron Yard',arenaDesc:'A realistic 3D military FPS: firefights with enemy soldiers in an abandoned base.',arenaHintTouch:'Drag left to move · drag right to look · buttons to shoot and aim',ads:'Aim',headshot:'Headshot',killed:'Kill',kMove:'Move',kAim:'Look',kRun:'Sprint',kCrouch:'Crouch',kJump:'Jump'},
ja:{freeHint:'このブラウザはマウス固定に対応していません。画面の端にマウスを寄せるとその方向に回ります（Q/Eも可）。ChromeかEdgeなら自由に回せます。',sens:'感度',arena:'アイアンヤード',arenaDesc:'廃軍事基地で敵兵と撃ち合うリアル系3DミリタリーFPS。',arenaHintTouch:'左ドラッグで移動 · 右ドラッグで視点 · ボタンで射撃・エイム',ads:'エイム',headshot:'ヘッドショット',killed:'キル',kMove:'移動',kAim:'視点',kRun:'ダッシュ',kCrouch:'しゃがみ',kJump:'ジャンプ'},
zh:{freeHint:'此浏览器不支持鼠标锁定。把鼠标移到屏幕边缘即可朝该方向转动（也可用Q/E）。在Chrome或Edge中可自由360°转动。',sens:'灵敏度',arena:'钢铁基地',arenaDesc:'在废弃军事基地与敌军士兵交火的写实3D军事射击游戏。',arenaHintTouch:'左侧拖动移动 · 右侧拖动视角 · 按钮射击和瞄准',ads:'瞄准',headshot:'爆头',killed:'击杀',kMove:'移动',kAim:'视角',kRun:'冲刺',kCrouch:'蹲下',kJump:'跳跃'},
es:{freeHint:'Este navegador bloquea el bloqueo del ratón. Lleva el ratón al borde para girar (o Q/E). En Chrome o Edge puedes mirar 360° libremente.',sens:'Sensibilidad',arena:'Patio de Hierro',arenaDesc:'Un FPS militar realista en 3D: tiroteos con soldados enemigos en una base abandonada.',arenaHintTouch:'Arrastra a la izquierda para moverte · a la derecha para mirar · botones para disparar y apuntar',ads:'Apuntar',headshot:'Disparo a la cabeza',killed:'Baja',kMove:'Moverse',kAim:'Mirar',kRun:'Correr',kCrouch:'Agacharse',kJump:'Saltar'},
fr:{freeHint:'Ce navigateur bloque le verrouillage de la souris. Placez la souris au bord de l’écran pour tourner (ou Q/E). Dans Chrome ou Edge, la vue 360° est libre.',sens:'Sensibilité',arena:'Cour de Fer',arenaDesc:'Un FPS militaire réaliste en 3D : fusillades contre des soldats dans une base abandonnée.',arenaHintTouch:'Glissez à gauche pour bouger · à droite pour regarder · boutons pour tirer et viser',ads:'Viser',headshot:'Tir à la tête',killed:'Élimination',kMove:'Bouger',kAim:'Regarder',kRun:'Sprint',kCrouch:'S’accroupir',kJump:'Sauter'}
};
for(var yl in Y)for(var yk in Y[yl])D[yl][yk]=Y[yl][yk];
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
