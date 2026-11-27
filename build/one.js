global.window={};require('./data.js');const S=window.PF_DATA.sections;
const want=process.argv.slice(2);for(const k in S)for(const it of S[k].items)if(want.includes(it.id))console.log('#####',it.id,'\n'+it.render().replace(/></g,'>\n<'))
