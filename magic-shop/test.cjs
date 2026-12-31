const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const node={innerHTML:'',textContent:'',classList:{add(){},remove(){}}};
let data={};const ctx={console,document:{querySelector(){return node},addEventListener(){}},localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=v},navigator:{},window:{scrollTo(){}},setTimeout(){},clearTimeout(){},confirm(){return true}};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('game.js','utf8')+'\n'+`
globalThis.api={items,people,places,groups,tags,makeDay,initial,coverage,serve,exploreAt,next,draw,rarityChance,get state(){return state},set state(v){state=v},set selected(v){selected=v},render};`,ctx);
const a=ctx.api;
for(let d=1;d<150;d++){const day=a.makeDay(d);assert(day.needs.length>=2&&day.needs.length<=5);assert.equal(new Set(day.needs.map(k=>a.tags[k][2])).size,day.needs.length);}
assert.equal(new Set(a.items.map(i=>i.tier)).size,5);
for(let n=0;n<100;n++){a.state=a.initial();let d=a.state.today;const ids=d.needs.map(k=>a.items.find(i=>i.tier===1&&i.skills[0]===k).id);a.selected=ids;assert.equal(a.coverage().length,d.needs.length);const gold=a.state.gold;a.serve();assert.equal(a.state.affinity[d.person],3);assert(a.state.gold>gold);assert.equal(a.state.perfect,1);a.serve();assert.equal(a.state.perfect,1);a.next();assert.equal(a.state.day,1);a.exploreAt(0);assert.equal(a.state.familiar[0],1);assert.equal(a.state.today.loot.length,4);a.exploreAt(0);assert.equal(a.state.today.loot.length,4);a.next();assert.equal(a.state.day,2);a.render();assert.equal(JSON.parse(data['moonlamp-magic-shop-v1']).day,2);}
a.state=a.initial();a.selected=[];a.serve(true);assert.equal(a.state.today.reward.gold,0);assert.equal(a.state.today.reward.affinity,0);
console.log('PASS: 149 generated days, all tiers, 100 complete gameplay loops, duplicate-action guards, save, skip.');
