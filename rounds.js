const PRODUCT='reply-gym';
const tracks=[PRODUCT];
const icons=['M7 13a5 5 0 1 0 10 0a5 5 0 1 0-10 0 M27 13a5 5 0 1 0 10 0a5 5 0 1 0-10 0 M4 34v-4c0-11 16-11 16 0v4 M24 34v-4c0-11 16-11 16 0v4 M16 33l6 5 6-5'];
function glyph(i){return '<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3.3" stroke-linejoin="round" stroke-linecap="round" d="'+icons[i]+'"/></svg>'}
const E=v=>String(v).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const scenes=[
['“I have five minutes before my train.”','Could I ask one quick question, or would tomorrow be easier?','Let me start with my whole story.','You can take the next train.','t5'],
['“I’m not ready to talk about it.”','Of course. We can leave it there.','Tell me just one thing.','Who else knows?','t5'],
['“The deadline moved up again.”','That sounds stressful. Want help choosing what to cut?','I always finish early.','You should have started sooner.','t8'],
['“I might be able to join.”','I’ll send the details. Let me know by Friday if it works.','Great, I already paid for you.','Why are you hesitating?','t6'],
['“I did the data checks, too.”','You’re right. I’ll update the credits before we send it.','We all helped, so it doesn’t matter.','Only I presented it.','t2'],
['“Can you review all 30 pages today?”','I can check five pages today or the full draft tomorrow.','Sure, I’ll try, but I probably won’t.','How can you ask for that?','t10'],
['“Your email left me confused.”','Which part should I clarify first?','It was perfectly clear.','Everyone else understood.','t8'],
['“I disagree with the estimate.”','Which assumption would you change?','I did the math. Trust me.','Let’s not discuss it.','t8'],
['“Sorry, I cannot help this week.”','Thanks for letting me know. I’ll find another option.','You owe me one.','Just stay late.','t5'],
['“Can you introduce me to a colleague?”','I’ll ask them first and connect you if they agree.','Here is their private number.','I’m sure they will say yes.','t5']];
function rng(v){return ()=>{v=(Math.imul(v,1664525)+1013904223)>>>0;return v/4294967296}}
function shuffle(a,r=Math.random){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const dims=[6,6,6,6,6,12,6,10,6,6];
function generate(i,seed){
 const v=seed%dims[i],r=rng(Math.imul(seed+13,317701)),n=(b=6)=>Math.floor(r()*b)+1;
 const num=(prompt,ans,eq,extra='')=>({kind:'number',prompt,ans,eq,extra});
 if(i===5||i===7){
  const [ask,correct,x,y,why]=scenes[v]
  return {kind:'pick',prompt:i===5?t('practice')+' · English':t('pick'),ask,correct,opts:shuffle([correct,x,y],r),why:i===7?t(why):why}
 }

}
function makeSet(i){const pool=shuffle(Array.from({length:dims[i]},(_,j)=>j));return topics(pool).slice(0,5).map(v=>Math.floor(Math.random()*1000000)*dims[i]+v)}
function asNumber(s){
 s=s.trim().normalize('NFKC').replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[٫,]/g,'.').replace('−','-').replace('٪','%')
 if(!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:\/\d+\.?\d*|%)?$/.test(s))return NaN;
 if(s.endsWith('%'))return +s.slice(0,-1)/100
 const [a,b=1]=s.split('/');return a/b
}
