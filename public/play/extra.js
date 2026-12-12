// Wortwelt training centre data: pronunciation, irregular verbs, free speaking, culture & politeness.
// Pronunciation: sound, how to say it (English), example words
window.PRON=[
{s:'a',h:'long like "a" in "father" (Name); short like "u" in "cut" (Mann)',ex:['Name','Mann','Tag']},
{s:'e',h:'long like "ay" in "say", without the y-glide (gehen); short like "e" in "bed" (Bett)',ex:['gehen','Bett','Tee']},
{s:'-e (end)',h:'an unstressed end -e is spoken, like "a" in "sofa" (bitte = "bit-tuh")',ex:['bitte','Katze','Schule']},
{s:'i / ie',h:'ie is a long "ee" like in "see"; short i like in "bit"',ex:['Liebe','Bier','Kind']},
{s:'o',h:'long like "o" in "go" without the w-glide (Brot); short like "o" in British "hot" (Sonne)',ex:['Brot','Sonne','Boot']},
{s:'u',h:'long like "oo" in "moon" (gut); short like "u" in "put" (Mutter)',ex:['gut','Mutter','Uhr']},
{s:'ä',h:'like "e" in "bed" (or long like "ai" in "fair")',ex:['Mädchen','spät','Bär']},
{s:'ö',h:'say "ay" as in "say", then round your lips like for "o" – keep the tongue still',ex:['schön','hören','Köln']},
{s:'ü',h:'say "ee" as in "see", then round your lips like for "oo" – keep the tongue still',ex:['über','müde','Tür']},
{s:'ei / ai',h:'like "eye" (Wein = "vine")',ex:['Wein','mein','Mai']},
{s:'eu / äu',h:'like "oy" in "boy"',ex:['heute','neu','Häuser']},
{s:'au',h:'like "ow" in "how"',ex:['Haus','Frau','auch']},
{s:'ch (after a, o, u, au)',h:'rough sound at the back of the throat, like Scottish "loch"',ex:['Buch','acht','auch']},
{s:'ch (after e, i, ä, ö, ü, ei, eu, l, n, r)',h:'soft hiss: say "h" in "huge" strongly',ex:['ich','Milch','Mädchen']},
{s:'-ig (end)',h:'usually spoken like "ich" (richtig = "rich-tich")',ex:['richtig','zwanzig','König']},
{s:'sch',h:'like "sh" in "shop"',ex:['Schule','schön','Tisch']},
{s:'sp / st (at the start)',h:'"shp" / "sht" (Straße = "shtrah-suh")',ex:['spielen','Straße','Stadt']},
{s:'s',h:'before a vowel like "z" in "zoo" (Sonne); at the end like "s" (Haus)',ex:['Sonne','sehen','Haus']},
{s:'ß / ss',h:'always a sharp "s" as in "kiss"',ex:['Straße','heißen','Wasser']},
{s:'z / tz',h:'like "ts" in "cats"',ex:['Zeit','zehn','Katze']},
{s:'w',h:'like English "v"',ex:['Wasser','wo','Welt']},
{s:'v',h:'mostly like English "f" (Vater = "fah-ter"); in foreign words like "v"',ex:['Vater','viel','Vogel']},
{s:'j',h:'like "y" in "yes"',ex:['ja','Jahr','jetzt']},
{s:'r',h:'at the start: a soft gargle at the back of the throat; at the end of a word it sounds almost like "a" (Mutter = "mut-ta")',ex:['rot','Brot','Mutter']},
{s:'h',h:'at the start like English "h"; after a vowel it is silent and makes the vowel long',ex:['Haus','gehen','Uhr']},
{s:'b, d, g (end)',h:'at the end of a word they sound like p, t, k (Hund = "hunt", Tag = "tahk")',ex:['Hund','Tag','gelb']},
{s:'pf',h:'say p and f together, quickly',ex:['Apfel','Kopf','Pferd']},
{s:'qu',h:'like "kv"',ex:['Quelle','bequem','Qualität']},
{s:'Betonung',h:'stress: most German words are stressed on the FIRST syllable (ARbeit, VAter). Words starting with be-, ge-, ver-, er- are stressed after it (beZAHlen, verSTEhen).',ex:['Arbeit','bezahlen','verstehen']}
];
// listening pairs: [word A, word B, English A, English B]
window.PRONPAIRS=[['schon','schön','already','beautiful'],['Mutter','Mütter','mother','mothers'],['Wien','Wein','Vienna','wine'],['Kuchen','Küchen','cake','kitchens'],['Bruder','Brüder','brother','brothers'],['fühlen','füllen','to feel','to fill'],['Miete','Mitte','rent','middle'],['Stadt','Staat','city','state'],['bitten','bieten','to ask','to offer'],['Hölle','Hülle','hell','cover'],['vier','für','four','for'],['Bach','Buch','stream','book'],['zehn','sehen','ten','to see'],['Tisch','dich','table','you'],['Kirche','Kirsche','church','cherry'],['lesen','lösen','to read','to solve'],['Rose','Rosse','rose','horses'],['Sohn','Sonne','son','sun'],['Hund','und','dog','and'],['Wasser','Vater','water','father']];
// irregular verbs: infinitive, English, er/sie/es present, Präteritum, Perfekt (with hat/ist)
window.IVERBS=[
['sein','to be','ist','war','ist gewesen'],['haben','to have','hat','hatte','hat gehabt'],['werden','to become','wird','wurde','ist geworden'],
['gehen','to go','geht','ging','ist gegangen'],['kommen','to come','kommt','kam','ist gekommen'],['fahren','to drive, go','fährt','fuhr','ist gefahren'],
['sehen','to see','sieht','sah','hat gesehen'],['geben','to give','gibt','gab','hat gegeben'],['nehmen','to take','nimmt','nahm','hat genommen'],
['essen','to eat','isst','aß','hat gegessen'],['trinken','to drink','trinkt','trank','hat getrunken'],['sprechen','to speak','spricht','sprach','hat gesprochen'],
['lesen','to read','liest','las','hat gelesen'],['schreiben','to write','schreibt','schrieb','hat geschrieben'],['finden','to find','findet','fand','hat gefunden'],
['bleiben','to stay','bleibt','blieb','ist geblieben'],['stehen','to stand','steht','stand','hat gestanden'],['liegen','to lie (be lying)','liegt','lag','hat gelegen'],
['sitzen','to sit','sitzt','saß','hat gesessen'],['schlafen','to sleep','schläft','schlief','hat geschlafen'],['laufen','to run, walk','läuft','lief','ist gelaufen'],
['helfen','to help','hilft','half','hat geholfen'],['treffen','to meet','trifft','traf','hat getroffen'],['vergessen','to forget','vergisst','vergaß','hat vergessen'],
['verstehen','to understand','versteht','verstand','hat verstanden'],['beginnen','to begin','beginnt','begann','hat begonnen'],['bringen','to bring','bringt','brachte','hat gebracht'],
['denken','to think','denkt','dachte','hat gedacht'],['wissen','to know (a fact)','weiß','wusste','hat gewusst'],['kennen','to know (a person)','kennt','kannte','hat gekannt'],
['rufen','to call','ruft','rief','hat gerufen'],['tragen','to carry, wear','trägt','trug','hat getragen'],['halten','to hold, stop','hält','hielt','hat gehalten'],
['lassen','to let, leave','lässt','ließ','hat gelassen'],['fallen','to fall','fällt','fiel','ist gefallen'],['fliegen','to fly','fliegt','flog','ist geflogen'],
['ziehen','to pull, move','zieht','zog','hat gezogen'],['singen','to sing','singt','sang','hat gesungen'],['waschen','to wash','wäscht','wusch','hat gewaschen'],
['sterben','to die','stirbt','starb','ist gestorben'],['werfen','to throw','wirft','warf','hat geworfen'],['gewinnen','to win','gewinnt','gewann','hat gewonnen'],
['heißen','to be called','heißt','hieß','hat geheißen'],['schließen','to close','schließt','schloss','hat geschlossen'],['steigen','to climb','steigt','stieg','ist gestiegen'],
['können','can','kann','konnte','hat gekonnt'],['müssen','must','muss','musste','hat gemusst'],['wollen','to want','will','wollte','hat gewollt'],
['dürfen','may','darf','durfte','hat gedurft'],['mögen','to like','mag','mochte','hat gemocht']];
// free speaking prompts: question, English, need (regex the answer should match), hint, model answer, minimum words, from village
window.SPEAK=[
{q:'Wie heißt du?',en:'What is your name?',need:'\\b(heiße|bin|name)\\b',hint:'Ich heiße … / Ich bin …',m:'Ich heiße Tom.',min:2,v:0},
{q:'Wie geht es dir?',en:'How are you?',need:'\\b(gut|schlecht|super|müde|okay|ok|geht|danke)\\b',hint:'Mir geht es gut, danke. / Ich bin müde.',m:'Mir geht es gut, danke. Und dir?',min:2,v:0},
{q:'Woher kommst du?',en:'Where are you from?',need:'\\b(komme|bin)\\b',hint:'Ich komme aus …',m:'Ich komme aus England.',min:3,v:0},
{q:'Was trinkst du gern?',en:'What do you like to drink?',need:'\\b(trinke|gern|mag)\\b',hint:'Ich trinke gern …',m:'Ich trinke gern Kaffee mit Milch.',min:3,v:0},
{q:'Hast du Geschwister?',en:'Do you have brothers or sisters?',need:'\\b(habe|hab|kein|keine|einen|eine|ja|nein)\\b',hint:'Ja, ich habe einen Bruder. / Nein, ich habe keine Geschwister.',m:'Ja, ich habe eine Schwester.',min:3,v:1},
{q:'Was machst du heute?',en:'What are you doing today?',need:'\\b\\w+(e|en)\\b',hint:'Heute gehe ich … / Ich arbeite …',m:'Heute gehe ich auf den Markt und koche am Abend.',min:4,v:1},
{q:'Was isst du zum Frühstück?',en:'What do you eat for breakfast?',need:'\\b(esse|trinke|nehme)\\b',hint:'Zum Frühstück esse ich …',m:'Zum Frühstück esse ich Brot mit Käse und trinke Tee.',min:4,v:2},
{q:'Wie sieht dein Zimmer aus?',en:'What does your room look like?',need:'\\b(ist|sind|habe|gibt)\\b',hint:'Mein Zimmer ist … Es gibt …',m:'Mein Zimmer ist klein, aber hell. Es gibt ein Bett und einen Tisch.',min:5,v:2},
{q:'Was kannst du gut?',en:'What are you good at?',need:'\\bkann\\b',hint:'Ich kann gut … (Verb am Ende)',m:'Ich kann gut kochen und schwimmen.',min:4,v:2},
{q:'Was hast du gestern gemacht?',en:'What did you do yesterday? (use the Perfekt)',need:'\\b(habe|hab|bin)\\b.*\\bge\\w+',hint:'Gestern habe ich … gemacht / bin ich … gegangen',m:'Gestern habe ich Fußball gespielt und bin dann nach Hause gegangen.',min:5,v:3},
{q:'Was musst du diese Woche machen?',en:'What do you have to do this week?',need:'\\bmuss\\b',hint:'Ich muss … (Verb am Ende)',m:'Ich muss viel arbeiten und am Freitag zum Arzt gehen.',min:5,v:3},
{q:'Wie kommst du zur Arbeit oder zur Schule?',en:'How do you get to work or school?',need:'\\b(mit dem|mit der|zu fuß|fahre|gehe|laufe)\\b',hint:'Ich fahre mit dem Bus / Ich gehe zu Fuß.',m:'Ich fahre meistens mit dem Fahrrad, im Winter mit dem Bus.',min:5,v:3},
{q:'Warum lernst du Deutsch?',en:'Why are you learning German? (use weil)',need:'\\bweil\\b',hint:'Ich lerne Deutsch, weil … (Verb am Ende)',m:'Ich lerne Deutsch, weil ich in Berlin arbeiten möchte.',min:6,v:4},
{q:'Was machst du am Wochenende?',en:'What do you do at the weekend?',need:'\\b(am wochenende|samstag|sonntag)\\b',hint:'Am Wochenende … (Verb auf Platz 2!)',m:'Am Wochenende schlafe ich lange und treffe meine Freunde.',min:6,v:4},
{q:'Beschreib deine Familie.',en:'Describe your family.',need:'\\b(mein|meine|meinen)\\b',hint:'Meine Mutter ist … Mein Bruder heißt …',m:'Meine Familie ist klein. Meine Mutter ist Lehrerin und mein Bruder studiert in Köln.',min:8,v:4},
{q:'Was war dein schönster Urlaub?',en:'What was your best holiday? (Perfekt/Präteritum)',need:'\\b(war|habe|bin|waren)\\b',hint:'Mein schönster Urlaub war … Wir sind … gefahren.',m:'Mein schönster Urlaub war in Italien. Wir sind jeden Tag ans Meer gegangen.',min:8,v:5},
{q:'Was würdest du mit viel Geld machen?',en:'What would you do with a lot of money? (würde)',need:'\\b(würde|würden|hätte|wäre)\\b',hint:'Ich würde … (Infinitiv am Ende)',m:'Ich würde ein Haus am See kaufen und viel reisen.',min:7,v:6},
{q:'Was ist besser: Stadt oder Land?',en:'What is better: city or countryside? (comparative)',need:'\\b(\\w+er als|besser|lieber|mehr)\\b',hint:'Ich finde die Stadt … als das Land, weil …',m:'Ich finde das Land schöner als die Stadt, weil es ruhiger ist.',min:8,v:6},
{q:'Erzähl von einem Problem und wie du es gelöst hast.',en:'Tell about a problem and how you solved it.',need:'\\b(habe|hab|bin|war|hatte)\\b',hint:'Einmal hatte ich … Dann habe ich …',m:'Letztes Jahr ist mein Auto kaputt gegangen. Ich habe es zur Werkstatt gebracht und bin eine Woche mit dem Bus gefahren.',min:10,v:7},
{q:'Was sind Vorteile und Nachteile von Handys?',en:'What are the pros and cons of mobile phones?',need:'\\b(aber|einerseits|andererseits|obwohl|trotzdem|deshalb)\\b',hint:'Einerseits …, andererseits … / Ein Vorteil ist, dass …',m:'Ein Vorteil ist, dass man immer erreichbar ist. Andererseits verbringen viele Menschen zu viel Zeit am Handy.',min:12,v:8},
{q:'Wie stellst du dir die Zukunft vor?',en:'How do you imagine the future?',need:'\\b(wird|werden|werde|würde|vielleicht)\\b',hint:'In zwanzig Jahren werden wir …',m:'Ich glaube, dass in zwanzig Jahren viele Autos ohne Fahrer fahren werden.',min:12,v:9}
];
// culture & politeness quiz: question (English), options (first is right), explanation
window.CULT=[
['You meet your new boss for the first time. What do you say?',['Guten Tag, Frau Weber.','Hallo Anna!','Hi, wie geht’s?'],'Use Sie, Herr/Frau and the surname with people you don’t know well – especially at work.'],
['A child asks you the way. Du or Sie?',['du','Sie'],'Children, family, friends and (usually) fellow students are du.'],
['A shop assistant you have never met. Du or Sie?',['Sie','du'],'Strangers and staff in shops, offices and restaurants: Sie. (Some young shops use du – follow their lead.)'],
['Who usually offers the du first?',['the older or more senior person','the younger person','nobody – you just start'],'The older person, the boss, or the woman (traditionally) offers: "Wollen wir uns duzen?" Don’t switch to du yourself.'],
['How do you greet people in a shop or waiting room?',['Say "Guten Tag" or "Hallo" when you come in','Say nothing','Shake everyone’s hand'],'Germans greet when entering small shops, lifts or a doctor’s waiting room, and say "Tschüss"/"Auf Wiedersehen" when they leave.'],
['It is 8 o’clock in the evening. Which greeting fits?',['Guten Abend','Guten Morgen','Gute Nacht'],'Guten Morgen until about 11, Guten Tag in the day, Guten Abend from about 6 pm. Gute Nacht only when going to bed.'],
['In southern Germany and Austria, people often greet with …',['Grüß Gott / Servus','Moin','Tach'],'South: Grüß Gott, Servus. North: Moin. Switzerland: Grüezi. Hallo works everywhere.'],
['You are invited for 7 pm. When do you arrive?',['at 7 pm, or a few minutes later','at 7:45','at 6:30'],'Being on time (pünktlich) matters. For dinner at a home, up to about 5–10 minutes late is fine; for appointments, be on time.'],
['What do you say before eating with others?',['Guten Appetit!','Prost!','Gesundheit!'],'Guten Appetit (or Mahlzeit at work lunch). Prost is for drinks, Gesundheit after a sneeze.'],
['When clinking glasses, what is important?',['Look the person in the eyes and say "Prost"','Clink and look at the glass','Don’t say anything'],'Eye contact while toasting is the custom.'],
['How do you politely ask for something in a café?',['Ich hätte gern einen Kaffee, bitte.','Gib mir Kaffee!','Kaffee!'],'Ich hätte gern … / Ich möchte … + bitte is polite. Commands sound rude.'],
['Paying at a restaurant, the bill is 18.40 €. What do you say to tip?',['"20, bitte." / "Stimmt so."','Leave coins on the table and walk off','Tipping is not done'],'Tell the waiter the total you want to pay (about 5–10% more), or say "Stimmt so" (keep the change).'],
['How do you start a formal email to someone you don’t know?',['Sehr geehrte Damen und Herren,','Hallo Leute,','Liebe Grüße,'],'Formal: Sehr geehrte Frau …/Sehr geehrter Herr … End with "Mit freundlichen Grüßen". Friendly: Liebe/Lieber … – Viele Grüße.'],
['How do you end a formal letter or email?',['Mit freundlichen Grüßen','Tschüss','Bis bald!'],'Mit freundlichen Grüßen (MfG in short notes) is standard and polite.'],
['Someone says "Danke!" What is the usual answer?',['Bitte! / Gern geschehen!','Danke!','Ja.'],'Bitte / Bitte schön / Gern geschehen / Gerne.'],
['On Sunday in Germany …',['most shops are closed – it is a quiet day','all shops are open','only supermarkets are open late'],'Shops close on Sundays and public holidays. Bakeries and stations are exceptions. Avoid loud work at home.'],
['How do you say "excuse me" to get past someone or get attention?',['Entschuldigung!','Gesundheit!','Bitte schön!'],'Entschuldigung (or Entschuldigen Sie) to get attention or apologise; Verzeihung is more formal.'],
['Recycling: where does an empty plastic bottle with a "Pfand" sign go?',['back to the shop for money','in the general rubbish','in the paper bin'],'Pfand = deposit. Return bottles at the machine in supermarkets and get 8–25 cents back.']];
// extra Grammar Book chapters
window.GBOOK2=[
{t:'Unregelmäßige Verben',en:'Irregular verbs – the 50 you need most',
 f:[{n:'Perfekt',s:[['hat / ist','v'],['…',''],['Partizip II','e']],en:'The 3rd column tells you if the verb uses hat or ist.'},{n:'Typisch',s:[['e → i / ie','m'],['a → ä','m']],en:'In the present, many irregular verbs change the vowel only for du and er/sie/es: ich spreche, du sprichst, er spricht.'}],
 irreg:1,note:'Regular verbs need no list: machen – macht – machte – hat gemacht. Learn irregular verbs as a little song: gehen – ging – gegangen.'},
{t:'Aussprache',en:'Pronunciation – how German sounds',pron:1,note:'German is spelled almost exactly as it is spoken: once you know these rules, you can read every word aloud.'},
{t:'Du oder Sie? Höflichkeit',en:'Du or Sie? Politeness and everyday culture',
 tab:[['','du / ihr','Sie'],['Wer?','family, friends, children, students, (often) colleagues your age','strangers, adults you don’t know, staff, officials, your boss'],['Verb','du kommst / ihr kommt','Sie kommen (always the plural form)'],['mein/dein','dein, euer','Ihr (capital I)'],['Gruß','Hallo! Tschüss!','Guten Tag! Auf Wiedersehen!']],
 tab2:[['Situation','Satz','English'],['Bitten','Könnten Sie mir bitte helfen?','Could you help me, please?'],['Bestellen','Ich hätte gern …','I would like …'],['Nicht verstanden','Wie bitte? / Können Sie das wiederholen?','Pardon? / Can you repeat that?'],['Langsamer','Können Sie bitte langsamer sprechen?','Can you speak more slowly, please?'],['Entschuldigen','Entschuldigung! / Tut mir leid.','Excuse me! / I’m sorry.'],['Danken','Vielen Dank! – Gern geschehen.','Thank you very much! – You’re welcome.'],['Email (formal)','Sehr geehrte Frau Weber, … Mit freundlichen Grüßen','Dear Ms Weber, … Kind regards'],['Email (Freunde)','Liebe Anna, … Viele Grüße','Dear Anna, … Best wishes']],
 note:'When in doubt, use Sie. If someone offers du ("Wollen wir uns duzen?"), happily accept.'}
];
