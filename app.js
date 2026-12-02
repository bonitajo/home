(() => {
  'use strict';
  const links=window.CLASS_CONFIG?.links||{};
  const safeUrl=value=>{try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)?u.href:null}catch{return null}};
  for(const a of document.querySelectorAll('a[data-service]')){const url=safeUrl(links[a.dataset.service]);if(url)a.href=url}
  const registration=document.querySelector('[data-registration]'),registrationUrl=safeUrl(links.registration);
  if(registration&&registrationUrl){const a=document.createElement('a');a.className=registration.className;a.href=registrationUrl;a.target='_blank';a.rel='noopener noreferrer';a.innerHTML='<span class="step" aria-hidden="true">1</span><div><h3>첫 수업 등록</h3><p>등록 폼의 안내를 확인하고 작성해 주세요.</p></div><span class="row-action">등록하기<span class="sr-only"> (새 탭)</span></span>';registration.replaceWith(a);const guide=document.querySelector('[data-registration-guide]');if(guide)guide.textContent='이 페이지 위쪽의 첫 수업 등록에서 연결된 폼을 열어주세요. 작성 전 해당 폼의 개인정보 안내를 확인해 주세요.';}
  const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
  menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
  nav.addEventListener('click',e=>{if(e.target.closest('a')){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');menu.focus()}});
  const stage=document.querySelector('#motion'),replay=document.querySelector('#replay'),pause=document.querySelector('#pause'),sound=document.querySelector('#sound');
  if(!window.MisonyunMotion){stage.textContent='캐릭터 모션을 불러오지 못했습니다.';return}
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),{render,DURATION}=window.MisonyunMotion;
  let time=reduced.matches?DURATION:0,playing=!reduced.matches,last=null,enabled=false,ctx=null,played=new Set();
  function draw(){stage.innerHTML=render(time);const svg=stage.querySelector('svg');svg.setAttribute('viewBox','670 150 750 650');svg.setAttribute('width','750');svg.setAttribute('height','650');svg.setAttribute('aria-hidden','true');pause.textContent=playing?'일시정지':time>=DURATION?'재생 완료':'계속 보기';pause.disabled=time>=DURATION;}
  function tone(freq,duration,volume){if(!enabled||!ctx)return;const now=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(freq,now);o.frequency.exponentialRampToValueAtTime(freq*.65,now+duration);g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(volume,now+.008);g.gain.exponentialRampToValueAtTime(.0001,now+duration);o.connect(g);g.connect(ctx.destination);o.start(now);o.stop(now+duration)}
  function tick(now){if(last!==null&&playing&&!document.hidden){const before=time;time=Math.min(DURATION,time+Math.min((now-last)/1000,.1));for(const [at,f,d,v] of [[8.2,480,.075,.09],[9.4,980,.35,.055]])if(before<at&&time>=at&&!played.has(at)){tone(f,d,v);played.add(at)}if(time>=DURATION)playing=false;draw()}last=now;requestAnimationFrame(tick)}
  replay.addEventListener('click',()=>{time=0;played.clear();playing=true;last=null;draw()});pause.addEventListener('click',()=>{playing=!playing;last=null;draw()});
  sound.addEventListener('click',async()=>{enabled=!enabled;try{if(enabled){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw Error('Audio unavailable');ctx=ctx||new Audio();await ctx.resume()}}catch{enabled=false;sound.textContent='소리를 사용할 수 없어요';sound.setAttribute('aria-pressed','false');return}sound.setAttribute('aria-pressed',String(enabled));sound.textContent=enabled?'소리 끄기':'소리 켜기'});
  reduced.addEventListener('change',e=>{if(e.matches){time=DURATION;playing=false;draw()}});
  window.motionPreviewAt=seconds=>{time=Math.max(0,Math.min(DURATION,seconds));playing=false;draw()};
  draw();requestAnimationFrame(tick);
})();
