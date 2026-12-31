(function(){
'use strict';
const $=id=>document.getElementById(id), deck=window.FortuneDeck, art=window.FortuneArt;
const form=$('fortune-form'),first=$('first'),last=$('last'),dob=$('dob'),draw=$('draw'),front=$('front'),inner=$('card-inner'),stage=$('stage'),tilt=$('tilt');
const EDITION_YEAR=2027;
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');let current=null, busy=false, backYear=null;
function syncDate(){const now=new Date();$('edition').textContent=`${EDITION_YEAR} edition`;$('new-year-heading').textContent=`Happy New Year ${EDITION_YEAR}!`;dob.max=deck.localDate(now);if(backYear!==EDITION_YEAR){backYear=EDITION_YEAR;art.draw($('back'),null,'',backYear,true);}return now;}
syncDate();
function showError(message){$('error').textContent=message;$('error').hidden=!message;}
function setBusy(value){busy=value;draw.disabled=value;$('download').disabled=value;$('reset').disabled=value;}
function delay(ms){return new Promise(r=>setTimeout(r,reduce.matches?0:ms));}
form.addEventListener('submit',async e=>{
 e.preventDefault();if(busy)return;showError('');$('download-status').textContent='';
 const f=deck.prettyName(first.value),l=deck.prettyName(last.value),now=syncDate(),year=EDITION_YEAR;
 if(!f||!l){showError('Please enter both your first and last name.');(!f?first:last).focus();return;}
 if(!deck.isValidDob(dob.value,now)){showError('Please enter a valid date of birth, no later than today.');dob.focus();return;}
 const card=deck.selectCard(f,l,dob.value,year),name=f+' '+l;
 setBusy(true);
 try{
   if(inner.classList.contains('revealed')){inner.classList.remove('revealed');$('front-face').setAttribute('aria-hidden','true');$('back-face').removeAttribute('aria-hidden');$('result').hidden=true;$('waiting').hidden=false;await delay(950);}
   art.draw(front,card,name,year);current={card,name,year};front.setAttribute('aria-label',`${year} fortune for ${name}: ${card.title}. ${card.message} Happy New Year ${year}, ${name}! ${art.wish}`);
   $('result-kicker').textContent=`${card.theme} · Card ${String(card.id).padStart(3,'0')} / 500`;$('result-title').textContent=card.title;$('result-message').textContent=card.message;$('result-name').textContent=`Drawn for ${name} · ${year}`;$('result-greeting').textContent=`Happy New Year ${year}, ${name}!`;$('result-wish').textContent=art.wish;
   if(window.matchMedia('(max-width: 650px)').matches){stage.scrollIntoView({behavior:reduce.matches?'instant':'smooth',block:'center'});}
   // Force a paint before changing the 3D state, including reduced-motion browsers.
   await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));inner.classList.add('revealed');$('back-face').setAttribute('aria-hidden','true');$('front-face').removeAttribute('aria-hidden');
   await delay(950);$('waiting').hidden=true;$('result').hidden=false;
 }catch(err){current=null;inner.classList.remove('revealed');$('front-face').setAttribute('aria-hidden','true');$('back-face').removeAttribute('aria-hidden');$('result').hidden=true;$('waiting').hidden=false;showError('The card could not be drawn. Please try again in a modern browser.');console.error(err);}
 finally{setBusy(false);}
});
$('download').addEventListener('click',()=>{
 if(!current||busy)return;
 const filename=`new-year-fortune-${current.year}-${String(current.card.id).padStart(3,'0')}.png`;
 function save(url){const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();$('download-status').textContent='Your personalized PNG is ready to save.';}
 try{front.toBlob(blob=>{if(blob){const url=URL.createObjectURL(blob);save(url);setTimeout(()=>URL.revokeObjectURL(url),30000);}else{try{save(front.toDataURL('image/png'));}catch{$('download-status').textContent='Unable to save the image. Please try again.';}}},'image/png');}catch{$('download-status').textContent='Unable to save the image. Please try again.';}
});
$('reset').addEventListener('click',()=>{if(busy)return;form.reset();syncDate();current=null;inner.classList.remove('revealed');$('front-face').setAttribute('aria-hidden','true');$('back-face').removeAttribute('aria-hidden');$('result').hidden=true;$('waiting').hidden=false;$('download-status').textContent='';showError('');first.focus();});
stage.addEventListener('pointermove',e=>{if(reduce.matches||e.pointerType!=='mouse')return;const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tilt.style.transform=`rotateX(${-y*9}deg) rotateY(${x*9}deg)`;});stage.addEventListener('pointerleave',()=>{tilt.style.transform='';});
})();
