function topics(pool){
 if(!skills[0].attempts)return [0,...pool.filter(n=>n!==0)]
 return pool
}
function banner(){return `<div class="mast"><div><small>${"CONVERSATION   /   EN"}</small><h1>${lang==='cn'&&run()?.deck[run().idx]%10===0?"对方只剩五分钟，你还怎么开口？":t('subtitle')}</h1></div>${button(t('library')+' ↗','special','dark')}</div>`}
function custom(v){return '<div class="chat" dir="ltr"><b>•••</b><p>'+E(v.ask)+'</p></div>'}
function widget(){return '<h3>'+t('progress')+'</h3>'}
function after(v){return '<div class="reply" dir="ltr">'+E(v.correct)+'</div>'}
function activate(){}
