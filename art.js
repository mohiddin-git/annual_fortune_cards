/* All artwork is original procedural vector drawing. Canvas export has no external assets. */
(function(root){
'use strict';
const W=900,H=1200,TAU=Math.PI*2;
const wish="Wishing you joy, good health and new beginnings.";
function rand(seed){let a=seed>>>0;return ()=>{a=(a+0x6D2B79F5)>>>0;let t=Math.imul(a^(a>>>15),1|a);t^=t+Math.imul(t^(t>>>7),61|t);return ((t^(t>>>14))>>>0)/4294967296;};}
function line(c,points,close=false){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(close)c.closePath();c.stroke();}
function circle(c,x,y,r,fill=false){c.beginPath();c.arc(x,y,r,0,TAU);fill?c.fill():c.stroke();}
function arc(c,x,y,r,a,b){c.beginPath();c.arc(x,y,r,a,b);c.stroke();}
function shape(c,d,fill=false){const p=new Path2D(d);if(fill)c.fill(p);c.stroke(p);}
function star(c,x,y,r,n=4,inner=.24,fill=true,rotation=-Math.PI/2){const p=[];for(let i=0;i<n*2;i++){const a=rotation+i*Math.PI/n,k=i%2?r*inner:r;p.push([x+Math.cos(a)*k,y+Math.sin(a)*k]);}c.beginPath();p.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.closePath();fill?c.fill():c.stroke();}
function text(c,s,x,y,size,font='Georgia, serif',color='#fff5df',weight='normal'){c.font=`${weight} ${size}px ${font}`;c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y);}
function fit(c,s,x,y,size,maxWidth,font,color,weight='normal'){c.font=`${weight} ${size}px ${font}`;while(c.measureText(s).width>maxWidth&&size>5){size--;c.font=`${weight} ${size}px ${font}`;}text(c,s,x,y,size,font,color,weight);}
function wrap(c,s,maxWidth){const out=[];let l='';for(const w of s.split(/\s+/)){const t=l?l+' '+w:w;if(c.measureText(t).width>maxWidth&&l){out.push(l);l=w;}else l=t;}if(l)out.push(l);return out;}
function tracked(c,s,x,y,size,color,spacing=5){c.font=`600 ${size}px system-ui, sans-serif`;c.textBaseline='middle';c.textAlign='left';c.fillStyle=color;const chars=Array.from(s),widths=chars.map(a=>c.measureText(a).width);let at=x-(widths.reduce((a,b)=>a+b,0)+(chars.length-1)*spacing)/2;chars.forEach((a,i)=>{c.fillText(a,at,y);at+=widths[i]+spacing;});}
function heart(c,x,y,scale){c.save();c.translate(x,y);c.scale(scale,scale);shape(c,'M0 75 C-20 52 -92 9 -92 -39 C-92 -99 -29 -106 0 -57 C29 -106 92 -99 92 -39 C92 9 20 52 0 75Z',true);c.restore();}
function rays(c,r1,r2,n,offset=0){for(let i=0;i<n;i++){const a=i*TAU/n+offset;line(c,[[Math.cos(a)*r1,Math.sin(a)*r1],[Math.cos(a)*r2,Math.sin(a)*r2]]);}}
function motif(c,icon,accent,base,variant){
 c.save();c.lineWidth=3.5;c.lineJoin='round';c.lineCap='round';c.strokeStyle=accent;c.fillStyle=accent+'40';
 switch(icon){
 case 'sunrise':
   c.save();c.beginPath();c.rect(-190,-180,380,190);c.clip();circle(c,0,10,94,true);circle(c,0,10,94);c.translate(0,10);rays(c,110,151,20);c.restore();
   for(let i=0;i<5;i++){const y=20+i*26;shape(c,`M-173 ${y} Q-100 ${y-20} 0 ${y} T173 ${y}`);}break;
 case 'flame':
   shape(c,'M0 -166 C47 -94 40 -61 78 -25 C105 -55 112 -77 110 -97 C175 -1 145 111 59 145 C-45 189 -159 117 -149 15 C-144 -48 -99 -94 -74 -126 C-91 -39 -41 -32 0 -166Z',true);
   c.fillStyle=accent+'8a';shape(c,'M3 -44 C12 12 77 39 64 88 C47 151 -55 142 -65 79 C-71 30 -25 6 3 -44Z',true);break;
 case 'hearts':heart(c,-58,-10,1.08);heart(c,65,18,.82);c.fillStyle=accent;star(c,0,-126,15);star(c,-125,107,12);star(c,130,102,12);break;
 case 'tree':
   shape(c,'M-25 130 Q-6 56 -15 5 L-85 -54 M-10 24 L67 -66 M-12 -9 L-7 -120 M-35 130 Q-83 122 -117 147 M-3 130 Q35 112 93 145');
   for(let i=0;i<11;i++){const a=i*TAU/11, x=Math.cos(a)*100,y=Math.sin(a)*76-45;c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.ellipse(0,0,48,25,0,0,TAU);c.fill();c.stroke();c.restore();}break;
 case 'compass':circle(c,0,0,145);circle(c,0,0,122);rays(c,128,139,32);star(c,0,0,112,4,.27,false);c.rotate(.23+variant*.015);shape(c,'M0 -126 L35 21 L0 1 L-35 21Z',true);shape(c,'M0 126 L35 -21 L0 -1 L-35 -21Z');circle(c,0,0,10,true);break;
 case 'coins':for(const [x,y,r] of [[-83,58,65],[81,58,65],[0,-45,91]]){circle(c,x,y,r,true);circle(c,x,y,r-13);c.fillStyle=accent;star(c,x,y,r*.42,4,.2);c.fillStyle=accent+'40';}break;
 case 'moon':shape(c,'M56 -146 C-52 -168 -142 -90 -140 9 C-138 108 -48 171 53 143 C112 127 146 82 155 25 C113 88 19 91 -19 28 C-62 -42 -18 -116 56 -146Z',true);c.fillStyle=accent;star(c,82,-65,27);star(c,128,-120,13);star(c,133,4,12);break;
 case 'star':star(c,0,0,145,5,.42,true);star(c,0,0,94,5,.42,false);c.fillStyle=accent;for(let i=0;i<5;i++){const a=i*TAU/5-.3;star(c,Math.cos(a)*171,Math.sin(a)*171,12+i*2);}break;
 case 'book':shape(c,'M0 -92 Q-72 -145 -151 -103 L-151 99 Q-71 65 0 122 Q70 65 151 99 L151 -103 Q72 -145 0 -92Z',true);line(c,[[0,-92],[0,122]]);for(let i=0;i<5;i++){const y=-60+i*30;shape(c,`M-119 ${y} Q-64 ${y-15} -24 ${y+9} M24 ${y+9} Q64 ${y-15} 119 ${y}`);}break;
 case 'balance':line(c,[[0,-139],[0,125],[-63,125],[63,125]]);line(c,[[-142,-54],[142,-54]]);circle(c,0,-54,13,true);for(const x of [-105,105]){line(c,[[x,-54],[x-49,46],[x+49,46],[x,-54]]);shape(c,`M${x-49} 46 Q${x} 130 ${x+49} 46Z`,true);}c.fillStyle=accent;star(c,0,-139,16);break;
 case 'mountain':shape(c,'M-176 118 L-60 -66 L-7 2 L76 -143 L179 118Z',true);shape(c,'M31 -63 L76 -143 L117 -39 L82 -58 L66 -40 L50 -68Z',true);shape(c,'M-89 -17 L-60 -66 L-28 -25 L-58 -35 L-71 -23Z',true);arc(c,-113,-91,30,0,TAU);break;
 case 'eye':shape(c,'M-174 0 Q0 -169 174 0 Q0 169 -174 0Z',true);circle(c,0,0,69);circle(c,0,0,29,true);for(let i=0;i<9;i++){const a=Math.PI+i*Math.PI/8;line(c,[[Math.cos(a)*105,Math.sin(a)*81-20],[Math.cos(a)*142,Math.sin(a)*120-30]]);}c.fillStyle=accent;star(c,0,-150,15);break;
 case 'sun':rays(c,111,154,24,variant*.01);circle(c,0,0,96,true);circle(c,0,0,83);arc(c,0,12,40,.2,Math.PI-.2);circle(c,-32,-12,5,true);circle(c,32,-12,5,true);break;
 case 'butterfly':for(const k of [-1,1]){c.save();c.scale(k,1);shape(c,'M0 15 C18 -112 103 -159 147 -108 C193 -50 107 28 19 34 C132 6 152 89 101 124 C56 155 12 100 0 15Z',true);shape(c,'M14 10 Q67 -66 125 -95 M22 31 Q101 29 133 -34 M16 46 Q65 59 91 107');c.restore();}shape(c,'M0 -63 Q-15 -11 0 100 Q15 -11 0 -63Z',true);shape(c,'M0 -63 Q-18 -100 -48 -112 M0 -63 Q18 -100 48 -112');break;
 case 'target':for(let r=32;r<=137;r+=35)circle(c,0,0,r,r===32);c.save();c.rotate(-.69);line(c,[[0,0],[0,-173]]);shape(c,'M0 -192 L-24 -153 L0 -162 L24 -153Z',true);c.restore();break;
 case 'rainbow':for(let i=0;i<5;i++){c.lineWidth=13;c.strokeStyle=[accent,'#f2a6a6','#c4b9ef','#b8ddd8','#fce5c5'][i];arc(c,0,56,139-i*21,Math.PI,TAU);}c.lineWidth=3;c.strokeStyle=accent;shape(c,'M-165 87 Q-145 38 -112 68 Q-82 29 -52 68 Q-10 62 -13 99 L-165 99Z',true);shape(c,'M13 99 Q10 62 52 68 Q82 29 112 68 Q145 38 165 87 L165 99Z',true);break;
 case 'hourglass':line(c,[[-103,-143],[103,-143]]);line(c,[[-103,143],[103,143]]);shape(c,'M-83 -131 C-83 -55 -30 -31 0 0 C30 31 83 55 83 131 L-83 131 C-83 55 -30 31 0 0 C30 -31 83 -55 83 -131Z',true);shape(c,'M-60 -88 Q0 -64 60 -88 Q30 -33 0 -10 Q-30 -33 -60 -88Z',true);shape(c,'M-58 116 Q0 50 58 116Z',true);break;
 case 'lotus':for(let i=-2;i<=2;i++){c.save();c.rotate(i*.45);shape(c,'M0 95 C-92 14 -56 -72 0 -136 C56 -72 92 14 0 95Z',true);c.restore();}shape(c,'M-160 84 Q-75 155 0 102 Q75 155 160 84');break;
 case 'key':c.save();c.rotate(-.65);circle(c,0,-69,70,true);circle(c,0,-69,34);shape(c,'M-15 -1 L-15 145 L17 145 L17 116 L56 116 L56 87 L17 87 L17 55 L44 55 L44 25 L17 25 L17 -1Z',true);c.restore();break;
 case 'lantern':shape(c,'M-91 -64 L-122 116 L122 116 L91 -64Z',true);shape(c,'M-117 -65 L0 -132 L117 -65Z',true);arc(c,0,-132,28,Math.PI,TAU);line(c,[[-132,116],[132,116], [103,139],[-103,139],[-132,116]]);line(c,[[0,-64],[0,116]]);c.fillStyle=accent+'b0';shape(c,'M1 -29 Q53 36 27 68 Q0 101 -27 68 Q-52 36 1 -29Z',true);break;
 }
 c.restore();
}
function draw(canvas, card, name, year, back=false){
 canvas.width=1080;canvas.height=1440;const c=canvas.getContext('2d');c.scale(1.2,1.2);
 const [base,mid,accent]=back?['#16182b','#443254','#f2d19a']:card.colors;
 const seed=back?197:card.id*7919+283;const random=rand(seed);
 const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,base);g.addColorStop(.42,mid);g.addColorStop(1,base);c.fillStyle=g;c.fillRect(0,0,W,H);
 const glow=c.createRadialGradient(450,365,15,450,365,495);glow.addColorStop(0,accent+'44');glow.addColorStop(1,accent+'00');c.fillStyle=glow;c.fillRect(0,0,W,H);
 // A fine deterministic grain gives every card a printed texture.
 for(let i=0;i<4200;i++){c.fillStyle=i%2?'#ffffff0b':'#00000010';c.fillRect(random()*W,random()*H,1+random()*2,1+random()*2);}
 const shade=c.createLinearGradient(0,630,0,1200);shade.addColorStop(0,base+'00');shade.addColorStop(.5,base+'e8');shade.addColorStop(1,base);c.fillStyle=shade;c.fillRect(0,630,W,570);
 c.strokeStyle=accent+'c0';c.lineWidth=2.3;c.beginPath();c.roundRect(26,26,W-52,H-52,29);c.stroke();c.strokeStyle=accent+'60';c.lineWidth=1;c.beginPath();c.roundRect(41,41,W-82,H-82,22);c.stroke();
 // Corner engraving and ornamental filigree.
 for(const [x,y,sx,sy] of [[66,66,1,1],[834,66,-1,1],[66,1134,1,-1],[834,1134,-1,-1]]){c.save();c.translate(x,y);c.scale(sx,sy);c.strokeStyle=accent;c.lineWidth=1.6;shape(c,'M0 83 L0 0 L83 0 M0 55 Q33 8 55 0 M11 59 Q30 36 58 12 M0 32 Q32 32 32 0');c.fillStyle=accent;star(c,22,22,9);c.restore();}
 tracked(c,back?'THE ANNUAL FORTUNE':`THE ${year} FORTUNE`,450,89,19,accent,6);
 c.strokeStyle=accent+'78';line(c,[[105,120],[368,120]]);line(c,[[532,120],[795,120]]);c.fillStyle=accent;star(c,450,120,13);
 // Festive fireworks are deliberately placed outside the mood illustration.
 for(const [x,y,scale] of [[133,209,.79],[767,209,.79]]){c.save();c.translate(x,y);c.scale(scale,scale);c.strokeStyle=accent+'a0';c.fillStyle=accent;c.lineWidth=2;for(let i=0;i<12;i++){const a=i*TAU/12;const r=i%2?40:52;line(c,[[Math.cos(a)*14,Math.sin(a)*14],[Math.cos(a)*r,Math.sin(a)*r]]);circle(c,Math.cos(a)*(r+9),Math.sin(a)*(r+9),2.4,true);}star(c,0,0,9);c.restore();}
 // Every deck entry has unique orbital geometry, stars, and accent ornament.
 const cy=back?482:395, radius=back?276:251;
 c.save();c.translate(450,cy);
 c.strokeStyle=accent+'66';c.lineWidth=1.5;circle(c,0,0,radius);circle(c,0,0,radius-11);
 c.strokeStyle=accent+'39';circle(c,0,0,radius-29);c.setLineDash([2,8]);circle(c,0,0,radius-43);c.setLineDash([]);
 const petals=back?12:7+card.variant%8;
 for(let i=0;i<petals;i++){const a=i*TAU/petals+(back?0:card.variant*.071);c.save();c.rotate(a);c.strokeStyle=accent+'49';shape(c,`M0 ${-radius+12} Q-29 ${-radius+50} 0 ${-radius+80} Q29 ${-radius+50} 0 ${-radius+12}Z`);c.restore();}
 c.strokeStyle=accent+'68';for(let i=0;i<4;i++){c.save();c.rotate(i*Math.PI/2);shape(c,`M0 ${-radius-18} L9 ${-radius} L0 ${-radius+18} L-9 ${-radius}Z`);c.restore();}
 for(let i=0;i<54;i++){const a=random()*TAU,r=178+random()*64;c.fillStyle=accent+(i%3===0?'c0':'65');if(i%6===0)star(c,Math.cos(a)*r,Math.sin(a)*r,3+random()*7);else circle(c,Math.cos(a)*r,Math.sin(a)*r,1+random()*1.8,true);}
 const halo=c.createRadialGradient(0,0,20,0,0,200);halo.addColorStop(0,accent+'31');halo.addColorStop(1,accent+'00');c.fillStyle=halo;circle(c,0,0,200,true);
 c.save();if(back){c.scale(1.23,1.23);c.strokeStyle=accent;c.fillStyle=accent+'40';c.lineWidth=3;star(c,0,0,151,8,.31,true);star(c,0,0,104,4,.22,false);circle(c,0,0,49);c.fillStyle=accent;star(c,0,0,29);rays(c,163,181,16);}else{motif(c,card.icon,accent,base,card.variant);}c.restore();c.restore();
 if(back){tracked(c,'500 POSSIBILITIES',450,810,19,accent,5);text(c,'Your year awaits.',450,875,62,'Georgia, serif','#fff5e2');text(c,`Happy New Year ${year}!`,450,940,34,'Georgia, serif',accent);text(c,wish,450,1000,25,'Georgia, serif','#eee0d0');}
 else{
  tracked(c,card.theme.toUpperCase(),450,697,19,accent,5);
  fit(c,card.title,450,756,63,755,'Georgia, serif','#fff5e2');
  c.strokeStyle=accent+'8a';line(c,[[185,807],[420,807]]);line(c,[[480,807],[715,807]]);c.fillStyle=accent;star(c,450,807,9);
  c.font='30px Georgia, serif';let lines=wrap(c,card.message,680);const y=862+(3-lines.length)*19;lines.forEach((s,i)=>text(c,s,450,y+i*40,30,'Georgia, serif','#fff5e8'));
  tracked(c,`HAPPY NEW YEAR ${year}`,450,1007,21,accent,4);
  fit(c,name,450,1050,44,735,'Georgia, serif','#fff5e2');
  fit(c,wish,450,1090,23,730,'Georgia, serif','#eee0d0');
 }
 c.strokeStyle=accent+'60';line(c,[[110,1115],[790,1115]]);
 tracked(c,back?'A LITTLE MAGIC FOR THE YEAR AHEAD':`NO. ${String(card.id).padStart(3,'0')} / 500     •     ${year}`,450,1141,15,accent,3);
}
root.FortuneArt={draw,wish,icons:['sunrise','flame','hearts','tree','compass','coins','moon','star','book','balance','mountain','eye','sun','butterfly','target','rainbow','hourglass','lotus','key','lantern']};
})(globalThis);
