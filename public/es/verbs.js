// Spanish verb forms: regular endings plus the irregular verbs, in the order yo, tú, él/ella/usted, nosotros, ellos/ustedes.
(function(root){
const IR={
 ser:{p:'soy eres es somos son',r:'fui fuiste fue fuimos fueron',i:'era eras era éramos eran',s:'sea seas sea seamos sean',c:'sé'},
 estar:{p:'estoy estás está estamos están',r:'estuve estuviste estuvo estuvimos estuvieron',s:'esté estés esté estemos estén'},
 ir:{p:'voy vas va vamos van',r:'fui fuiste fue fuimos fueron',i:'iba ibas iba íbamos iban',s:'vaya vayas vaya vayamos vayan',g:'yendo',c:'ve'},
 tener:{p:'tengo tienes tiene tenemos tienen',r:'tuve tuviste tuvo tuvimos tuvieron',f:'tendr',c:'ten'},
 venir:{p:'vengo vienes viene venimos vienen',r:'vine viniste vino vinimos vinieron',f:'vendr',g:'viniendo',c:'ven'},
 haber:{p:'he has ha hemos han',r:'hube hubiste hubo hubimos hubieron',f:'habr',s:'haya hayas haya hayamos hayan'},
 hacer:{p:'hago haces hace hacemos hacen',r:'hice hiciste hizo hicimos hicieron',f:'har',q:'hecho',c:'haz'},
 decir:{p:'digo dices dice decimos dicen',r:'dije dijiste dijo dijimos dijeron',f:'dir',q:'dicho',g:'diciendo',c:'di'},
 poder:{p:'puedo puedes puede podemos pueden',r:'pude pudiste pudo pudimos pudieron',f:'podr',s:'pueda puedas pueda podamos puedan',g:'pudiendo'},
 querer:{p:'quiero quieres quiere queremos quieren',r:'quise quisiste quiso quisimos quisieron',f:'querr',s:'quiera quieras quiera queramos quieran'},
 saber:{p:'sé sabes sabe sabemos saben',r:'supe supiste supo supimos supieron',f:'sabr',s:'sepa sepas sepa sepamos sepan'},
 ver:{p:'veo ves ve vemos ven',r:'vi viste vio vimos vieron',i:'veía veías veía veíamos veían',q:'visto'},
 dar:{p:'doy das da damos dan',r:'di diste dio dimos dieron',s:'dé des dé demos den'},
 poner:{p:'pongo pones pone ponemos ponen',r:'puse pusiste puso pusimos pusieron',f:'pondr',q:'puesto',c:'pon'},
 salir:{p:'salgo sales sale salimos salen',f:'saldr',c:'sal'},
 traer:{p:'traigo traes trae traemos traen',r:'traje trajiste trajo trajimos trajeron',g:'trayendo',q:'traído'},
 oír:{p:'oigo oyes oye oímos oyen',r:'oí oíste oyó oímos oyeron',g:'oyendo',q:'oído',f:'oir'},
 creer:{r:'creí creíste creyó creímos creyeron',g:'creyendo',q:'creído'},
 leer:{r:'leí leíste leyó leímos leyeron',g:'leyendo',q:'leído'},
 conocer:{p:'conozco conoces conoce conocemos conocen'},
 pensar:{p:'pienso piensas piensa pensamos piensan',s:'piense pienses piense pensemos piensen'},
 empezar:{p:'empiezo empiezas empieza empezamos empiezan',r:'empecé empezaste empezó empezamos empezaron',s:'empiece empieces empiece empecemos empiecen'},
 entender:{p:'entiendo entiendes entiende entendemos entienden',s:'entienda entiendas entienda entendamos entiendan'},
 perder:{p:'pierdo pierdes pierde perdemos pierden',s:'pierda pierdas pierda perdamos pierdan'},
 cerrar:{p:'cierro cierras cierra cerramos cierran',s:'cierre cierres cierre cerremos cierren'},
 encontrar:{p:'encuentro encuentras encuentra encontramos encuentran',s:'encuentre encuentres encuentre encontremos encuentren'},
 contar:{p:'cuento cuentas cuenta contamos cuentan',s:'cuente cuentes cuente contemos cuenten'},
 recordar:{p:'recuerdo recuerdas recuerda recordamos recuerdan',s:'recuerde recuerdes recuerde recordemos recuerden'},
 volver:{p:'vuelvo vuelves vuelve volvemos vuelven',q:'vuelto',s:'vuelva vuelvas vuelva volvamos vuelvan'},
 mover:{p:'muevo mueves mueve movemos mueven',s:'mueva muevas mueva movamos muevan'},
 dormir:{p:'duermo duermes duerme dormimos duermen',r:'dormí dormiste durmió dormimos durmieron',g:'durmiendo',s:'duerma duermas duerma durmamos duerman'},
 morir:{p:'muero mueres muere morimos mueren',r:'morí moriste murió morimos murieron',g:'muriendo',q:'muerto',s:'muera mueras muera muramos mueran'},
 pedir:{p:'pido pides pide pedimos piden',r:'pedí pediste pidió pedimos pidieron',g:'pidiendo'},
 seguir:{p:'sigo sigues sigue seguimos siguen',r:'seguí seguiste siguió seguimos siguieron',g:'siguiendo'},
 servir:{p:'sirvo sirves sirve servimos sirven',r:'serví serviste sirvió servimos sirvieron',g:'sirviendo'},
 sentir:{p:'siento sientes siente sentimos sienten',r:'sentí sentiste sintió sentimos sintieron',g:'sintiendo',s:'sienta sientas sienta sintamos sientan'},
 jugar:{p:'juego juegas juega jugamos juegan',r:'jugué jugaste jugó jugamos jugaron',s:'juegue juegues juegue juguemos jueguen'},
 costar:{p:'cuesto cuestas cuesta costamos cuestan',s:'cueste cuestes cueste costemos cuesten'},
 probar:{p:'pruebo pruebas prueba probamos prueban',s:'pruebe pruebes pruebe probemos prueben'},
 volar:{p:'vuelo vuelas vuela volamos vuelan',s:'vuele vueles vuele volemos vuelen'},
 almorzar:{p:'almuerzo almuerzas almuerza almorzamos almuerzan',s:'almuerce almuerces almuerce almorcemos almuercen'},
 acostar:{p:'acuesto acuestas acuesta acostamos acuestan',s:'acueste acuestes acueste acostemos acuesten'},
 sentar:{p:'siento sientas sienta sentamos sientan',s:'siente sientes siente sentemos sienten'},
 despertar:{p:'despierto despiertas despierta despertamos despiertan',s:'despierte despiertes despierte despertemos despierten'},
 preferir:{p:'prefiero prefieres prefiere preferimos prefieren',r:'preferí preferiste prefirió preferimos prefirieron',g:'prefiriendo',s:'prefiera prefieras prefiera prefiramos prefieran'},
 elegir:{p:'elijo eliges elige elegimos eligen',r:'elegí elegiste eligió elegimos eligieron',g:'eligiendo'},
 vestir:{p:'visto vistes viste vestimos visten',r:'vestí vestiste vistió vestimos vistieron',g:'vistiendo'},
 repetir:{p:'repito repites repite repetimos repiten',r:'repetí repetiste repitió repetimos repitieron',g:'repitiendo'},
 parecer:{p:'parezco pareces parece parecemos parecen'},
 nacer:{p:'nazco naces nace nacemos nacen'},
 'reír':{p:'río ríes ríe reímos ríen',r:'reí reíste rio reímos rieron',g:'riendo',q:'reído',f:'reir',s:'ría rías ría riamos rían'},
 caer:{p:'caigo caes cae caemos caen',r:'caí caíste cayó caímos cayeron',g:'cayendo',q:'caído'},
 enviar:{p:'envío envías envía enviamos envían',s:'envíe envíes envíe enviemos envíen'},
 abrir:{q:'abierto'},escribir:{q:'escrito'},romper:{q:'roto'},
};
const P={ar:['o','as','a','amos','an'],er:['o','es','e','emos','en'],ir:['o','es','e','imos','en']};
const R={ar:['é','aste','ó','amos','aron'],er:['í','iste','ió','imos','ieron']};
const I={ar:['aba','abas','aba','ábamos','aban'],er:['ía','ías','ía','íamos','ían']};
const F=['é','ás','á','emos','án'],C=I.er;
const SJ={ar:['e','es','e','emos','en'],er:['a','as','a','amos','an']};
const sp=x=>x&&x.split(' ');
function conj(inf){inf=inf.toLowerCase().replace(/([aeií]r)se$/,'$1');const m=/^(.*)([aeií])r$/.exec(inf);if(!m)return null;
  const st=m[1],t=m[2]==='a'?'ar':m[2]==='e'?'er':'ir',e2=t==='ar'?'ar':'er',X=IR[inf]||{};
  const pres=sp(X.p)||P[t].map(e=>st+e);
  if(!X.p&&t!=='ar'){if(/g$/.test(st))pres[0]=st.slice(0,-1)+'jo'}
  let pret=sp(X.r)||R[e2].map(e=>st+e);
  if(!X.r&&t==='ar'){const y=/c$/.test(st)?0:/z$/.test(st)?1:/g$/.test(st)?2:3;pret=pret.slice();pret[0]=/c$/.test(st)?st.slice(0,-1)+'qué':/z$/.test(st)?st.slice(0,-1)+'cé':/g$/.test(st)?st+'ué':st+'é'}
  const impf=sp(X.i)||I[e2].map(e=>st+e),fs=X.f||(st+(t==='ir'?'i':t[0])+'r');
  const fut=F.map(e=>fs+e),cond=C.map(e=>fs+e);
  let ss=pres[0].replace(/o$/,'');if(t==='ar')ss=ss.replace(/c$/,'qu').replace(/z$/,'c').replace(/g$/,'gu');
  const subj=sp(X.s)||SJ[e2].map(e=>ss+e);
  return {pres,pret,impf,fut,cond,subj,part:X.q||(st+(t==='ar'?'ado':'ido')),ger:X.g||(st+(t==='ar'?'ando':'iendo')),imp:X.c||pres[2],irr:!!X.p}}
root.ES_VERB=conj;root.ES_IRR=IR;
})(typeof window!=='undefined'?window:globalThis);
