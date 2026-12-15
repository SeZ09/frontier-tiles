// Everything that makes an era feel different lives here. One era = one game cycle = one map (same position in MAPS).
// To add an era: add an entry to ERAS, a map to MAPS, and one more [name, icon] pair to every upgrade and card.
{
const I=s=>`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">${s}</svg>`;
const p=(d,f,s='')=>`<path d="${d}" fill="${f}" ${s}/>`,c=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,r=(x,y,w,h,f,q=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
const line=(d,s,w=4)=>p(d,'none',`stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);

/* Governments. Yours: rule text plus numbers (hit, lose, time) and flags. def: what makes their land annoying when THEY own it.
   rival: the government that hates yours. Its land breaks out in revolt more often, and it always holds the last capital. */
window.ERAS=[
 {/* hits: right answers the first and the last land need */
  name:'Prehistoric',font:'"Caveat Brush"',css:'stone',hits:[8,5.5],tempo:104,seconds:8,
  skin:{land:[[150,168,88],[172,178,100],[178,150,92]],me:[214,88,44],sea:'#2f7f78',wave:'#4d9a90',shore:'#6bb5a4',cliff:'#5d4630',ink:'#2e1c10'},
  attack:'mob',govTitle:'Choose your tribe',
  govs:[
   {id:'hunt',n:'Hunters',rule:'Every 4th right answer in a row hits double',minus:'Mistakes cost 10% more',lose:1.1,combo:4,rival:'gather',def:{lose:1.2,t:'Fierce: mistakes cost more'},
    i:I(line('M10 40L34 12','#8a5a2c',5)+p('M29 14L42 4 38 20Z','#cfd6d2')+line('M38 40L14 12','#8a5a2c',5)+p('M19 14L6 4 10 20Z','#aab4af'))},
   {id:'gather',n:'Gatherers',rule:'Your first mistake on every land is free',minus:'Hits are 10% weaker',hit:.9,free:1,rival:'shaman',def:{hp:1,t:'Well fed: takes 1 more hit'},
    i:I(c(17,18,8,'#c2334a')+c(30,17,8,'#d94a5f')+c(24,12,7,'#b32540')+p('M5 22h38l-6 21H11z','#b98550')+line('M8 29h32M10 36h28','#8a5a30',3))},
   {id:'shaman',n:'Shamans',rule:'Start with a card, and casting is easier',minus:'1 second less to think',time:-1,ease:1,card:1,rival:'hunt',def:{time:-1,t:'Spooky: 1 second less'},
    i:I(p('M24 4C38 4 41 14 39 26 37 38 30 45 24 45S11 38 9 26C7 14 10 4 24 4z','#e6c27a')+c(17,21,4.5,'#2e1c10')+c(31,21,4.5,'#2e1c10')+p('M16 33h16l-3 5H19z','#2e1c10')+line('M12 12l6 3M36 12l-6 3M24 8v8','#d4512c',3.5))}]},
 {name:'Modern',font:'"Russo One"',css:'modern',hits:[6,3.5],tempo:122,seconds:8,
  skin:{land:[[172,190,216],[232,212,160],[186,204,176],[208,186,214]],me:[238,52,68],sea:'#1c5f8c',wave:'#34769f',shore:'#5aa0c4',cliff:'#767d84',ink:'#10212e'},
  attack:'tanks',govTitle:'Choose your government',
  govs:[
   {id:'demo',n:'Democracy',rule:'Every 8th answer is a vote: double hit or double loss',minus:'You cannot skip a vote',vote:8,rival:'army',def:{hp:1,t:'United: takes 1 more hit'},
    i:I(r(6,22,36,21,'#3f7fb0',2)+r(6,22,36,6,'#2b5f88',2)+r(16,23,16,3,'#10212e',1)+p('M18 5h14v18H18z','#fff')+line('M21 13l3 4 6-8','#128a5b',3.5))},
   {id:'army',n:'Military rule',rule:'Hits are 15% stronger',minus:'Mistakes cost 15% more',hit:1.15,lose:1.15,rival:'tech',def:{lose:1.2,t:'Armed: mistakes cost more'},
    i:I(p('M5 31C5 14 14 7 24 7s19 7 19 24z','#5f7350')+p('M28 7c10 2 15 9 15 24H32z','#4a5c3e')+r(2,30,44,6,'#3c4b32',3)+p('M24 13l2.6 5.4 6 .8-4.400 4.200 1.100 6-5.300-2.900-5.300 2.900 1.100-6-4.400-4.200 6-.8z','#ffcf33'))},
   {id:'tech',n:'Technocracy',rule:'Swap one question on every land',minus:'Mistakes cost 10% more',lose:1.1,swap:1,rival:'demo',def:{time:-1,t:'Clever: 1 second less'},
    i:I([0,45,90,135].map(a=>`<rect x="20" y="3" width="8" height="42" rx="2" fill="#6c7c83" transform="rotate(${a} 24 24)"/>`).join('')+c(24,24,14,'#8fa0a6')+c(24,24,7,'#1c5f8c')+c(24,24,3,'#ffcf33'))}]}
];

/* One permanent upgrade after each finished era. The level stays, the name and picture change. */
window.POWERS={
 force:{max:4,d:'Hits are 10% stronger, forever',e:[
  ['Bigger clubs',I(p('M10 40 L27 19 L32 23 L15 44Z','#8a5a2c')+p('M24 19 C25 5 40 2 43 10 C46 20 37 27 31 25Z','#b57a3f')+p('M31 8l4-4 1 6zM40 15l6 0-4 5zM27 14l-5-3 6-2z','#f3ead2'))],
  ['Heavier tanks',I(r(4,30,40,12,'#2d3a3f',6)+[11,20,29,38].map(x=>c(x,36,3.5,'#8fa0a6')).join('')+p('M7 30 L12 21 H37 L42 30Z','#c7313f')+p('M16 21 L19 13 H31 L33 21Z','#e8303f')+r(30,14,16,4,'#8c1f2a',1))]]},
 time:{max:4,d:'1 more second to think, forever',e:[
  ['Longer fires',I(p('M8 40l30-8 2 5-30 8zM40 40L10 32l-2 5 30 8z','#7a4a25')+p('M24 4c3 9 13 12 11 23-1 7-6 9-11 9s-11-3-11-10c0-6 5-8 6-13 3 2 4 4 4 7 3-5 2-10 1-16z','#f0792c')+p('M24 19c2 5 6 6 5 11-1 4-3 5-5 5s-6-1-6-5c0-3 4-5 6-11z','#ffd45e'))],
  ['Night shift',I(c(24,19,15,'#ffcf33')+p('M18 18l4 5 2-6 2 6 4-5-2 14h-8z','#fff6cf')+r(17,32,14,4,'#8fa0a6',1)+r(18,37,12,4,'#6c7c83',1)+r(21,42,6,3,'#4a575d',1))]]},
 guard:{max:4,d:'Mistakes cost 10% less, forever',e:[
  ['Wooden stakes',I([5,15,25,35].map(x=>p(`M${x} 43V14l4-9 4 9v29z`,'#9a6636')+p(`M${x+5} 43V7l3 7v29z`,'#774a24')).join('')+r(2,24,44,5,'#d3a868',2))],
  ['Bunkers',I(p('M4 40c0-18 9-26 20-26s20 8 20 26z','#9aa5aa')+p('M28 14c10 2 16 10 16 26H32z','#7a868c')+r(13,25,22,6,'#1b2a32',2)+r(2,39,44,5,'#5d686d',1))]]}
};

/* One-time cards. cast: which casting game (see CASTS in index.html).
   aim: where it can be used. 'open' = land you can attack, 'any' = any enemy land, none = works on you, no target.
   weak and full: how strong it is in each era. For land cards that is the share of a whole land it takes. */
const pc=v=>Math.round(v*100)+'%';
window.CARDS={
 strike:{cast:'mash',aim:'open',weak:[.12,.2],full:[.22,.38],near:[0,.1],d:(v,e)=>`Takes ${pc(v)} of a land`+(e?' and shakes its neighbours':''),e:[
  ['Mammoth charge',I(p('M6 40V24C6 12 15 7 26 8c11 0 16 7 16 17v8h-5v-6l-4 2v11h-7v-8H14v8z','#7d5234')+p('M26 8c11 0 16 7 16 17v8h-5v-6c-6-1-11-8-11-19z','#63402a')+p('M33 28c2 8 8 9 12 4-1 8-12 10-15-3z','#fff3d6')+c(35,19,2,'#1d120b')),'Wake the herd!','Tap!'],
  ['Air strike',I(p('M24 3l4 14 17 12v5l-17-5-1 9 6 4v3l-9-2-9 2v-3l6-4-1-9-17 5v-5l17-12z','#dfe6ea')+p('M24 3l4 14 17 12v5l-17-5-1 9 6 4v3l-9-2z','#a9b6bd')+c(24,16,2.6,'#1c5f8c')),'Full throttle!','Tap!']]},
 spill:{cast:'hold',aim:'open',weak:[.06,.1],full:[.11,.18],d:v=>`Takes ${pc(v)} of 3 lands at once`,e:[
  ['Wildfire',I(p('M24 2c4 11 17 15 15 29-1 9-8 14-15 14S9 40 9 31c0-8 7-11 8-18 4 3 5 6 5 10 4-7 3-13 2-21z','#e8552a')+p('M24 20c3 7 9 8 8 15-1 6-4 8-8 8s-9-2-9-8c0-5 6-7 9-15z','#ffcb45')),'Feed the flames!','Hold'],
  ['Rocket rain',I([[6,14],[19,4],[32,16]].map(([x,y])=>p(`M${x} ${y}h10v17l-5 8-5-8z`,'#e9eef1')+p(`M${x+5} ${y}h5v17l-5 8z`,'#b4c0c7')+p(`M${x} ${y+17}h10l-5 8z`,'#e8303f')).join('')+line('M3 45h42','#f0792c',4)),'Charge the launchers!','Hold']]},
 land:{cast:'aim',aim:'any',weak:[.1,.16],full:[.2,.32],d:v=>`Takes ${pc(v)} of ANY land, even far away`,e:[
  ['Raft raid',I(p('M4 32h40l-5 9H9z','#8a5a2c')+line('M6 35h36','#5d3a1b',3)+line('M24 32V6','#5d3a1b',4)+p('M26 7c12 3 15 12 14 20H26z','#f3ead2')+p('M22 10C14 13 10 20 10 27h12z','#d4512c')),'Steer ashore!','Land!'],
  ['Paratroopers',I(p('M4 20C4 9 13 3 24 3s20 6 20 17z','#e8303f')+p('M17 20c0-9 3-15 7-17 4 2 7 8 7 17z','#fff')+line('M5 20l17 15M43 20L26 35M17 20l6 15M31 20l-6 15','#10212e',1.6)+c(24,35,4,'#e6c27a')+r(19,38,10,8,'#5f7350',2)),'Hit the drop zone!','Drop!']]},
 spy:{cast:'recall',weak:[2,3],full:[4,6],d:v=>`Removes a wrong answer from ${v} questions`,e:[
  ['Wise elder',I(p('M10 46c0-14 6-19 14-19s14 5 14 19z','#7a5a8c')+c(24,17,10,'#e6b98a')+p('M14 19c0 13 4 19 10 22 6-3 10-9 10-22-3 5-17 5-20 0z','#f3ead2')+c(20,16,1.6,'#2e1c10')+c(28,16,1.6,'#2e1c10')+line('M42 46V14','#5d3a1b',3)+c(42,11,4,'#f0b33a')),'Copy the signs!',''],
  ['Spy satellite',I(r(1,17,13,14,'#1c5f8c',1)+r(34,17,13,14,'#1c5f8c',1)+line('M7 17v14M41 17v14','#8fd0ee',2)+r(16,14,16,20,'#dfe6ea',3)+r(25,14,7,20,'#a9b6bd',3)+c(24,24,5,'#e8303f')+c(24,24,2,'#fff')+line('M24 34v7M17 44c4-4 10-4 14 0','#8fa0a6',3)),'Copy the code!','']]},
 trap:{cast:'mash',weak:[1,1],full:[2,2],bite:[.6,1],d:v=>`Your next ${v>1?v+' mistakes hit':'mistake hits'} the enemy instead`,e:[
  ['Pit trap',I(p('M2 26h44l-6 18H8z','#5d4630')+p('M8 27h32l-5 14H13z','#22150c')+[13,20,27].map(x=>p(`M${x} 41l3.500-12 3.500 12z`,'#d3a868')).join('')+line('M3 25l14-6M45 25l-12-7M18 24l13-5','#6f8f3a',4)),'Dig, dig, dig!','Dig!'],
  ['Minefield',I([0,45,90,135].map(a=>`<rect x="21.500" y="4" width="5" height="40" rx="2" fill="#10212e" transform="rotate(${a} 24 24)"/>`).join('')+c(24,24,14,'#3a4a52')+c(20,20,4,'#6c7c83')+c(24,24,5,'#e8303f')),'Bury the mines!','Dig!']]},
 shield:{cast:'catch',weak:[1,2],full:[2,3],d:v=>`Blocks your next ${v>1?v+' mistakes':'mistake'}`,e:[
  ['Hide shield',I(p('M24 3C36 3 42 13 41 24 40 36 33 45 24 45S8 36 7 24C6 13 12 3 24 3z','#a8693a')+p('M24 3C36 3 42 13 41 24 40 36 33 45 24 45z','#8a5129')+line('M15 14l18 20M33 14L15 34','#f3ead2')+c(24,24,5,'#f0792c')),'Smash the falling rocks!',''],
  ['Missile dome',I(p('M4 36a20 20 0 0 1 40 0z','#8fd0ee','opacity=".75"')+line('M4 36a20 20 0 0 1 40 0','#1c5f8c',3)+r(12,26,7,10,'#10212e')+r(21,21,8,15,'#e8303f')+r(31,28,6,8,'#10212e')+r(2,36,44,5,'#5d686d',1)+p('M36 4l5 2-9 9-2-1z','#f0792c')),'Shoot down the missiles!','']]},
 freeze:{cast:'hold',weak:[2,3],full:[4,6],d:v=>`Stops every clock for ${v} questions`,e:[
  ['Ice age',I([0,60,120].map(a=>`<g transform="rotate(${a} 24 24)"><rect x="22" y="3" width="4" height="42" rx="2" fill="#5fb3d6"/><path d="M24 12l-6-5M24 12l6-5M24 36l-6 5M24 36l6 5" stroke="#5fb3d6" stroke-width="3.500" stroke-linecap="round"/></g>`).join('')+c(24,24,5,'#dff4fb')),'Blow the cold wind!','Hold'],
  ['Blackout',I(c(24,24,20,'#10212e')+p('M27 5L12 27h10l-3 16 17-23H25z','#ffcf33')+line('M7 7l34 34','#e8303f',5)),'Overload the grid!','Hold']]}
};
}
