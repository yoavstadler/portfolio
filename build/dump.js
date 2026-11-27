global.window={};require('./data.js');
const S=window.PF_DATA.sections;
for(const k in S){const s=S[k];console.log('==',k,s.title,'|',(s.tabs||[]).map(t=>t.id+':'+t.ids.join(',')).join(' '));
 for(const it of s.items){let h='';try{h=it.render()}catch(e){h='ERR '+e.message}console.log('  -',it.id,it.name,it.tag,it.cards?'cards':'',h.length, h.slice(0,160).replace(/\n/g,' '))}}
