// Spanish training centre: sounds, irregular verbs, speaking, culture.
window.PRON=[
{s:'a · e · i · o · u',h:'Always short, clear and the same: "ah, eh, ee, oh, oo". They never glide like English "say" or "go".',ex:['casa','mesa','libro','mucho']},
{s:'h',h:'Always silent.',ex:['hola','hombre','hoy']},
{s:'j · ge · gi',h:'A breathy sound in the throat, like the "ch" in Scottish "loch" or a strong English "h".',ex:['mujer','trabajo','gente']},
{s:'ga · go · gu · gue · gui',h:'Like "g" in "go". In gue and gui the u is silent.',ex:['gato','agua','guitarra']},
{s:'ca · co · cu · que · qui',h:'Like "k", without a puff of air. In que and qui the u is silent.',ex:['casa','qué','quién','aquí']},
{s:'ce · ci · z',h:'Like "s" in Latin America. In most of Spain like "th" in "think".',ex:['gracias','corazón','decir']},
{s:'ll · y',h:'Like "y" in "yes" (stronger, almost "j", in many places).',ex:['ella','calle','yo']},
{s:'ñ',h:'Like "ny" in "canyon".',ex:['niño','mañana','español']},
{s:'b · v',h:'The same sound! Like a soft "b". Between vowels the lips hardly touch.',ex:['bien','vivir','bebé']},
{s:'d',h:'Like "d" at the start; between vowels like "th" in "this".',ex:['dónde','todo','nada']},
{s:'r',h:'One quick tap of the tongue, like "tt" in American "better".',ex:['pero','para','quiero']},
{s:'rr · r-',h:'Rolled: several taps. Also when r is the first letter of a word.',ex:['perro','rosa','carro']},
{s:'ch',h:'Like "ch" in "church".',ex:['mucho','coche','noche']},
{s:'gü',h:'The two dots mean the u is spoken: "gw".',ex:['pingüino','vergüenza']},
{s:'á é í ó ú',h:'The accent shows which part is strong: co-ra-ZÓN. Without an accent, words ending in a vowel, n or s are strong on the second-last part (CA-sa), all others on the last part (mu-JER).',ex:['corazón','teléfono','café','mujer']}];
window.PRONPAIRS=[['pero','perro','but','dog'],['caro','carro','expensive','car'],['año','ano','year','anus (mind the ñ!)'],['hambre','hombre','hunger','man'],['peso','piso','weight','floor'],['papa','papá','potato','dad'],['hablo','habló','I speak','he/she spoke'],['esta','está','this','is'],['mano','malo','hand','bad'],['casa','caza','house','hunt (same sound in Latin America)'],['pelo','perro','hair','dog'],['cena','seña','dinner','sign'],['boca','poca','mouth','little'],['vino','pino','wine','pine tree'],['gato','pato','cat','duck']].filter(p=>p[0]!=='casa'&&p[0]!=='año');
window.IVERBS=[['ser','to be (who, what)'],['estar','to be (where, how)'],['tener','to have'],['ir','to go'],['hacer','to do, make'],['poder','to be able to'],['querer','to want'],['decir','to say'],['venir','to come'],['ver','to see'],['saber','to know (a fact)'],['dar','to give'],['poner','to put'],['salir','to go out'],['traer','to bring'],['oír','to hear'],['conocer','to know (a person)'],['pensar','to think'],['empezar','to begin'],['entender','to understand'],['perder','to lose'],['cerrar','to close'],['encontrar','to find'],['contar','to count, tell'],['volver','to return'],['dormir','to sleep'],['morir','to die'],['pedir','to ask for'],['seguir','to follow, go on'],['servir','to serve'],['sentir','to feel'],['jugar','to play']].map(([v,en])=>{const c=window.ES_VERB(v);return [v,en,c.pres[2],c.pret[2],'ha '+c.part]});
window.SPEAK=[
{q:'¿Quién eres?',en:'Who are you?',need:'soy|llamo|nombre',hint:'Soy … / Me llamo …',m:'Hola, soy Tomás.',min:2,v:0},
{q:'¿Cómo estás?',en:'How are you?',need:'estoy|bien|mal|gracias',hint:'Estoy bien, gracias. / Estoy muy bien.',m:'Estoy muy bien, gracias. ¿Y tú?',min:2,v:0},
{q:'¿Qué te gusta?',en:'What do you like?',need:'gusta',hint:'Me gusta el … / Me gusta la …',m:'Me gusta mucho el café y me gustan los perros.',min:3,v:0},
{q:'¿Qué tienes en tu casa?',en:'What do you have in your house?',need:'tengo|hay',hint:'Tengo un … y una …',m:'En mi casa tengo un perro, una mesa y muchos libros.',min:4,v:0},
{q:'¿Con quién vives?',en:'Who do you live with?',need:'vivo|con',hint:'Vivo con mi …',m:'Vivo con mi madre y mi gato.',min:3,v:0},
{q:'¿Qué vas a hacer hoy?',en:'What are you going to do today?',need:'voy',hint:'Hoy voy a … (ver, comer, hablar con …)',m:'Hoy voy a comer con mi amigo.',min:4,v:0}];
window.CULT=[
['You meet your friend’s grandfather for the first time. How do you ask how he is?',['¿Cómo está usted?','¿Cómo estás, tú?','¡Quiero un café!'],'Older people and strangers are usually usted – at least until they offer tú. (In Spain people switch to tú sooner.)'],
['A child asks you the way. Tú or usted?',['tú','usted'],'Children, family and friends are tú.'],
['Somebody says “¡Gracias!” What do you answer?',['De nada.','Por favor.','Adiós.'],'De nada = you’re welcome. Por favor only means please when you ask for something.'],
['It is 3 o’clock in the afternoon. How do you greet people in a shop?',['Buenas tardes','Buenos días','Buenas noches'],'Buenos días until about midday, buenas tardes until it gets dark, then buenas noches.'],
['You talk to three friends in Mexico. How do you say “you all”?',['ustedes','vosotros','tú'],'In Latin America it is always ustedes. In Spain friends are vosotros.'],
['How do people often greet friends in Spanish-speaking countries?',['With a hug or a kiss on the cheek','With a deep bow','They don’t greet'],'One kiss on the cheek in most of Latin America, two in Spain. Men often shake hands or hug.'],
['Your host says “Mi casa es tu casa.” What does it mean?',['Make yourself at home','You have to buy the house','Please leave'],'Word for word: my house is your house. A warm welcome.'],
['When do people in Spain usually eat dinner?',['Around 9 pm or later','Around 5 pm','Around 6 pm'],'Lunch is the big meal, around 2 to 3 pm; dinner is late.'],
['Which word for “car” will you hear in Colombia?',['carro','coche'],'coche in Spain and Mexico, carro in much of Latin America, auto in Argentina and Chile. Everyone understands all three.'],
['How do you politely order a coffee?',['Quisiera un café, por favor.','¡Café!','Dame café.'],'Quisiera or me gustaría (I would like) is politer than quiero.'],
['A Spanish surname usually has …',['two parts: father’s and mother’s','one part','no fixed rule'],'Gabriel García Márquez: García from his father, Márquez from his mother.']];
window.GBOOK2=[{t:'Verbos irregulares',en:'Irregular verbs – the ones you need most',irreg:1,note:'Many change the vowel in the stem, but never in nosotros: quiero, quieres, quiere, queremos, quieren.'},{t:'Pronunciación',en:'Pronunciation – how Spanish sounds',pron:1,note:'Spanish is written almost exactly as it sounds: once you know these rules you can read any word aloud.'},{t:'Tú o usted: cortesía',en:'Tú or usted? Politeness and everyday culture',tab:[['','tú','usted'],['¿Quién?','family, friends, children, people your age','strangers, older people, officials, your boss'],['Verbo','tú tienes','usted tiene (same form as él / ella)'],['tu / su','tu casa','su casa'],['Más de uno','ustedes','ustedes']],note:'If you are not sure, start with usted. People will tell you: “Puedes hablarme de tú.”'}];
