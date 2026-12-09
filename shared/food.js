/* Shared cooking plan for both apps: one dish, two portions.
   Item: [food key, his grams/units, her grams/units, note]. 0 = not in that person's plate. */
(function(){
const F={
 moong:{n:'Moong dal (split, dry)',k:348,p:24},besan:{n:'Besan',k:387,p:22},soya:{n:'Soya chunks, dry',k:345,p:52},
 paneer:{n:'Paneer',k:265,p:18.3},curd:{n:'Curd',k:62,p:3.5},hung:{n:'Hung curd / plain Greek yogurt',k:100,p:9},
 milk:{n:'Milk, toned',k:59,p:3.1,u:'ml'},rice:{n:'Rice, raw',k:345,p:6.8},atta:{n:'Wheat atta',k:340,p:12},
 toor:{n:'Toor dal, dry',k:343,p:22},chana:{n:'Kabuli chana, dry',k:364,p:19},rajma:{n:'Rajma, dry',k:333,p:22},
 rchana:{n:'Roasted chana',k:369,p:20},poha:{n:'Poha (thick)',k:346,p:6.6},idli:{n:'Idli, medium',k:60,p:2,per:1,u:'pc'},
 peanut:{n:'Peanuts',k:567,p:26},almond:{n:'Almonds',k:579,p:21},dates:{n:'Dates',k:20,p:0.2,per:1,u:'pc'},
 makhana:{n:'Makhana (roasted)',k:347,p:9.7},oil:{n:'Oil or ghee',k:900,p:0},veg:{n:'Vegetables',k:40,p:2},
 salad:{n:'Cucumber / carrot',k:18,p:0.8},fruit:{n:'Fruit',k:55,p:1},bmilk:{n:'Buttermilk (300 ml)',k:55,p:3,per:1,u:'glass'},
 egg:{n:'Egg, whole',k:72,p:6.3,per:1,u:'pc'},ewhite:{n:'Egg white',k:17,p:3.6,per:1,u:'pc'},
 chicken:{n:'Chicken breast, raw',k:120,p:22.5},whey:{n:'Whey protein',k:400,p:80},
 chai:{n:'Tea or coffee, 50 ml milk, no sugar',k:32,p:1.6,per:1,u:'cup'},chai2:{n:'Tea or coffee, 100 ml milk, no sugar',k:62,p:3.1,per:1,u:'cup'}};

/* household measures */
const HH={rice:[200,'cup'],moong:[200,'cup'],toor:[200,'cup'],rajma:[190,'cup'],chana:[190,'cup'],poha:[75,'cup'],soya:[50,'cup'],curd:[200,'cup'],hung:[240,'cup'],veg:[100,'cup'],salad:[100,'cup'],makhana:[12,'cup'],besan:[10,'tbsp'],rchana:[10,'tbsp'],peanut:[10,'tbsp'],oil:[5,'tsp']};
const FR=[[0,''],[0.25,'¼'],[1/3,'⅓'],[0.5,'½'],[2/3,'⅔'],[0.75,'¾'],[1,'']];
const frac=v=>{const w=Math.floor(v+1e-9),d=v-w;let b=FR[0];for(const x of FR)if(Math.abs(x[0]-d)<Math.abs(b[0]-d))b=x;const W=b[0]===1?w+1:w;return ((W?W:'')+b[1])||'0'};
function hh(k,q){
  if(!q)return '';
  if(k==='atta'){const n=Math.round(q/25*2)/2;return '≈ '+frac(n)+' phulka'}
  if(k==='paneer')return '≈ '+Math.round(q/7)+' cubes';
  if(k==='almond')return '≈ '+Math.round(q/1.2)+' almonds';
  if(k==='fruit')return q>=150?'1 apple, orange or guava':'1 small fruit or 1 cup papaya';
  if(k==='whey')return Math.round(q/30*10)/10+' scoop';
  const h=HH[k];if(!h)return '';
  const v=q/h[0];
  if(h[1]==='cup'){if(v<0.2&&k!=='veg'&&k!=='salad')return '≈ '+Math.max(1,Math.round(q/12))+' tbsp';return '≈ '+frac(v)+' cup'}
  const n=Math.round(v*2)/2;return '≈ '+(n%1?frac(n):n)+' '+h[1];
}

/* slots in the day */
const SLOTS=[
 {id:'bf',t:'10:15 am',n:'Breakfast after gym',c:'var(--c1)',cook:1},
 {id:'s1',t:'4:30 pm',n:'Office snack 1',c:'var(--c2)'},
 {id:'s2',t:'7:30 pm',n:'Office snack 2',c:'var(--c3)'},
 {id:'dn',t:'11:15 pm',n:'Dinner at home',c:'var(--c4)',cook:1}];

const R={
bf:{
 A:{n:'Moong dal chilla with paneer + curd',i:[['moong',80,60,'soaked overnight'],['paneer',70,50,'grated, as filling'],['veg',60,60,'tomato, capsicum, coriander'],['oil',7,5,'for the pan'],['hung',150,0,'his: hung curd for protein'],['curd',0,150,'on the side']],
   s:['Night before: soak the moong (both portions together) in water.','Morning: drain, grind with 1 inch ginger, 1 green chilli, salt and a little water to a thick batter.','Spread a ladle thin on a hot tawa, ½ tsp oil, sprinkle paneer and vegetables, cook 2 min per side.','Him: 3 chillas. Her: 2 chillas.']},
 B:{n:'Paneer bhurji + phulka + curd',i:[['paneer',110,70,'crumbled'],['veg',100,100,'tomato, capsicum, peas'],['oil',7,5,''],['atta',50,60,''],['curd',150,120,'']],
   s:['Heat oil, add jeera, ginger and chopped vegetables; cook 4 min.','Add turmeric, chilli powder, salt, then the crumbled paneer; stir 3 min. Finish with coriander.','Phulka: 25 g atta each, no ghee on top.']},
 C:{n:'Idli, sambar + curd',i:[['idli',4,4,'ready batter is fine'],['toor',40,30,'in the sambar'],['veg',100,100,'drumstick, pumpkin, carrot'],['oil',5,5,'tempering'],['hung',150,0,''],['curd',0,150,'']],
   s:['Pressure-cook toor dal 3 whistles. Boil vegetables with tamarind, salt and sambar powder, add the dal.','Temper mustard, curry leaves and hing in the oil.','Steam idlis 10–12 min.','Light-protein day: a good day for his whey scoop.']},
 D:{n:'Poha with peanuts and steamed sprouts + curd',i:[['poha',60,60,''],['peanut',15,20,'roasted'],['moong',40,30,'sprouted, then steamed'],['veg',80,80,'peas, carrot, capsicum'],['oil',5,5,''],['hung',150,0,''],['curd',0,150,'']],
   s:['Rinse poha and drain. Steam the sprouts 5 min (never raw for her).','Temper mustard, curry leaves and green chilli, add vegetables 3 min, then poha, turmeric, salt, sprouts and peanuts.','Squeeze lemon on top: the vitamin C helps her absorb iron.']},
 E:{nv:1,n:'Egg bhurji + phulka + curd',i:[['egg',3,2,'his: plus 2 whites; hers: cooked firm'],['ewhite',2,0,''],['veg',80,80,'tomato, onion, capsicum'],['oil',5,5,''],['atta',50,50,''],['curd',100,120,'']],
   s:['Beat eggs with salt and turmeric. Cook vegetables 3 min, add eggs, stir until fully set: no runny egg for her.','If she prefers no egg, make her portion with 60 g paneer instead.']}},
s1:{
 A:{n:'Roasted chana, peanuts + cucumber',i:[['rchana',50,30,''],['peanut',10,10,''],['salad',150,100,'cucumber and carrot sticks'],['dates',0,2,'']],
   s:['Pack in a dry box. Add chaat masala and lemon to the cucumber.']},
 B:{n:'Greek yogurt or hung curd + fruit',i:[['hung',200,150,'plain, no added sugar'],['fruit',100,150,'']],
   s:['Buy plain Greek yogurt cups, or hang curd overnight in a cloth (300 g curd gives about 150 g).']},
 C:{n:'Paneer chaat',i:[['paneer',100,50,'cubed, pan-tossed 2 min'],['salad',150,100,'cucumber, tomato, onion'],['fruit',0,100,'']],
   s:['Toss paneer in a pan for 2 minutes so it is cooked through, then add chaat masala and lemon.']},
 D:{n:'Steamed sprouts chaat + buttermilk',i:[['moong',50,30,'sprouted, then steamed 5 min'],['veg',80,80,'tomato, cucumber, coriander'],['bmilk',1,1,'carry in a bottle']],
   s:['Steam the sprouts in the morning with the breakfast. Mix with vegetables, salt, lemon.']}},
s2:{
 A:{n:'Fruit + cucumber',i:[['fruit',150,150,''],['salad',150,0,''],['milk',0,200,'her: 1 small tetra pack'],['almond',0,10,'']],
   s:['Him: keep this light. Her: needs the milk and almonds too, as dinner is late.']},
 B:{n:'Buttermilk + cucumber',i:[['bmilk',1,1,''],['salad',200,100,''],['makhana',0,25,'roasted, no sugar'],['fruit',0,100,'']],
   s:['Roast makhana in a dry pan 5 min with a pinch of salt and pepper; keeps for a week.']},
 C:{n:'Mini idli with chutney',i:[['idli',0,2,'from the morning batch'],['peanut',0,10,'as chutney'],['curd',0,100,''],['fruit',100,0,''],['salad',100,0,'']],
   s:['Her: pack 2 idlis from the morning with peanut chutney and curd. Him: just fruit and cucumber.']}},
dn:{
 A:{n:'Moong dal khichdi + curd + salad',i:[['rice',40,45,''],['moong',60,45,'split yellow'],['veg',150,150,'carrot, beans, peas, spinach'],['oil',5,5,'ghee'],['hung',150,0,'his: hung curd for protein'],['curd',0,150,''],['salad',100,100,'']],
   s:['Morning: wash rice and dal together. Night: pressure-cook with vegetables, turmeric, salt and 4× water, 3 whistles (15 min).','Temper ghee with jeera and hing. The gentlest dinner for a late night.']},
 B:{n:'Soya chunk curry + phulka + curd',i:[['soya',50,25,'dry weight'],['veg',150,150,'tomato gravy, peas, capsicum'],['oil',7,5,''],['atta',60,50,''],['curd',100,100,'']],
   s:['Morning: boil soya 5 min, squeeze out water, cook in a tomato gravy; keep in the fridge.','Night: reheat until bubbling, make fresh phulka.','Soya for her 2–3 times a week is fine; khichdi or dal on other nights.']},
 C:{n:'Rajma or chole + rice + curd',i:[['rajma',60,40,'or kabuli chana, same weight'],['rice',45,50,''],['veg',150,150,'salad + gravy vegetables'],['oil',5,5,''],['hung',150,0,''],['curd',0,150,'']],
   s:['Soak overnight, pressure-cook 5–6 whistles in the morning, make the gravy, refrigerate.','Night: reheat and cook rice. Rice cooker set at 10:45 pm saves time.','Her portion is smaller late at night if it causes gas or heartburn.']},
 D:{n:'Sambar rice, poriyal + paneer',i:[['rice',50,50,''],['toor',35,30,'in the sambar'],['veg',200,200,'beans or cabbage poriyal'],['oil',5,5,''],['paneer',80,50,'pan-tossed or in the poriyal'],['curd',100,100,'']],
   s:['Make extra sambar with breakfast idli days and keep half for dinner.','Poriyal: mustard, urad dal, curry leaves, chopped beans, salt, 8 min, grated coconut (1 tsp) on top.']},
 E:{nv:1,n:'One gravy, two pans: chicken for him, paneer for her',i:[['chicken',150,0,'boneless, raw weight'],['paneer',0,60,''],['veg',150,150,'onion-tomato gravy + salad'],['oil',7,5,''],['atta',50,50,''],['curd',100,100,'']],
   s:['Make one onion-tomato-ginger-garlic masala and split it into two pans.','His pan: chicken pieces, 15 min covered until no pink inside. Her pan: paneer, 3 min.','Weigh chicken raw; it loses about a quarter of its weight when cooked.']}}};

/* small daily extras */
const EXTRA={
 pre:{R:{n:'Before gym: black coffee or tea, no sugar',i:[['chai',1,0,'50 ml milk is fine']]},W:{n:'Before her walk: tea or coffee + a small bite',i:[['chai2',0,1,'1 cup only (caffeine)'],['dates',0,2,''],['almond',0,7,'soaked']]}},
 whey:{n:'Whey after gym (optional)',i:[['whey',30,0,'in 250 ml water']]},
 night:{R:{n:'Fruit after dinner (if hungry)',i:[['fruit',100,0,'']]},W:{n:'Fruit or warm milk before bed',i:[['fruit',0,100,''],['milk',0,150,'skip if heartburn']]}}};

const kp=(k,q)=>{const f=F[k],per=f.per||100;return[f.k*q/per,f.p*q/per]};
const who=w=>w==='R'?1:2;
function itemsFor(o,w){return o.i.filter(it=>it[who(w)]>0).map(it=>({k:it[0],q:it[who(w)],note:it[3]}))}
function totalFor(o,w){return itemsFor(o,w).reduce((a,it)=>{const[x,y]=kp(it.k,it.q);return[a[0]+x,a[1]+y]},[0,0])}
function cookBoth(o){return o.i.filter(it=>it[1]+it[2]>0).map(it=>({k:it[0],R:it[1],W:it[2],t:it[1]+it[2]}))}
function amt(k,q){const u=F[k].u||'g';return u==='pc'?q+' pc':u==='glass'?q+' glass':u==='cup'?q+' cup':q+' '+u}
const MALA_END='2027-01-06';
function opts(slot,d,showNV){return Object.keys(R[slot]).filter(L=>!R[slot][L].nv||d>MALA_END||showNV)}
function defOpt(slot,d){const a=Object.keys(R[slot]).filter(L=>!R[slot][L].nv||d>MALA_END);const[y,m,dd]=d.split('-').map(Number);const n=Math.round((new Date(y,m-1,dd)-new Date(2026,11,7))/864e5);return a[((n%a.length)+a.length)%a.length]}

window.FOOD={F,HH,hh,SLOTS,R,EXTRA,kp,itemsFor,totalFor,cookBoth,amt,opts,defOpt,MALA_END};
})();
