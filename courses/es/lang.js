// Spanish versions of the language-dependent parts of the game engine.
// courses/build.mjs replaces each declaration of the same name in game/index.html with the one here.
const READY=3; // finished villages; the others show "under construction"
const GOAL=600; // words in the finished villages
const LOTNAME={haus:'Casa',markt:'Mercado',natur:'Parque',hof:'Granja',schule:'Escuela',laden:'Tienda',praxis:'Clínica',platz:'Plaza'};
const ROLE={haus:['Vecina','Vecino'],markt:['Vendedora','Vendedor'],natur:['Jardinera','Jardinero'],hof:['Granjera','Granjero'],schule:['Profesora','Profesor'],laden:['Dependienta','Dependiente'],praxis:['Doctora','Doctor'],platz:['Viajera','Viajero'],band:['Caminante','Caminante']};
const NAMES_F=['Ana','Lucía','Elena','María','Sofía','Carmen','Clara','Lola','Marta','Inés','Emma','Paula','Julia','Rosa','Nora','Teresa','Irene','Luisa','Eva','Pilar'];
const NAMES_M=['Pablo','Emilio','Carlos','Félix','Tomás','Óscar','Mateo','Diego','Luis','Leo','Hugo','Javier','Antonio','Marcos','Andrés','Raúl','Bruno','Lucas','Jorge','Miguel'];
// Soy la alcaldesa Alma, but: Soy Ana
const dName=(n,cap)=>{const x=n.name;const a=/^(Alcaldesa|Entrenadora|Abuela) /.test(x)?'la ':/^(Cartero|Vigilante|Granjero) /.test(x)?'el ':'';return a?(cap?a[0].toUpperCase()+a.slice(1):a)+x[0].toLowerCase()+x.slice(1):x};
const IND={el:'un',la:'una'},ACC={el:'el',la:'la'};
const LS='wortwelt.es.v1';
const SKN={r:['Leer','Read: what does the word mean?'],h:['Oír','Hear: what does the spoken word mean?'],w:['Escribir','Write: type the Spanish word (nouns with el/la)'],c:['Entender','Understand: what does a new sentence with the word mean?'],u:['Usar','Use: build or complete a sentence with the word']};

/* ---- word forms: every noun, verb, adjective and pronoun form points back to its dictionary word ---- */
const ALIASW={el:'el, la',la:'el, la',los:'el, la',las:'el, la',un:'un, una',una:'un, una',al:'a',del:'de'};
const ADJ_ALT=window.ADJX;
const adj4=window.ADJF;
const FEM=window.FEMF;
let FTAB=null,PARTS=null;
const vKey=w=>String(w.base||w.de).toLowerCase().replace(/([aeií]r)se$/,'$1');
const isVerb=w=>!w.art&&/^to /.test(w.en)&&/[aeií]r(se)?$/.test(w.base);
// forms a learner of the present tense meets; past and other tenses are listed too, so that hovering finds the word
function buildForms(){if(FTAB)return;FTAB={all:new Map(),now:new Map(),past:new Map()};PARTS=new Map();
  const put=(M,f,w)=>{f=String(f).toLowerCase();if(!f||/\s/.test(f))return;if(!M.has(f))M.set(f,[]);const a=M.get(f);if(!a.includes(w))a.push(w)};
  const both=(f,w)=>{put(FTAB.all,f,w);put(FTAB.now,f,w)};
  for(const w of WORDS){const b=vKey(w);
    if(/\s/.test(b)&&!b.includes(',')){for(const p of b.split(/\s+/)){if(!PARTS.has(p))PARTS.set(p,[]);PARTS.get(p).push(w)}continue}
    for(const p of w.de.split(/\s*,\s*/))both(p.replace(/^(el|la)\s+/,''),w);both(b,w);
    if(w.art&&w.pl)both(w.pl.replace(/^(los|las)\s+/,''),w);
    if(window.ADJ4&&window.ADJ4.has(b)){adj4(b).forEach(f=>both(f,w));(ADJ_ALT[b]||[]).forEach(f=>both(f,w))}
    (FEM[b]||[]).forEach(f=>both(f,w));
    if(isVerb(w)){const c=window.ES_VERB(b);if(c){both(w.base,w);c.pres.forEach(f=>both(f,w));c.pret.forEach(f=>put(FTAB.past,f,w));[c.pret,c.impf,c.fut,c.cond,c.subj,[c.part,c.ger,c.imp]].flat().forEach(f=>put(FTAB.all,f,w))}}
    if(PRO[b])for(const r of PRO[b])for(const f of r[4]||[])both(f,w);
    if(ARTT[w.de]||ARTT[b])for(const row of ARTT[w.de]||ARTT[b])row.forEach(f=>both(f,w))}
  if(BY['a'])both('al',BY['a']);if(BY['de'])both('del',BY['de'])}
const formMap=()=>{buildForms();return FTAB.all};
// verte = ver + te, dámelo = da + me + lo: cut the little words off the end
const noAcc=s=>s.normalize('NFD').replace(/[\u0300\u0301]/g,'').normalize('NFC').replace(/n\u0303/g,'ñ');
function clitic(l){const m=/^(.*?(?:[aeiíáé]r|ndo|[aeiou]))((?:me|te|se|nos|lo|la|los|las|le|les){1,2})$/.exec(l);if(!m||m[1].length<2)return null;
  const M=formMap(),s=m[1],c=[s,s.replace('á','a').replace('é','e').replace('í','i').replace('ó','o')];for(const x of c)if((M.get(x)||[]).some(isVerb))return {v:x,c:m[2].match(/nos|los|las|les|me|te|se|lo|la|le/g)};return null}
function tokW(tok){const l=tok.toLowerCase();if(TOKW.has(l))return TOKW.get(l);let r=(formMap().get(l)||[]).slice();
  if(!r.length){const c=clitic(l);if(c)r=(formMap().get(c.v)||[]).filter(isVerb)}
  const own=w=>w.de.toLowerCase().split(/\s*,\s*/).includes(l)||String(w.base).toLowerCase()===l?0:1,now=w=>(FTAB.now.get(l)||[]).includes(w)?0:1;
  r.sort((a,b)=>own(a)-own(b)||now(a)-now(b)||a.rank-b.rank);const al=ALIASW[l]&&BY[ALIASW[l]];if(al)r=[al,...r.filter(x=>x!==al)];TOKW.set(l,r);return r}
const sepList=()=>[];
function sepI(){return null}
const sepW2=()=>new Map();
const sepP=()=>null;
const sepW=()=>new Map();
const lowSet=()=>new Set();
function tokIn(t){return tokW(t)}
function wSpans(text,w){if(/\s/.test(w.base)&&!w.base.includes(',')){const j=findWord(text,w.base);return j<0?[]:[[j,j+w.base.length]]}
  const out=[];const re=/\p{L}+/gu;let m;while((m=re.exec(text))){if(tokIn(m[0]).slice(0,2).includes(w))out.push([m.index,m.index+m[0].length])}return out}
// the past tense (hablé, fui) counts as known once its grammar lesson is done: lesson 8 for regular verbs, 9 for irregular ones
const pastIrr=w=>!!window.ES_IRR[vKey(w)]?.r&&!/^(leer|creer|oír|caer|reír|dormir|morir|pedir|seguir|servir|sentir|jugar|empezar|preferir|elegir|vestir|repetir)$/.test(vKey(w));
const pastOn=w=>gDone(pastIrr(w)?8:7);
function knownForm(tok){const l=tok.toLowerCase();const g=mgdKnown(l);if(g!==null)return g;
  if((FTAB?FTAB:(buildForms(),FTAB)).now.get(l)?.some(w=>known(w.k)))return true;if(PARTS.get(l)?.some(w=>known(w.k)))return true;
  if(FTAB.past.get(l)?.some(w=>known(w.k)&&pastOn(w)))return true;
  const c=clitic(l);return !!c&&knownForm(c.v)&&c.c.every(x=>knownForm(x))}
const wordForms=()=>{if(WFMAP)return WFMAP;WFMAP=new Map();for(const l of formMap().keys())WFMAP.set(l,tokW(l)[0]);return WFMAP};
const SEPP=[];
function sepStems(){return []}
function eiStems(){return []}
function formWords(tok){return tokW(tok)}
function formWordsAll(tok){return tokW(tok).slice()}
const IRREG={};
const NOINF=new Set();
const SUF_ADJ=/^$/,SUF_VB=/^$/;
function glossOf(tok,start){const l=tok.toLowerCase();if(GFIX[l])return GFIX[l];const w=tokW(tok)[0];if(!w){const p=PARTS&&PARTS.get(l);return p?String(p[0].en).split(/\s*[;,\/]\s*/)[0]:''}return String(w.en).split(/\s*[;\/]\s*/)[0].replace(/\s*\([^)]*\)/g,'')}
const GFIX={cuándo:'when',días:'days',español:'Spanish',me:'me',te:'you',lo:'him / it',la:'the / her',los:'the / them',las:'the / them',le:'(to) him / her',les:'(to) them',nos:'us',mí:'me',ti:'you',se:'himself / herself',fui:'went / was',fuiste:'went / were',fue:'went / was',fuimos:'went / were',fueron:'went / were',gran:'great',conmigo:'with me',contigo:'with you',al:'to the',del:'of the',el:'the',un:'a',una:'a',es:'is',soy:'am',eres:'are',somos:'are',son:'are',estoy:'am',estás:'are',está:'is',estamos:'are',están:'are',tengo:'have',tienes:'have',tiene:'has',voy:'am going',vas:'are going',va:'is going',vamos:'are going / let’s go',van:'are going',esta:'this',esto:'this',estos:'these',estas:'these',mis:'my',tus:'your',sus:'his / her / their',sé:'know',quisiera:'would like'};
const PHR=[['buenos días','good morning'],['buenas tardes','good afternoon'],['buenas noches','good evening / good night'],['por favor','please'],['de nada','you’re welcome'],['hasta mañana','see you tomorrow'],['hasta luego','see you later'],['mucho gusto','nice to meet you'],['lo siento','I am sorry'],['a veces','sometimes'],['tal vez','maybe'],['otra vez','again'],['muchas gracias','thank you very much'],['me llamo','my name is'],['qué tal','how are things?']];
const UNK_OK=new Set(['a','español','días','hola','ok','eh','ah','oh','mmm','e','españa','méxico','madrid','argentina','colombia','perú','londres','inglaterra']);
const ES_NAMES=new Set('ana leo luis marta pablo sofía elena mateo lucía tomás diego rosa carmen julia hugo clara pepe alma sara gustavo helena nora emilio raúl villaluna mamá félix lucas javier eva óscar miguel marcos emma campoverde mercadal bruno antonio andrés jorge irene teresa pilar lola maría luisa inés paula ramón luna carlos'.split(' '));
const NAMES_FIX=ES_NAMES;
const NAMEW=ES_NAMES;
function keyOf(a,words){for(const w of words||[]){const sp=wSpans(a,w)[0];if(sp&&sp[1]-sp[0]>=2)return {i:sp[0],s:a.slice(sp[0],sp[1]),w}}
  const ms=[...a.matchAll(/\p{L}{3,}/gu)].sort((x,y)=>y[0].length-x[0].length);const m=ms[0];if(!m)return {i:0,s:a,w:null};const w=tokW(m[0])[0];return {i:m.index,s:m[0],w:w&&known(w.k)?w:null}}
const deSet=()=>{if(DEW)return DEW;DEW=new Set(formMap().keys());const add=t=>{for(const m of String(t||'').toLowerCase().matchAll(/\p{L}+/gu))DEW.add(m[0])};
  WORDS.forEach(w=>{add(w.de);add(w.ex)});try{Object.values(CONV).forEach(a=>a.forEach(e=>{add(e.q);add(e.a)}))}catch(e){}STORIES.forEach(st=>st.lines.forEach(l=>add(l[0])));WRITE.forEach(w=>add(w.model));return DEW};

/* ---- voices and listening ---- */
const FEM_V=/m[oó]nica|paulina|marisol|ang[eé]lica|francisca|isabela|soledad|sabina|helena|laura|elvira|dalia|paloma|ximena|elena|abril|larissa|renata|google espa|female|mujer|femenin/i;
const MAL_V=/jorge|juan|diego|carlos|enrique|pablo|ra[uú]l|[aá]lvaro|alonso|gerardo|liberto|cecilio|\bmale\b|hombre|masculin/i;
function vScore(v){const n=v.name||'';if(BAD_V.test(n))return -1;let s=10;
  if(/natural|neural|wavenet|studio/i.test(n))s+=60;else if(/online/i.test(n))s+=50;
  if(/premium/i.test(n))s+=55;else if(/enhanced|mejorad/i.test(n))s+=45;if(/google/i.test(n))s+=40;
  if(/^es[-_](MX|US|419)$/i.test(v.lang||''))s+=8;else if(/^es[-_]ES$/i.test(v.lang||''))s+=3;if(v.localService===false)s+=3;return s}
const EN2DE={see:'sí',sea:'sí',ola:'hola',see_:'sí',key:'quién',case:'casa'};
const norm=s=>noAcc(String(s).toLowerCase()).replace(/[.!?,…„“"«»¿¡'–-]/g,' ').replace(/\s+/g,' ').trim();
// sound-alike key: b = v, ll = y, z = s = soft c, silent h
const phon=s=>norm(s).replace(/ch/g,'X').replace(/ll/g,'y').replace(/qu(?=[ei])/g,'k').replace(/gu(?=[ei])/g,'G').replace(/g(?=[ei])/g,'j').replace(/G/g,'g').replace(/x/g,'j').replace(/c(?=[ei])/g,'s').replace(/c/g,'k').replace(/z/g,'s').replace(/h/g,'').replace(/v/g,'b').replace(/ñ/g,'ni').replace(/(.)\1+/g,'$1');

/* ---- tables on the word cards ---- */
const CONJ={};
const REFL=['me','te','se','nos','se'],refl=(w,a)=>/[aeií]rse$/.test(w.base)?a.map((f,i)=>REFL[i]+' '+f):a;
const cj5=w=>{const c=isVerb(w)&&window.ES_VERB(vKey(w));return c?refl(w,c.pres):null};
function conjOf(w){if(vKey(w)==='gustar')return null;const c=cj5(w);return c?c.slice(0,3):null}
const PERS=['yo','tú','él / ella / usted','nosotros','ellos / ustedes'];
const VEN={nacer:['I am born','you are born','he/she is born','we are born','they are born · you all are born'],costar:['I cost','you cost','it costs','we cost','they cost'],pasar:['I pass','you pass','he/she passes · it happens','we pass','they pass · you all pass'],llamar:['I call','you call','he/she calls','we call','they call · you all call'],deber:['I should','you should','he/she should','we should','they should · you all should'],ser:['I am','you are','he/she is · you are (polite)','we are','they are · you all are'],estar:['I am','you are','he/she is · you are (polite)','we are','they are · you all are'],tener:['I have','you have','he/she has','we have','they have · you all have'],ir:['I go','you go','he/she goes','we go · let’s go','they go · you all go'],poder:['I can','you can','he/she can','we can','they can · you all can']};
// irregular verbs: questions use a form only after its table was shown
const V6=Object.fromEntries(Object.entries(window.ES_IRR).filter(([b,x])=>x.p).map(([b,x])=>[b,x.p.split(' ')]));
const VX={ir:[['futuro','voy a comer · vas a venir · vamos a ver','I’m going to eat · you’re going to come · we’re going to see (ir + a + verb = future)',[]]],
  querer:[['cortés','quisiera un café','I would like a coffee (politer than quiero)',['quisiera']]],
  tener:[['obligación','tengo que ir · tienes que venir','I have to go · you have to come (tener que + verb)',[]]],
  llamar:[['mi nombre','me llamo · te llamas · se llama','my name is · your name is · his / her name is',['se']]],
  estar:[['ahora mismo','estoy comiendo · estás hablando','I am eating (right now) · you are talking',[]]],
  saber:[['muy común','no sé · no lo sé','I don’t know',[]]],
  gustar:[['una cosa','me gusta el café · te gusta · le gusta · nos gusta','I like coffee (word for word: coffee pleases me)',['gusta']],['varias cosas','me gustan los perros · te gustan','I like dogs (more than one thing: gustan)',['gustan']],['cortés','me gustaría un café','I would like a coffee',['gustaría']]]};
const PRO={yo:[['¿quién?','yo','I','Yo soy Ana. · Soy Ana.'],['a mí: objeto','me','me','¿Me ves?',['me']],['con para, de, a','mí','me','Es para mí.',['mí']],['con + yo','conmigo','with me','¿Vienes conmigo?',['conmigo']]],
  tú:[['¿quién?','tú','you','¿Tú eres Leo? · ¿Eres Leo?'],['a ti: objeto','te','you','Te veo.',['te']],['con para, de, a','ti','you','Es para ti.',['ti']],['con + tú','contigo','with you','Voy contigo.',['contigo']]],
  él:[['¿quién?','él','he','Él está aquí.'],['objeto','lo','him / it','Lo veo.',['lo']],['a él','le','(to) him','Le gusta el café.',['le']],['con para, de, con','él','him','Voy con él.']],
  ella:[['¿quién?','ella','she','Ella está aquí.'],['objeto','la','her / it','La veo.'],['a ella','le','(to) her','Le gusta el café.',['le']],['con para, de, con','ella','her','Es para ella.']],
  nosotros:[['¿quién?','nosotros · nosotras','we (nosotras: only women)','Nosotros somos amigos.',['nosotras']],['objeto','nos','us','Ella nos ve.',['nos']]],
  ustedes:[['¿quién?','ustedes','you all','¿Ustedes vienen?'],['objeto','los · las','you all','Los veo.'],['a ustedes','les','(to) you all','¿Les gusta?',['les']]],
  ellos:[['¿quién?','ellos · ellas','they (ellas: only women)','Ellos son amigos.',['ellas']],['objeto','los · las','them','Los veo.'],['a ellos','les','(to) them','Les gusta la casa.',['les']]],
  usted:[['¿quién?','usted','you (polite)','¿Cómo está usted?'],['objeto','lo · la','you (polite)','La veo mañana.'],['a usted','le','(to) you (polite)','¿Le gusta el café?',['le']]]};
const PRO3={};
const PRNOTE={yo:'Spanish usually drops yo: the verb ending already says who. Soy Ana = I am Ana. Use yo to stress it: Yo soy Ana, ¡él no!',tú:'tú is for friends, family and children. Strangers and officials: usted. The ending -s tells you it is tú: eres, tienes, hablas.',él:'él (with accent) = he. el (no accent) = the.',ella:'',nosotros:'',ustedes:'ustedes = you all. In Spain people say vosotros to friends; everywhere else ustedes is used for everyone.',ellos:'',usted:'usted takes the same verb form as he / she: usted es, usted tiene.'};
// [singular el-word, la-word], [plural el-words, la-words]
const ARTT={...Object.fromEntries([...window.ADJ4].map(b=>[b,[adj4(b).slice(0,2),adj4(b).slice(2)]])),'el, la':[['el','la'],['los','las']],'un, una':[['un','una'],['unos','unas']],ese:[['ese','esa'],['esos','esas'],['eso']],aquel:[['aquel','aquella'],['aquellos','aquellas'],['aquello']],este:[['este','esta'],['estos','estas'],['esto']],mi:[['mi','mi'],['mis','mis']],tu:[['tu','tu'],['tus','tus']],su:[['su','su'],['sus','sus']]};
const ARTE=[],DEME=[];
const ARTN={'el, la':'Every noun is an el-word or a la-word – learn them together. Plural: el → los, la → las. a + el = al, de + el = del. (el agua is a la-word that borrows el, because it starts with a strong a.)','un, una':'un with el-words, una with la-words. No plural needed: „Tengo libros“ = I have books.',este:'este with el-words, esta with la-words, estos / estas for more than one. esto = this (thing), when you don’t name it: ¿Qué es esto?',mi:'mi for one thing, mis for more than one – it does not matter whether it is an el-word or a la-word.',tu:'tu (no accent) = your. tú (with accent) = you. One thing: tu, more than one: tus.',su:'su can mean his, her, their or your (polite). More than one thing: sus.',
  bueno:'It copies the noun: el café es bueno, la comida es buena, los libros son buenos. Before an el-word it is short: un buen amigo.',mucho:'With a noun it copies the noun: mucho café, mucha agua, muchos libros, muchas casas. After a verb it never changes: Hablas mucho.',todo:'todo = everything · todos = everyone · toda la casa = the whole house · todos los libros = all the books.',ese:'ese = that (near you), este = this (near me). eso = that (thing), when you don’t name it: ¿Qué es eso?',nuestro:'nuestro padre, nuestra casa, nuestros hijos, nuestras cosas.',grande:'Same form with el and la. Before a noun it is short and means “great”: un gran amigo.',alguno:'Before an el-word it is short: algún día. alguna pregunta, algunos amigos.',ninguno:'Before an el-word it is short: ningún problema. ninguna idea. Only used for one: no plural needed.',primero:'el primer día (short before an el-word), la primera casa.',malo:'Es malo. Es mala. Before an el-word it is short: un mal día.','cuánto':'¿Cuánto pan? ¿Cuánta leche? ¿Cuántos huevos? ¿Cuántas horas?',poco:'poco pan, poca leche, pocos libros. un poco (de) = a little: un poco de agua.',otro:'otro libro, otra casa. Never „un otro“ – just otro café = another coffee.'};
const ARTQ=['uno (singular)','varios (plural)','sin nombre'];
const artRows=b=>ARTT[b];
const ARTW=new Set(Object.keys(ARTT));
const MEAN={ser:[['Soy Ana.','I am Ana.','ser = who or what somebody is'],['El café es bueno.','Coffee is good.','ser = what something is like'],['Estoy aquí. Estoy bien.','I am here. I am fine.','Careful: where and how somebody is → estar, not ser']],
  estar:[['Estoy en casa.','I am at home.','estar = where'],['¿Cómo estás? – Estoy bien.','How are you? – I’m fine.','estar = how somebody feels now'],['Ella es mi madre.','She is my mother.','Careful: who or what → ser, not estar']],
  no:[['No, gracias.','No, thank you.','no = no'],['No soy Leo.','I am not Leo.','no before the verb = not']],
  bien:[['Estoy bien.','I am fine.','bien = well: how somebody is or does something'],['El café es bueno.','The coffee is good.','bueno = good: describes a thing or a person'],['¡Bien!','Good! · Great!','']],
  gracias:[['¡Gracias! – De nada.','Thanks! – You’re welcome.','de nada (word for word: for nothing) is the answer to gracias'],['Muchas gracias.','Thank you very much.','']],
  ya:[['¿Ya vienes?','Are you coming already?','ya = already'],['¡Ya voy!','I’m coming now!','ya = right now'],['Ya no vivo aquí.','I don’t live here any more.','ya no = not any more']],
  querer:[['Quiero agua.','I want water.','querer + a thing = to want'],['Te quiero.','I love you.','querer + a person = to love']],
  'mañana':[['Vengo mañana.','I’m coming tomorrow.','mañana = tomorrow'],['Vengo en la mañana.','I’m coming in the morning.','la mañana = the morning']],
  de:[['el libro de Ana','Ana’s book','de = of: Spanish has no ’s'],['Soy de México.','I am from Mexico.','de = from'],['Es el libro del niño.','It’s the boy’s book.','de + el = del']],
  a:[['Voy a la escuela.','I’m going to school.','a = to'],['Voy al mercado.','I’m going to the market.','a + el = al'],['Veo a mi madre.','I see my mother.','Before a person who is seen, called, helped … Spanish adds a']],
  nada:[['No veo nada.','I don’t see anything.','Spanish says no twice: no + verb + nada'],['¡De nada!','You’re welcome!','']],
  que:[['Sé que estás aquí.','I know that you are here.','que = that – you can never leave it out'],['más que','more than','que = than'],['Tengo que ir.','I have to go.','tener que + verb = have to']],
  hay:[['Hay un perro.','There is a dog.','hay = there is'],['Hay dos perros.','There are two dogs.','hay = there are – it never changes'],['¿Hay café?','Is there any coffee?','']],
  llamar:[['Me llamo Ana.','My name is Ana.','llamarse (I call myself): me llamo, te llamas, se llama'],['Te llamo mañana.','I’ll call you tomorrow.','llamar = to call']],
  tomar:[['Tomo un café.','I’m having a coffee.','with drinks: to have, to drink'],['Tomo el autobús.','I take the bus.','tomar = to take. (In Spain people say coger for the bus.)']],
  llevar:[['Llevo a mi hijo a la escuela.','I take my son to school.','llevar = to take there'],['Lleva zapatos nuevos.','She’s wearing new shoes.','clothes: to wear'],['¿Me traes un café?','Can you bring me a coffee?','Careful: to bring here → traer']],
  conocer:[['Conozco a Ana.','I know Ana.','conocer = to know a person or a place'],['Sé que es tarde.','I know that it’s late.','Careful: to know a fact → saber']],
  pasar:[['¿Qué pasa?','What’s going on?',''],['Paso el día con mi familia.','I spend the day with my family.','with time: to spend']],
  volver:[['Vuelvo pronto.','I’ll be back soon.',''],['Vuelve a llamar.','He’s calling again.','volver a + verb = to do it again']],
  pedir:[['Pido un café.','I’m ordering a coffee.','pedir = to ask for something'],['Pregunto dónde está.','I ask where it is.','Careful: to ask a question → preguntar']],
  sentir:[['Lo siento.','I’m sorry.',''],['Siento frío.','I feel cold.','']],
  buscar:[['Busco a Ana.','I’m looking for Ana.','No word for “for” – just a before a person']],
  escuchar:[['Escucho música.','I’m listening to music.','No word for “to”']],
  deber:[['Debes dormir.','You should sleep.','deber + verb = should, must']],
  por:[['Gracias por la ayuda.','Thanks for the help.','por = because of, in return for'],['Voy por la calle.','I walk along the street.','por = through, along'],['Es para ti.','It’s for you.','Careful: meant for somebody → para']],
  tarde:[['Llego tarde.','I’m late.','tarde = late'],['¡Buenas tardes!','Good afternoon!','la tarde = the afternoon']],
  vez:[['una vez, dos veces','once, twice',''],['otra vez','again',''],['a veces','sometimes','']],
  tiempo:[['No tengo tiempo.','I have no time.',''],['Hace buen tiempo.','The weather is nice.','with hace: weather']],
  hora:[['¿Qué hora es? – Es la una.','What time is it? – It’s one o’clock.',''],['Son las tres.','It’s three o’clock.','son las + number, from two o’clock on']],
  hambre:[['Tengo hambre.','I’m hungry.','Spanish HAS hunger, thirst, cold, fear, sleepiness: tener'],['Tengo mucha hambre.','I’m very hungry.','']],
  calor:[['Tengo calor.','I’m hot.','a person: tener'],['Hace calor.','It’s hot.','the weather: hace']],
  razón:[['Tienes razón.','You’re right.','tener razón = to be right']],
  claro:[['¡Claro!','Of course!',''],['Está claro.','That’s clear.','']],
  juntos:[['Vivimos juntos.','We live together.','only women: juntas']],
  sobre:[['un libro sobre perros','a book about dogs','sobre = about'],['El libro está sobre la mesa.','The book is on the table.','sobre = on top of (you can also say en)']],
  todo:[['¡Todo bien!','All good!',''],['Todos están aquí.','Everyone is here.','todos = everyone']],
  creer:[['Creo que sí.','I think so.',''],['Creo que no.','I don’t think so.','']],
  este:[['¿Qué es esto?','What is this?','esto = this thing, no name given'],['Este hombre es mi padre.','This man is my father.','']],
  solo:[['Solo tengo agua.','I only have water.','solo = only'],['Estoy solo.','I am alone.','solo / sola = alone']]};
function mgd(){if(MGD)return MGD;MGD=new Map();const add=(f,b)=>{f=f.toLowerCase();if(!MGD.has(f))MGD.set(f,new Set());MGD.get(f).add(b)};
  for(const [b,a] of Object.entries(V6))if(BY[b])for(const f of a)if(f!==b)add(f,b);
  for(const [b,xs] of Object.entries(VX))for(const x of xs)for(const f of x[3])add(f,b);
  for(const [b,rs] of Object.entries(PRO))for(const r of rs)for(const f of r[4]||[])add(f,b);
  for(const b of ARTW)for(const r of ARTT[b])for(const f of r)if(!b.split(', ').includes(f))add(f,b);return MGD}
const fBase=w=>String(w.de).includes(',')?String(w.de).toLowerCase():vKey(w);
function sepConj(){return null}
function conj3to6(b){const c=window.ES_VERB(b);return c?c.pres:null}
function verbRows(w){const b=vKey(w);if(b==='gustar'||!isVerb(w))return null;const f0=conj3to6(b);if(!f0)return null;const f=refl(w,f0);
  const v=enMain(w).replace(/^to\s+/i,'').replace(/\s*[(,].*$/,'').trim();const E=VEN[b]||['I '+v,'you '+v,'he/she '+en3(v),'we '+v,'they '+v+' · you all '+v];
  return PERS.map((p,i)=>[p,f[i],E[i]])}
function fInfo(w){const b=fBase(w);const r={b,rows:null,kind:'',x:VX[b]||null,mean:MEAN[b]||null,note:'',art:null,forms:new Set()};
  if(PRO[b]){r.kind='pro';r.rows=PRO[b];r.note=PRNOTE[b]||'';for(const x of PRO[b])for(const f of x[4]||[])r.forms.add(f)}
  else if(ARTW.has(b)){r.kind='art';r.art=ARTT[b];r.note=ARTN[b]||(b.endsWith('o')?'It copies the noun: -o with el-words, -a with la-words, plus -s for more than one.':'Same form with el and la – only the plural is different.');for(const row of r.art)for(const f of row)r.forms.add(f)}
  else{const vr=verbRows(w);if(vr){r.kind='verb';r.rows=vr;if(V6[b])for(const f of V6[b])r.forms.add(f);
    r.note=/se$/.test(w.base)?'The little word goes with the person: me, te, se, nos, se. levantarse = to get (oneself) up → me levanto.':V6[b]?b+' is irregular – learn its 5 forms like a little song.':'A regular -'+b.slice(-2)+' verb: take '+b.slice(0,-2)+'- and add '+({ar:'-o, -as, -a, -amos, -an',er:'-o, -es, -e, -emos, -en',ir:'-o, -es, -e, -imos, -en'})[b.slice(-2)]+'.'}
    else if(b==='gustar')r.note='Turn it round: not „I like it“ but „it pleases me“. me = I like, te = you like, le = he/she likes, nos = we like, les = they like.'}
  if(r.x)for(const x of r.x)for(const f of x[3])r.forms.add(f);
  return r.rows||r.art||r.x||r.mean?r:null}
function formsHTML(w,o={}){const r=fInfo(w);if(!r)return '';ftMark(w,r);let h='';
  if(r.kind==='verb')h+=`<table class="ft" data-notip><tr><th>¿quién?</th><th>Forma</th><th lang="en">English</th></tr>${r.rows.map(([p,f,e])=>`<tr><td>${esc(p)}</td><td><b>${esc(f)}</b></td><td class="en" lang="en">${esc(e)}</td></tr>`).join('')}</table>`;
  if(r.kind==='verb'&&pastOn(w)){const c=refl(w,window.ES_VERB(vKey(w)).pret);h+=`<p class="ftn"><b>Ayer:</b> ${esc(c.join(' · '))} <small class="bil">(the past: yo · tú · él / ella · nosotros · ellos)</small></p>`}
  if(r.kind==='verb'){}
  else if(r.kind==='pro')h+=`<table class="ft" data-notip><tr><th>¿cuándo?</th><th>Forma</th><th lang="en">English</th><th>Ejemplo</th></tr>${r.rows.map(([q,f,e,x])=>`<tr><td>${esc(q)}</td><td><b>${esc(f)}</b></td><td class="en" lang="en">${esc(e)}</td><td>${x?glossTxt(x):''}</td></tr>`).join('')}</table>`;
  else if(r.kind==='art')h+=`<table class="ft" data-notip><tr><th></th><th><span class="a-el">con el</span></th><th><span class="a-la">con la</span></th></tr>${r.art.map((row,i)=>`<tr><td>${ARTQ[i]}</td>${row.map(f=>`<td${row.length===1?' colspan="2"':''}><b>${esc(f)}</b></td>`).join('')}</tr>`).join('')}</table>`;
  if(r.x&&!o.short)h+=`<table class="ft ftx" data-notip>${r.x.map(([n,de,en])=>`<tr><td>${esc(n)}</td><td><b>${esc(de)}</b></td><td class="en" lang="en">${esc(en)}</td></tr>`).join('')}</table>`;
  if(r.note)h+=`<p class="ftn" lang="en">${esc(r.note)}</p>`;
  const tab=h?`<div class="ftab"><h3 class="gh">🔁 Así cambia „${esc(w.base||w.de)}“ <small class="bil">(how the word changes – learn these forms)</small></h3>${h}</div>`:'';
  const mean=r.mean?`<div class="ftab"><h3 class="gh">💡 Uso <small class="bil">(how it is used)</small></h3>${r.mean.map(([de,en,why])=>`<div class="fm">${say(de)}<p><b>${esc(de)}</b> = <span lang="en">${esc(en)}</span>${why?`<small class="bil" style="display:block">${esc(why)}</small>`:''}</p></div>`).join('')}</div>`:'';
  return tab+mean}

/* ---- English help on the interface ---- */
const LOT_EN={haus:'Houses',markt:'Market',natur:'Park',hof:'Farm',schule:'School',laden:'Shop',praxis:'Clinic',platz:'Village square'};
const ROLE_EN={Vendedora:'market trader',Vendedor:'market trader',Vecina:'neighbour',Vecino:'neighbour',Jardinera:'gardener',Jardinero:'gardener',Granjera:'farmer',Granjero:'farmer',Profesora:'teacher',Profesor:'teacher',Dependienta:'shop assistant',Dependiente:'shop assistant',Doctora:'doctor',Doctor:'doctor',Viajera:'traveller',Viajero:'traveller',Caminante:'hiker',Alcaldesa:'mayor – her exam opens the road',Cartero:'postman – brings your daily review','Vigilante nocturno':'night watchman – listening quiz at night'};
const TIPRE=[
[/^¿Seguir a (.+)\?$/,'On to $1?'],[/^(\d+) min · (\d+) nuevas$/,'$1 minutes a day · $2 new words'],[/^(\d+) palabras$/,'$1 words'],[/^(\d+) \/ (\d+) palabras$/,'$1 of $2 words'],[/^mín\. (\d+) palabras$/,'at least $1 words'],
[/^Gramática (\d)\/(\d)$/,'Grammar $1 of $2'],[/^Parte (\d+) de (\d+)( · sin traducción)?$/,(m,a,b,c)=>`Part ${a} of ${b}${c?' · no translations':''}`],[/^(.+) · (\S+)$/,(m,a,r)=>ROLE_EN[r]?a+' · '+roleEn(r):null],
[/^Modelos de frase en (.+)$/,'Sentence patterns in $1'],[/^Modelo de frase: (.+)$/,'Sentence pattern: $1'],[/^(.*) · faltan (\d+) frases$/,'$1 · $2 sentences to go'],[/^(.+) · Lección (\d+) de (\d+) · (.+)$/,'$1 · lesson $2 of $3 · $4'],
[/^Practicar \((\d+)\)$/,'Practise ($1 words due today)'],[/^Nivel (\S+)$/,'Level $1'],[/^Palabras nuevas \((\d+)\)$/,'New words ($1)'],[/^Las (\d+) aprendidas$/,'All $1 learned'],[/^(.+) · Palabra (\d+) de (\d+)$/,'$1 · word $2 of $3'],[/^(.+) · Pregunta (\d+) de (\d+)$/,'$1 · question $2 of $3'],
[/^¿Qué significa (.+)\?$/,'What does "$1" mean?'],[/^¿Cómo se dice „(.+)“ en español\?$/,'How do you say "$1" in Spanish?'],[/^¿Qué artículo\?/,'Which article: el or la?'],[/^Completa:/,'Fill in the gap'],[/^Escribe en español: „(.+)“/,'Write "$1" in Spanish'],[/^Forma la frase:/,'Build the sentence (tap the words in order)'],
[/^Metas en (.+)$/,'Goals in $1'],[/^Necesitas (\d+) respuestas correctas\.$/,'You need $1 correct answers.'],[/^Examen de (.+)$/,'Exam of $1'],[/^Tema: (.*)$/,'Topic: $1'],[/^Plural: (.+)$/,'Plural: $1'],[/^He oído: (.*)$/,'Heard: $1'],[/^(\d+) nuevas$/,'$1 new'],[/^(\d+) \/ (\d+)$/,'$1 of $2'],
[/^(\S+) en (.+)$/,(m,r,p)=>ROLE_EN[r]?roleEn(r)+' in '+p:null]];
const STORY_EN=['Leo and his dog','Grandma’s birthday','The lost suitcase'];
const UIW={dominio:'mastery – every word sure in all 5 skills',paquete:'pack – a handful of words you train until you own them',historias:'stories',historia:'story',domina:'master',dominas:'you master',palabras:'words',palabra:'word',nivel:'level',gramática:'grammar',pasaporte:'passport',sello:'stamp',sellos:'stamps',meta:'goal',metas:'goals',racha:'streak',verbos:'verbs',plural:'plural (more than one)',alcaldesa:'mayor (a woman)',cartero:'postman',entrenadora:'coach (a woman)',conversación:'conversation',prueba:'test',modelo:'pattern',examen:'exam',pueblo:'village',plaza:'village square',clínica:'clinic',granja:'farm',mercado:'market',tienda:'shop',vecina:'neighbour (a woman)',vecino:'neighbour',encargo:'errand, task',próxima:'next',siguiente:'next',practicar:'to practise',mapa:'map',continuar:'continue',resultado:'result',volver:'back; to return',correcto:'correct',casi:'almost',pregunta:'question',preguntas:'questions',lección:'lesson',respuesta:'answer',frase:'sentence',frases:'sentences',español:'Spanish',inglés:'English',repasar:'to review',repaso:'review',habla:'speak; he/she speaks',escribe:'write',escucha:'listen',elige:'choose',completa:'complete',traducción:'translation',cerrado:'closed',camino:'road, way',abierto:'open',libre:'free',rápido:'fast',lento:'slow',ayuda:'help',cosas:'things',grises:'grey',artículo:'article (el, la)',sustantivo:'noun',verbo:'verb',tú:'you',ok:'OK'};
const wordLook=(wd,ctx)=>{const l=wd.toLowerCase();if(GFIX[l]&&!known(BY[l]?.k))return {en:GFIX[l],art:'',base:wd};const w=wordForms().get(l)||tokW(wd)[0];if(w)return w;if(UIW[l])return {en:UIW[l],art:'',base:wd};if(NAMEW.has(l))return {en:'a name',art:'',base:wd};if(VILL.some(V=>V.name.toLowerCase()===l))return {en:'a village name',art:'',base:wd};return null};
const LISTEN={A1:'Dreaming Spanish (YouTube, Superbeginner) · Coffee Break Spanish (podcast) · Super Easy Spanish (YouTube)',A2:'Dreaming Spanish (YouTube, Beginner) · Easy Spanish (YouTube)',B1:'News in Slow Spanish (podcast) · Español con Juan (podcast)',B2:'Radio Ambulante (podcast) · BBC Mundo'};

/* ---- grammar: lessons 1–3 make their own questions from the words you know ---- */
const SEIN=[['Yo','I','soy','am'],['Tú','You','eres','are'],['Él','He','es','is'],['Ella','She','es','is'],['Ana','Ana','es','is'],['Nosotros','We','somos','are'],['Ustedes','You all','son','are'],['Ana y Leo','Ana and Leo','son','are']];
const SEINC=[['de aquí','from here']];
const VREG=[['hablar','mucho','talk','talks','a lot'],['hablar','con Ana','talk','talks','to Ana'],['necesitar','agua','need','needs','water'],['necesitar','el coche','need','needs','the car'],['necesitar','dinero','need','needs','money'],['comer','aquí','eat','eats','here'],['comer','con mi madre','eat','eats','with my mother'],['comer','mucho','eat','eats','a lot'],['vivir','aquí','live','lives','here'],['vivir','con mi padre','live','lives','with my father'],['creer','que sí','think','thinks','so']];
const VSUB=[['Yo','I',0],['Tú','You',1],['Él','He',2],['Ana','Ana',2],['Nosotros','We',3],['Ustedes','You all',4],['Ana y Leo','Ana and Leo',4]];
const vForms=inf=>window.ES_VERB(inf).pres;
const kNouns=()=>{const ns=WORDS.filter(w=>known(w.k)&&w.art&&!/^(gente|leche|música|pan|carne|pescado|ropa|tiempo|sol|mundo|ayuda|luz|campo|día|noche|hora|semana|año|trabajo|arroz|verdura|basura|fiebre|sangre|pelo|lluvia|viento|nieve|cielo|luna|mar|fuego|tierra|medicina|historia|pantalón|papel|televisión|jugo|queso|pollo|sopa)$/.test(w.base));const c=ns.filter(w=>w.emo);return c.length>=4?c:ns.filter(w=>!/^(hambre|sed|suerte|calor|frío|sueño|miedo|dolor|amor|vida|verdad|razón)$/.test(w.base))};
function genL(gi){const n=nKnown();if(GENC[gi]&&GENC[gi].n===n)return GENC[gi];const q=[],ex=[];const T=GRAM[gi]?.t;
  if(gi===0){for(const [s,se,f,be] of SEIN)for(const [c,ce] of SEINC){q.push([`${s} ___ ${c}. (ser)`,f,...two(f,['soy','eres','es','somos','son']),T,`${se} ${be} ${ce}.`,0]);ex.push({p:[[s,'s'],[f,'v'],[c+'.','r']],en:`${se} ${be} ${ce}.`})}
    for(const w of kNouns()){if(/^(agua|dinero|comida)$/.test(w.base))continue;const a=IND[w.art];q.push([`___ ${a} ${w.base}. (ser)`,'Es','Soy','Son',T,`It is ${aEn(nEn(w))}.`,0])}}
  if(gi===1)for(const w of kNouns()){if(/^(agua|dinero|comida|café)$/.test(w.base))continue;const a=IND[w.art],b=a==='un'?'una':'un',L=w.art,M=L==='el'?'la':'el',e=nEn(w);
    q.push([`Es ___ ${w.base}. (a)`,a,b,L,T,`It is ${aEn(e)}.`,1]);q.push([`Aquí está ___ ${w.base}. (the)`,L,M,b,T,`Here is the ${e}.`,1]);
    ex.push({p:[['Es','v'],[a,'a'],[w.base+'.','o']],en:`It is ${aEn(e)}.`});ex.push({p:[['No','n'],['es','v'],[a,'a'],[w.base+'.','o']],en:`It is not ${aEn(e)}.`})}
  if(gi===2)for(const [inf,c,e1,e3,ce] of VREG){const F=vForms(inf);for(const [s,se,i] of VSUB){const f=F[i],ve=i===2?e3:e1;if(/ Ana$/.test(c)&&/Ana/.test(s))continue;
    q.push([`${s} ___ ${c}. (${inf})`,f,...two(f,F),T,`${se} ${ve} ${ce}.`,2]);ex.push({p:[[s,'s'],[f,'v'],[c+'.','o']],en:`${se} ${ve} ${ce}.`})}}
  return GENC[gi]={n,q,ex}}
const unk=s=>unknownIn(String(s).replace(/\([^)]*\)/g,''),nameSet()).length;
const nounArt=b=>{if(!NART){NART=new Map();for(const w of WORDS)if(w.art&&!NART.has(w.base))NART.set(w.base,w.art)}return NART.get(b)};
const qNoun=q=>{for(const m of (q[0].split('___')[1]||'').replace(/\([^)]*\)/g,'').matchAll(/\p{L}+/gu)){const a=nounArt(m[0]);if(a)return [m[0],a]}return null};
const gNote=(q,li)=>{const n=GEN_L.includes(li)&&qNoun(q);return n?`<p class="wn">📗 <b>${esc(n[0])}</b> is a <b class="a-${n[1]}">${n[1]}</b>-word: ${n[1]} ${esc(n[0])}</p><p class="wn gtip">${gTip(n[0],n[1])}</p>`:''};
const whoNote=(q,li)=>{if(li!==0&&li!==2)return '';const s=q[0].split(' ___')[0];const al=/ y /.test(s)?' (= ellos, they)':s==='Ana'?' (= ella, she)':'';return s&&s.length<14&&!s.startsWith('_')?`<p class="wn">👤 Who? <b>${esc(s)}</b>${al} → <b>${esc(q[1])}</b></p>`:''};
const GEN_L=[1];
const GF=/\b(mother|sister|daughter|girlfriend|woman|wife|aunt|grandmother|girlfriend|lady|queen|girl|niece)\b/i,GM=/\b(father|brother|son|man|husband|uncle|grandfather|boyfriend|king|boy|grandpa|nephew|gentleman|guy|boyfriend|policeman)\b/i,GTM=/^$/;
const GRULES=[
 ['el',b=>/^(agua|alma|arma|hambre|águila|aula|área|hacha)$/.test(b),'it starts with a strong a-, so it takes el and un – but it stays a la-word inside (el agua buena, las aguas)'],
 ['la',(b,e)=>GF.test(e.replace(/\([^)]*\)/g,'')),'a woman or girl → la'],
 ['el',(b,e)=>GM.test(e.replace(/\([^)]*\)/g,'')),'a man or boy → el'],
 ['la',b=>/(ción|sión|dad|tad|tud|umbre)$/.test(b),'-ción · -sión · -dad · -tad · -tud → always la'],
 ['la',b=>/[uoe]z$/.test(b),'-z after a vowel (luz, vez, voz) → usually la'],
 ['el',b=>/(ema|oma|aje|or)$/.test(b),'-ma (problema, idioma) · -aje · -or → usually el'],
 ['la',b=>/a$/.test(b),'ends in -a → almost always la'],
 ['el',b=>/o$/.test(b),'ends in -o → almost always el'],
 ['el',b=>/[eé]$|[lnr]$|[aeiouéíó]n$/.test(b),'ends in -e, -l, -n or -r → usually el'],
];
const GTIPS=`<details class="gtips"><summary>🧠 How do I know el or la? <small>(rules)</small></summary><div lang="en"><p>Spanish is kind here: the ending usually tells you.</p><ul>
<li><b class="a-el">el</b>: ends in <b>-o</b> (el libro, el perro) · men (el hombre, el padre) · <b>-aje, -or</b> · words in <b>-ma</b> from Greek (el problema)</li>
<li><b class="a-la">la</b>: ends in <b>-a</b> (la casa, la mesa) · women (la mujer, la madre) · <b>-ción, -sión, -dad, -tad</b> (always)</li>
<li>Exceptions to learn by heart: <b class="a-la">la</b> mano, foto, flor, noche, calle, leche, gente · <b class="a-el">el</b> día, problema. And <b class="a-el">el</b> agua: a la-word that borrows el because of its strong a-.</li></ul></div></details>`;
const nounMark=q=>{const h=esc(q[0]);const nn=GEN_L.includes(q[6])&&qNoun(q);if(!nn)return h;const k=h.indexOf('___');return h.slice(0,k)+h.slice(k).replace(new RegExp('(^|[^\\p{L}])('+nn[0]+')(?![\\p{L}])','u'),`$1<b class="${gKnow(nn[0])?'':'a-'+nn[1]+' '}nnq">$2</b>`)};
const cheatH=(li,open,q)=>{const c=GCHEAT[li];if(!c)return '';const nn=q&&GEN_L.includes(li)&&qNoun(q);
  return `<details class="chs"${open?' open':''}><summary>📌 Hoja de ayuda <small class="bil">(cheat sheet)</small></summary>${nn?(gKnow(nn[0])?`<div class="crs"><details class="cr nn nnpeek" data-art="${nn[1]}"><summary>🧠 <b>${esc(nn[0])}</b>: el or la? You know this one – think first, then pick the column. <u>peek</u></summary><span>= <b class="a-${nn[1]}">${nn[1]}</b>-word</span></details></div>`:`<div class="crs"><span class="cr nn" data-art="${nn[1]}"><span>👉 Look at the word <b>after</b> the gap: <b class="a-${nn[1]}">${esc(nn[0])}</b> = <b class="a-${nn[1]}">${nn[1]}</b>-word</span></span></div><p class="wn gtip" lang="en">${gTip(nn[0],nn[1])}</p>`):''}${c[0][0]==='TABLE'?artTable(nn&&!gKnow(nn[0])&&nn[1]):`<div class="crs">${c.map(r=>`<span class="cr"${r[2]?` data-m="${esc(r[2])}"`:''}><b>${esc(r[0])}</b><i>→</i>${esc(r[1])}</span>`).join('')}</div>`}</details>`};
const artTable=a=>{const H=k=>a===k?' class="hit"':'';const C=['el','la'],R=[['a',['un','una']],['the',['el','la']],['the (plural)',['los','las']]];
  return `<div class="gsteps" lang="en"><p class="cr gst" data-st="1"><b>1</b> <span><b>a</b> → un / una · <b>the</b> → el / la</span></p><p class="cr gst" data-st="2"><b>2</b> <span>Is the noun an <b class="a-el">el</b>-word or a <b class="a-la">la</b>-word? Look at its ending: -o → el, -a → la.</span></p><p class="cr gst" data-st="3"><b>3</b> <span>More than one → los / las, and the noun gets -s (libro<u>s</u>) or -es (mujer<u>es</u>).</span></p></div>
  <div class="gtw"><table class="gtab"><tr><th></th>${C.map(c=>`<th data-a="${c}"${H(c)}><b class="a-${c}">${c}</b></th>`).join('')}</tr>${R.map(r=>`<tr><th lang="en">${r[0]}</th>${r[1].map((x,i)=>`<td data-a="${C[i]}"${H(C[i])}>${x}</td>`).join('')}</tr>`).join('')}</table></div>${GTIPS}`};
const cheatHit=q=>{const cs=[...document.querySelectorAll('.chs .cr')];if(!cs.length)return;
  if(document.querySelector('.chs .gtab')){const a=document.querySelector('.chs .cr.nn')?.dataset.art;if(a){document.querySelector('.chs .cr.nn').classList.add('hit');document.querySelectorAll(`.gtab [data-a="${a}"]`).forEach(c=>c.classList.add('hit'))}return}
  const who=q[0].split('___')[0].trim().toLowerCase(),items=c=>c.querySelector('b').textContent.toLowerCase().split('·').map(x=>x.trim());
  for(const f of [c=>items(c).includes(who),c=>new RegExp('(^|[^\\p{L}])'+String(q[1]).toLowerCase()+'([^\\p{L}]|$)','u').test(c.textContent.toLowerCase())]){const h=cs.filter(f);if(h.length&&h.length<cs.length){h.forEach(c=>c.classList.add('hit'));return}}};

/* ---- games and drills ---- */
function genderGame(){const nouns=shuffle(WORDS.filter(w=>known(w.k)&&w.art)).slice(0,10);
  if(nouns.length<3){openPanel(`<h2>Las casas de los artículos</h2><p data-en="The el-words live in the blue house and the la-words in the red house. Learn a few things, then you can bring them here.">En la casa azul viven las palabras con <b class="a-el">el</b>; en la roja, las palabras con <b class="a-la">la</b>. Primero aprende algunas cosas y luego tráelas aquí.</p><div class="acts"><button class="btn" data-act="close">OK</button></div>`);return}
  quiz(nouns.map(w=>({w,ty:'art'})),{name:'Casas de los artículos',voice:NARR},null,{title:'Lleva cada palabra a su casa'})}
const irregTab=()=>tabH([['Infinitivo','English','él / ella','pasado','participio'],...IVERB.map(v=>v.slice(0,5))]);
function irregDrill(back){const pool=IVERB.slice(0,Math.min(IVERB.length,15+nKnown()/40|0));
  const items=shuffle(pool).slice(0,8).map(v=>{const c=window.ES_VERB(v[0]),i=Math.floor(Math.random()*5),st=v[0].slice(0,-2),t=v[0].slice(-2),reg={ar:['o','as','a','amos','an'],er:['o','es','e','emos','en'],ir:['o','es','e','imos','en'],'ír':['o','es','e','imos','en']}[t].map(e=>st+e);
    return {q:`${PERS[i]} ___ (${v[0]})`,en:`Present tense of "${v[1]}"`,opts:pick3(c.pres[i],[reg[i],...shuffle(c.pres)]),ans:0,why:`${v[0]}: ${c.pres.join(', ')}`,after:c.pres.join(', ')}});
  mcq(items,{title:'Verbos irregulares',icon:'🔁',sub:'Práctica de verbos',again:()=>irregDrill(back),back})}
function plWrong(b){return [b+'s',b+'es',b.replace(/z$/,'')+'ces',b,b.slice(0,-1)+'es']}
function pluralGame(back){let ns=WORDS.filter(w=>w.art&&w.pl&&known(w.k));const all=ns.length>=4;if(!all)ns=WORDS.filter(w=>w.art&&w.pl).slice(0,30);
  const items=shuffle(ns).slice(0,8).map(w=>{const L=w.pl.split(' ')[0],right=w.pl.slice(L.length+1);return {q:`${w.art} ${w.base} → ${L} ___`,en:`${w.en} – which is the plural?`,opts:pick3(right,plWrong(w.base)),ans:0,why:`${w.art} ${w.base} → ${w.pl}. Ends in a vowel: add -s. Ends in a consonant: add -es. el → los, la → las.`,after:w.pl}});
  mcq(items,{title:'Práctica del plural',icon:'👥',sub:all?'tus palabras':'palabras frecuentes',again:()=>pluralGame(back),back})}
const levelPlan=()=>'';
const UML={},uml=s=>s;

/* ---- grammar check for free writing and speaking: the most common beginner mistakes ---- */
const DETS=new Set(),PRN={yo:0,tú:1,él:2,ella:2,usted:2,nosotros:3,nosotras:3,ellos:4,ellas:4,ustedes:4},SUBJ=new Set(),SUBC=new Set(),TIMEW=new Set(),MODAL=new Set(),AUXH=[],AUXS=[],DATP=new Set(),AKKP=new Set();
function gcData(){if(GC)return GC;const V=new Map(),N=new Map();for(const w of WORDS){if(isVerb(w)&&vKey(w)!=='gustar'){const p=conj3to6(vKey(w));if(p)p.forEach(f=>{if(!V.has(f))V.set(f,p)})}if(w.art&&!/^(turista|policía)$/.test(w.base)&&!(w.pl&&w.pl.split(' ')[1]===w.base)){const fem=w.art==='la'||/^(agua|hambre)$/.test(w.base);N.set(w.base.toLowerCase(),{sg:w.art,g:fem?'f':'m',pl:0});if(w.pl)N.set(w.pl.split(' ')[1],{sg:fem?'las':'los',g:fem?'f':'m',pl:1})}}return GC={V,N}}
function gcheck(text){const D=gcData(),out=[];const add=(bad,good,why)=>{if(bad.toLowerCase()!==good.toLowerCase()&&!out.some(o=>o.bad===bad))out.push({bad,good,why})};
  for(const cl of String(text).split(/[.!?,;:¿¡\n]+/)){const tk=cl.match(/\p{L}+/gu)||[],lo=tk.map(t=>t.toLowerCase());
    for(let i=0;i<lo.length;i++){const a=lo[i],b=lo[i+1],c=lo[i+2];if(!b)break;
      if(a==='a'&&b==='el')add(tk[i]+' '+tk[i+1],'al','a + el becomes al.');
      if(a==='de'&&b==='el')add(tk[i]+' '+tk[i+1],'del','de + el becomes del.');
      if(a==='yo'&&/^gust(o|a|an)$/.test(b))add(tk[i]+' '+tk[i+1],'me gusta','gustar is turned round: me gusta = it pleases me.');
      if(a==='soy'&&/^(hambre|sed|frío|calor|sueño|miedo)$/.test(b))add(tk[i]+' '+tk[i+1],'tengo '+b,'Spanish HAS hunger, thirst, cold …: tener, not ser.');
      if(/^(soy|eres|somos)$/.test(a)&&/^(aquí|ahí|bien|en)$/.test(b))add(tk[i]+' '+tk[i+1],{soy:'estoy',eres:'estás',somos:'estamos'}[a]+' '+b,'Where or how somebody is → estar, not ser.');
      if(/^(soy|eres|somos)$/.test(a)&&/^(cansad|enferm)[oa]s?$|^tristes?$/.test(b))add(tk[i]+' '+tk[i+1],{soy:'estoy',eres:'estás',somos:'estamos'}[a]+' '+b,'How somebody is right now → estar, not ser.');
      if(/^(un|una)$/.test(a)&&/^otr[oa]$/.test(b))add(tk[i]+' '+tk[i+1],b,'Never un/una before otro: otro café.');
      if(a in PRN){let j=i+1;if(/^(no|también|siempre|nunca|ya|solo)$/.test(lo[j]||''))j++;while(/^(me|te|lo|la|los|las|le|les|nos|se)$/.test(lo[j]||''))j++;const p=D.V.get(lo[j]||'');const before=lo[i-1];
        if(p&&!/^(para|con|de|a|que|y|o|ni)$/.test(before||'')&&p[PRN[a]]!==lo[j]&&p.includes(lo[j]))add(tk.slice(i,j+1).join(' '),[...tk.slice(i,j),p[PRN[a]]].join(' '),`With „${a}“ the verb is „${p[PRN[a]]}“.`)}
      const n=D.N.get(b);if(n){const want={un:n.sg==='el'?'un':'una',una:n.sg==='el'?'un':'una',el:n.sg,la:n.sg,los:n.sg,las:n.sg,mi:n.pl?'mis':'mi',tu:n.pl?'tus':'tu',mucho:n.g==='f'?'mucha':'mucho',mucha:n.g==='f'?'mucha':'mucho',este:n.g==='f'?'esta':'este',esta:n.g==='f'?'esta':'este'}[a];
        if(want&&!(n.pl&&/^(un|una|mucho|mucha|este|esta)$/.test(a))&&want!==a&&!(/^(agua|hambre)$/.test(b)&&a==='el'))add(tk[i]+' '+tk[i+1],want+' '+tk[i+1],`${tk[i+1]} is ${n.pl?'plural':'an '+n.sg+'-word'}: ${want} ${tk[i+1]}.`)}}}
  return out.slice(0,6)}
