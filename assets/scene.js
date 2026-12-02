(function(root){
  'use strict';
  const DURATION=12.5, ink='#292522', cream='#f6f1e7', lilac='#d9c9e8', yellow='#f2d26b';
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const out=v=>1-Math.pow(1-clamp(v),3);
  const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
  const text=(x,y,s,size=25,extra='')=>`<text x="${x}" y="${y}" font-size="${size}" ${extra}>${esc(s)}</text>`;
  function bubble(x,y,s,w=146,opacity=1,scale=1){return `<g opacity="${opacity}" transform="translate(${x} ${y}) scale(${scale})"><rect x="${-w/2}" y="-26" width="${w}" height="52" rx="26" fill="${cream}" stroke="${ink}" stroke-width="2.4"/><path d="M -20 26 l -8 12 27 -12" fill="${cream}" stroke="${ink}" stroke-width="2.2"/>${text(0,8,s,23,'text-anchor="middle" font-weight="700"')}</g>`;}
  function render(t){
    t=clamp(Number(t)||0,0,DURATION);
    const crowded=t>2.5&&t<5.85, shrug=t>=5.85&&t<7.1, toss=t>=7.1&&t<9.25, done=t>=9.25;
    const sway=crowded?Math.sin(t*9)*4:0, faceTilt=crowded?Math.sin(t*6)*7:shrug?-8:done?7:0;
    let words='';
    const labels=['ChatGPT','클로드','제미나이','코딩','에이전트','자동화'];
    // Two full orbits by 5.8 s. Each bubble stays upright and fully inside the frame.
    const orbitTime=Math.min(t,5.8); const turn=orbitTime<1.8?orbitTime*.55:.99+((orbitTime-1.8)/4)*11.576;
    labels.forEach((s,i)=>{
      const enter=.25+i*.55, p=out((t-enter)/.38), exit=out((t-7.15)/.65);
      if(!p||exit>=1)return;
      const a=(i/6)*Math.PI*2+turn;
      const x=993+223*Math.cos(a)+(i-2.5)*exit*22;
      const y=280+77*Math.sin(a)-exit*75;
      words+=bubble(x,y,s,s==='ChatGPT'?150:136,p*(1-exit),.83+.17*p);
    });
    const eyes=crowded?'<path d="M -30 -3 l 13 10 -13 9 M 25 -3 l -13 10 13 9"/>':done?'<path d="M -30 8 q 7 -12 14 0 M 13 8 q 7 -12 14 0"/>':'<path d="M -23 4 v8 M 20 4 v8"/>';
    const mouth=done?'<path d="M -15 35 Q 4 66 23 33 Q 4 45 -15 35" fill="#faf6ed"/>':shrug?'<path d="M -12 40 q 16 5 28 -2"/>':crowded?'<path d="M -9 43 q 11 -16 24 -1"/>':'<ellipse cx="6" cy="41" rx="5" ry="8"/>';
    const character=`<g transform="translate(${sway} 0)" fill="none" stroke="${ink}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 866 636 l -20 103 -22 19 M 895 636 l 17 104 22 14"/><ellipse cx="820" cy="761" rx="19" ry="8" fill="${cream}"/><ellipse cx="935" cy="757" rx="21" ry="8" fill="${cream}"/>
      <path d="M 866 515 Q 850 575 845 635 Q 876 650 912 634 L 899 516" fill="${lilac}"/>
      <path d="M 852 543 Q 806 567 831 594 l 21 -6"/>
      ${crowded?'<path d="M 902 540 Q 957 496 940 455"/><ellipse cx="939" cy="449" rx="13" ry="9"/>':shrug?'<path d="M 902 540 l 34 25 23 -18"/><ellipse cx="970" cy="542" rx="15" ry="9"/>':toss?'<path d="M 902 540 Q 935 577 972 548"/><ellipse cx="983" cy="542" rx="16" ry="9"/>':done?'<path d="M 902 540 Q 966 588 994 656"/><ellipse cx="997" cy="662" rx="15" ry="8"/>':'<path d="M 902 540 Q 936 526 912 501"/>'}
      <g transform="translate(878 442) rotate(${faceTilt})"><path d="M -68 -21 Q -67 -81 -3 -81 Q 65 -82 72 -18 Q 80 49 20 72 Q -44 88 -66 29 Z" fill="${cream}"/>
      <path d="M -41 -66 q -15 -24 -4 -39 M -18 -77 q -8 -24 4 -37 M 3 -80 q 1 -22 14 -30"/>
      <path d="M -61 -10 l 52 -5 3 35 -51 5 z M 7 -16 l 50 -4 4 34 -51 6 z M -8 -2 l 15 -2 M -60 -4 l -9 -5"/>
      ${eyes}${mouth}</g></g>`;
    let request='';
    if(t>=7.1&&t<9.15){const p=out((t-8.2)/.6), appear=out((t-7.1)/.3);request=bubble(1090+p*95,443+p*90,'이거 좀 도와줘.',232,appear*(1-clamp((t-8.85)/.3)),1-p*.3);}
    const caption=shrug?'에라, 모르겠다.':done?'어, 되네?':'';
    const result=out((t-9.25)/.4);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="1440" height="900" role="img" aria-label="AI 용어에 어지러워하다 말 한마디를 건네고 답변을 받는 캐릭터"><rect width="1440" height="900" fill="${cream}"/>
    <g fill="${ink}" font-family="Malgun Gothic, sans-serif"><path d="M 64 107 H 1376 M 64 828 H 1376" stroke="${ink}" stroke-width="1.2"/>
    ${text(66,73,'미소년 CLASS',29,'font-family="Batang, Georgia, serif" font-weight="700"')}
    ${text(989,69,'수업 자료실',18)}${text(1144,69,'복습하기',18)}${text(1281,69,'블로그',18)}
    ${text(76,286,'AI에게',67,'font-family="Batang, Georgia, serif" font-weight="700"')}
    ${text(76,381,'말 한마디,',67,'font-family="Batang, Georgia, serif" font-weight="700"')}
    <path d="M 79 510 Q 179 492 271 506" fill="none" stroke="${yellow}" stroke-width="13" stroke-linecap="round"/>
    ${text(76,495,'툭.',100,'font-family="Batang, Georgia, serif" font-weight="700"')}
    ${text(79,572,'잘 물어보려고 애쓰지 말고,',25)}${text(79,615,'일단 시작하세요.',25)}
    <rect x="79" y="671" width="225" height="62" rx="12" fill="${ink}"/><rect x="324" y="671" width="220" height="62" rx="12" fill="none" stroke="${ink}" stroke-width="1.8"/>
    ${text(191,711,'수업 자료실',21,'text-anchor="middle" fill="'+cream+'"')}${text(434,711,'첫 수업 등록',21,'text-anchor="middle"')}
    ${text(80,778,'영상으로 복습하기 →',19)}
    <ellipse cx="882" cy="771" rx="113" ry="12" fill="${lilac}" opacity=".5"/>
    <g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round" fill="none"><path d="M 965 686 Q 1170 680 1362 685 M 986 687 l -2 84 M 1340 686 l 2 84"/>
    <path d="M 1145 665 l 32 -116 156 1 -37 114 z" fill="${lilac}"/><path d="M 1118 668 h 187 l -7 13 h -180 z" fill="${cream}"/></g>
    <g opacity="${result}" stroke="${ink}" stroke-width="5" stroke-linecap="round"><path d="M 1190 579 h 100 M 1184 598 h 78 M 1179 617 h 87"/></g>
    ${character}${words}${request}
    ${crowded?text(950,408,'??',30,'transform="rotate(12 950 408)"'):''}
    ${caption?text(1070,440,caption,30,'text-anchor="middle" font-weight="700"'):''}
    ${t>=8.2&&t<8.9?text(1023,530,'툭',29,'font-weight="700"'):''}
    <g opacity="${result}" fill="${yellow}" stroke="${ink}" stroke-width="2"><path d="M 1363 507 l 7 17 17 7 -17 7 -7 17 -7 -17 -17 -7 17 -7 z"/></g>
    ${text(79,868,'AI · 컴퓨터 · 스마트폰',16,'fill="#766885"')}${text(1370,868,'미소년의 디지털 배움터',16,'text-anchor="end" fill="#766885"')}
    </g></svg>`;
  }
  root.MisonyunMotion={render,DURATION};
  if(typeof module!=='undefined')module.exports=root.MisonyunMotion;
})(typeof window!=='undefined'?window:globalThis);

