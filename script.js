// PERSONALISE THESE VALUES — edit the recipient and letter below.
const PERSONAL = {
  recipient: "My Jaanuu",
  letter: "As we step into 2027, I want you to know that you make ordinary days feel special. I hope this year gives us late-night talks, silly laughter, gentle hugs, beautiful adventures, and a thousand tiny moments to remember. No matter what the year brings, I hope we keep finding our way back to each other. You are my favourite part of this little universe. ♡"
};

document.getElementById("recipientInline").textContent = PERSONAL.recipient;
document.getElementById("letterMessage").textContent = PERSONAL.letter;

// Hide the intro loader once the page is ready.
window.addEventListener("load", () => setTimeout(() => document.getElementById("loader").classList.add("hide"), 650));

// Star field: lightweight canvas animation, no external image assets required.
const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");
let stars = [], width = 0, height = 0, dpr = 1;
function resizeSky() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = width * dpr; canvas.height = height * dpr;
  canvas.style.width = width + "px"; canvas.style.height = height + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({length: Math.min(180, Math.floor(width * height / 6500))}, () => ({
    x: Math.random()*width, y: Math.random()*height, r: Math.random()*1.25+.25,
    phase: Math.random()*Math.PI*2, speed: Math.random()*.018+.004
  }));
}
function drawSky() {
  ctx.clearRect(0,0,width,height);
  const t = Date.now()*.001;
  for (const s of stars) {
    const a = .25 + (Math.sin(t*s.speed*8+s.phase)+1)*.32;
    ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fillStyle = `rgba(245,220,165,${a})`; ctx.fill();
  }
  requestAnimationFrame(drawSky);
}
window.addEventListener("resize", resizeSky); resizeSky(); drawSky();

// Mobile navigation.
const nav = document.getElementById("nav");
document.getElementById("menuToggle").addEventListener("click", e => {
  const open = nav.classList.toggle("show");
  e.currentTarget.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("show")));

// Interactive envelope.
const envelope = document.getElementById("envelope");
const letterCard = document.getElementById("letterCard");
envelope.addEventListener("click", () => {
  const open = envelope.classList.toggle("open");
  envelope.setAttribute("aria-expanded", String(open));
  if (open) setTimeout(() => { letterCard.hidden = false; letterCard.scrollIntoView({behavior:"smooth",block:"center"}); }, 450);
  else letterCard.hidden = true;
});

// A pool of 365-style wishes, selected randomly without repeating the last one.
const wishes = [
  "May you find joy in the little things and magic in the unexpected.",
  "May every brave step you take bring you closer to a life you love.",
  "May your heart feel lighter, your laughter louder, and your days brighter.",
  "May the right doors open, and may you have the courage to walk through them.",
  "Celebrate the little moments together.",
  "May you be surrounded by people who see your worth and celebrate your light.",
  "May you give yourself the same kindness you so freely give to others.",
  "May ordinary moments become memories you keep close for years.",
  "May this year surprise you in the loveliest ways.",
  "Always choose each other, even on difficult days.",
  "May you trust your timing. Beautiful things are still finding their way to you.",
  "May you have peace in your pauses and strength in your beginnings.",
  "May your dreams grow bigger than your fears.",
  "Never let a small misunderstanding become a big distance.",
  "May you always remember: you are allowed to begin again.",
  "May happiness find you in places you never thought to look.",
  "May your efforts bloom into something wonderful.",
  "Remember why you fell in love..Be each other's safe place.",
  "May you never run out of reasons to smile at the sky."
];
let lastWish = -1, wishNumber = 1;
document.getElementById("wishButton").addEventListener("click", () => {
  let next; do { next = Math.floor(Math.random()*wishes.length); } while (next === lastWish && wishes.length > 1);
  lastWish = next; wishNumber++;
  const el = document.getElementById("wishText");
  el.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"translateY(0)"}],{duration:450});
  el.textContent = wishes[next];
  document.getElementById("wishCount").textContent = `WISH ${String(wishNumber).padStart(3,"0")} • PICKED JUST FOR YOU`;
});

// Bigger, brighter fireworks: layered golden, champagne and rose bursts.
const fireworkColors = ["#fff7d6", "#f7d98c", "#e8c77b", "#f4a9a9", "#c8d9ff", "#ffffff"];
function launchFirework(x = Math.random()*window.innerWidth, y = 120+Math.random()*window.innerHeight*.55, power = 1) {
  const count = Math.round(78 * power);
  const color = fireworkColors[Math.floor(Math.random()*fireworkColors.length)];
  for (let i=0;i<count;i++) {
    const angle = Math.PI*2*i/count + (Math.random()-.5)*.16;
    const distance = (65 + Math.random()*145) * power;
    const p = document.createElement("i");
    p.className = "firework";
    p.style.left = x+"px"; p.style.top = y+"px";
    p.style.setProperty("--dx", Math.cos(angle)*distance+"px");
    p.style.setProperty("--dy", Math.sin(angle)*distance+"px");
    p.style.background = i%4===0 ? "#ffffff" : color;
    p.style.animationDuration = (1.25 + Math.random()*.65)+"s";
    p.style.width = (2.5 + Math.random()*2.5)+"px";
    p.style.height = p.style.width;
    document.body.appendChild(p); setTimeout(()=>p.remove(),2100);
  }
  // A second, finer ring creates a sparkling crackle around the main burst.
  for (let i=0;i<24;i++) {
    const angle = Math.random()*Math.PI*2;
    const distance = (35 + Math.random()*100) * power;
    const p = document.createElement("i");
    p.className = "firework";
    p.style.left = x+"px"; p.style.top = y+"px";
    p.style.setProperty("--dx", Math.cos(angle)*distance+"px");
    p.style.setProperty("--dy", Math.sin(angle)*distance+"px");
    p.style.background = "#fff1c4";
    p.style.width = "2px"; p.style.height = "2px";
    p.style.animationDuration = "1.8s";
    document.body.appendChild(p); setTimeout(()=>p.remove(),1900);
  }
}
document.getElementById("fireworkButton").addEventListener("click", () => {
  // A full sky-show: several overlapping bursts spread across the screen.
  for(let wave=0;wave<8;wave++) {
    setTimeout(()=>{
      for(let burst=0;burst<3;burst++) {
        const margin = Math.min(90, innerWidth*.12);
        launchFirework(margin+Math.random()*(innerWidth-margin*2),
          90+Math.random()*innerHeight*.62, 1.0+Math.random()*.28);
      }
    },wave*320);
  }
  document.getElementById("fireworkMessage").textContent = "A sky full of wishes, just for you. ✨";
});

// Tiny floating sparkles on pointer/touch interactions.
function sparkle(x,y) {
  const s=document.createElement("span"); s.className="spark"; s.textContent=Math.random()>.5?"✦":"✧";
  s.style.left=x+"px";s.style.top=y+"px";document.body.appendChild(s);setTimeout(()=>s.remove(),1500);
}

document.addEventListener("pointerdown",e=>{if(Math.random()>.35)sparkle(e.clientX,e.clientY)});

// Romantic click feedback: a small floating heart accompanies every meaningful tap.
function heartBurst(x,y){
  const symbols=["♡","♥","✧","✦"];
  for(let i=0;i<7;i++){
    const heart=document.createElement("span");
    heart.className="love-pop";
    heart.textContent=symbols[i%symbols.length];
    heart.style.left=(x+(Math.random()-.5)*54)+"px";
    heart.style.top=(y+(Math.random()-.5)*24)+"px";
    heart.style.setProperty("--love-x",((Math.random()-.5)*100)+"px");
    heart.style.setProperty("--love-y",(-45-Math.random()*75)+"px");
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),1500);
  }
}
document.addEventListener("click",e=>{
  const target=e.target.closest("button,a,[role=\"button\"]");
  if(!target || target.id==="musicToggle" || target.closest("#musicToggle"))return;
  const r=target.getBoundingClientRect();
  heartBurst(r.left+r.width/2,r.top+r.height/2);
});

// Give important sections a gentle entrance as they scroll into view.
const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("in-view");revealObserver.unobserve(entry.target)}
  });
},{threshold:.14});
document.querySelectorAll(".section,.wish-card,.appreciation-content").forEach(el=>revealObserver.observe(el));


// Original Hindi-film-romance-inspired instrumental, generated in-browser.
// It uses a soft bansuri-like lead, plucked-string tones and a gentle tabla-like pulse.
// It is an original melody, not a recording or copy of an existing song.
let audioCtx=null, musicNodes=[], musicOn=false, musicTimers=[], musicMaster=null;
function startMusic(){
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return;
  if(musicOn && audioCtx && audioCtx.state==="running")return;
  audioCtx=audioCtx||new AC();

  const master=audioCtx.createGain();
  master.gain.value=.30;
  const compressor=audioCtx.createDynamicsCompressor();
  compressor.threshold.value=-20;
  compressor.knee.value=20;
  compressor.ratio.value=3.2;
  compressor.attack.value=.012;
  compressor.release.value=.3;
  master.connect(compressor);
  compressor.connect(audioCtx.destination);
  musicMaster=master;

  // A warm, original Bollywood-romance-style progression and lilting melody.
  const chords=[
    [261.63,329.63,392.00,493.88],
    [220.00,261.63,329.63,392.00],
    [174.61,220.00,261.63,329.63],
    [196.00,246.94,293.66,392.00]
  ];
  const lead=[659.25,587.33,523.25,493.88,440.00,493.88,523.25,587.33,
              659.25,783.99,698.46,659.25,587.33,523.25,493.88,440.00];
  let chordIndex=0,leadIndex=0,beat=0;

  function schedule(fn,delay){
    const id=setTimeout(fn,delay);
    musicTimers.push(id);
  }
  function pluck(freq,when,duration=.9,volume=.12,type="triangle"){
    const osc=audioCtx.createOscillator(), gain=audioCtx.createGain();
    const tone=audioCtx.createBiquadFilter();
    osc.type=type; osc.frequency.setValueAtTime(freq,when);
    tone.type="lowpass"; tone.frequency.value=type==="sine"?2400:1700;
    gain.gain.setValueAtTime(.0001,when);
    gain.gain.exponentialRampToValueAtTime(volume,when+.025);
    gain.gain.exponentialRampToValueAtTime(.0001,when+duration);
    osc.connect(tone);tone.connect(gain);gain.connect(master);
    osc.start(when);osc.stop(when+duration+.04);
  }
  function playChord(){
    if(!musicOn)return;
    const now=audioCtx.currentTime;
    const chord=chords[chordIndex++%chords.length];
    chord.forEach((freq,i)=>{
      const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();
      const filter=audioCtx.createBiquadFilter();
      osc.type="sine";osc.frequency.value=freq/2;
      filter.type="lowpass";filter.frequency.value=700;
      gain.gain.setValueAtTime(.0001,now);
      gain.gain.linearRampToValueAtTime(i===0?.075:.032,now+1.25);
      gain.gain.exponentialRampToValueAtTime(.0001,now+5.2);
      osc.connect(filter);filter.connect(gain);gain.connect(master);
      osc.start(now);osc.stop(now+5.3);
    });
    schedule(playChord,3900);
  }
  function playLead(){
    if(!musicOn)return;
    const now=audioCtx.currentTime;
    const freq=lead[leadIndex++%lead.length];
    // Breath-like flute tone with a soft octave shimmer.
    pluck(freq,now,1.35,.105,"sine");
    pluck(freq*2,now+.015,1.05,.022,"sine");
    schedule(playLead,690);
  }
  function playPluckedAnswer(){
    if(!musicOn)return;
    const now=audioCtx.currentTime;
    const notes=[392,440,523.25,587.33,523.25,440];
    pluck(notes[beat%notes.length],now,.72,.052,"triangle");
    beat++;
    schedule(playPluckedAnswer,1380);
  }
  function playSoftRhythm(){
    if(!musicOn)return;
    const now=audioCtx.currentTime;
    // A very soft, rounded pulse for a gentle Indian-film-song sway.
    const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();
    osc.type="sine";osc.frequency.setValueAtTime(105,now);
    osc.frequency.exponentialRampToValueAtTime(62,now+.12);
    gain.gain.setValueAtTime(.0001,now);
    gain.gain.exponentialRampToValueAtTime(.045,now+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,now+.2);
    osc.connect(gain);gain.connect(master);osc.start(now);osc.stop(now+.22);
    schedule(playSoftRhythm,690);
  }
  musicOn=true;
  playChord();playLead();playPluckedAnswer();playSoftRhythm();
  musicNodes=[master,compressor];
  audioCtx.resume().catch(()=>{});
}
function stopMusic(){
  musicOn=false;
  musicTimers.forEach(clearTimeout);musicTimers=[];
  musicNodes.forEach(n=>{try{n.disconnect()}catch(e){}});
  musicNodes=[];musicMaster=null;
}
function syncMusicButton(){
  const btn=document.getElementById("musicToggle");
  btn.classList.toggle("playing",musicOn);
  btn.setAttribute("aria-pressed",String(musicOn));
  document.getElementById("musicLabel").textContent=musicOn?"Pause music":"Play music";
}
let musicAutoplayTried=false;
async function tryStartMusic(){
  if(musicOn && audioCtx && audioCtx.state==="running")return;
  try{
    startMusic();
    if(audioCtx)await audioCtx.resume();
    syncMusicButton();
  }catch(error){stopMusic();syncMusicButton();}
}
window.addEventListener("load",()=>{
  if(musicAutoplayTried)return;
  musicAutoplayTried=true;
  // Attempt autoplay; if blocked, the first visitor gesture resumes the same music.
  tryStartMusic();
});
let musicUnlockedByGesture=false;
function unlockMusicOnFirstGesture(event){
  if(event?.target?.closest?.("#musicToggle"))return;
  if(musicUnlockedByGesture)return;
  musicUnlockedByGesture=true;
  if(!musicOn)startMusic();
  if(audioCtx)audioCtx.resume().then(syncMusicButton).catch(()=>{});
  syncMusicButton();
  ["pointerdown","keydown","touchstart"].forEach(type=>document.removeEventListener(type,unlockMusicOnFirstGesture));
}
["pointerdown","keydown","touchstart"].forEach(type=>document.addEventListener(type,unlockMusicOnFirstGesture,{once:true}));
document.getElementById("musicToggle").addEventListener("click",()=>{
  if(musicOn)stopMusic();else startMusic();
  syncMusicButton();
});


// Cinematic "Step inside" transition: keep the same words, animate into the next scene.
const stepInside=document.querySelector(".enter-button[href=\"#reveal\"]");
if(stepInside){
  stepInside.addEventListener("click",event=>{
    event.preventDefault();
    const destination=document.getElementById("reveal");
    document.body.classList.add("stepping-inside");
    stepInside.classList.add("step-activated");
    setTimeout(()=>{
      destination.scrollIntoView({behavior:"smooth",block:"start"});
      setTimeout(()=>{
        document.body.classList.remove("stepping-inside");
        stepInside.classList.remove("step-activated");
        destination.classList.add("arrival-glow");
        setTimeout(()=>destination.classList.remove("arrival-glow"),1250);
      },650);
    },180);
  });
}

// Small celebration on first arrival at the New Year section.
const celebrationObserver=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){launchFirework(innerWidth*.5,innerHeight*.35);celebrationObserver.disconnect()}
},{threshold:.35});
celebrationObserver.observe(document.getElementById("celebrate"));