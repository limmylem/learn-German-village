// Wortwelt: hand-written conversation tests, one per villager, keyed by the first word they teach.
// Format: @firstword, then lines of: question|question (English)|reply|reply (English)[|wrong|wrong]
window.CONVO=`
@ich
Hallo! Ich bin Anna. Bist du gut?|Hello! I'm Anna. Are you good?|Ja, ich bin gut. Danke!|Yes, I'm good. Thanks!
Bist du Anna?|Are you Anna?|Nein, ich bin nicht Anna.|No, I'm not Anna.
Danke!|Thanks!|Bitte!|You're welcome!
Und ich? Bin ich gut?|And me? Am I good?|Ja, du bist gut!|Yes, you're good!
@der, die, das
Was ist das?|What is that?|Das ist ein Hund.|That is a dog.
Wer ist das?|Who is that?|Das ist mein Vater.|That's my father.
Ist das dein Auto?|Is that your car?|Nein, das ist nicht mein Auto.|No, that isn't my car.
Ist das ein Hund?|Is that a dog?|Nein, das ist kein Hund. Das ist ein Baby!|No, that's not a dog. That's a baby!
@er
Hast du einen Hund?|Do you have a dog?|Ja, ich habe einen Hund.|Yes, I have a dog.
Wer ist das? Ist er dein Freund?|Who's that? Is he your friend?|Ja, er ist mein Freund.|Yes, he's my friend.
Habt ihr viel Geld?|Do you (all) have a lot of money?|Nein, wir haben nicht viel Geld.|No, we don't have a lot of money.
Ich habe ein Auto. Und du?|I have a car. And you?|Ich habe auch ein Auto.|I have a car too.
@wollen
Willst du Kaffee?|Do you want coffee?|Nein, danke. Ich brauche Wasser.|No, thanks. I need water.
Was machst du?|What are you doing?|Ich sehe den Hund.|I'm looking at the dog.
Kommst du?|Are you coming?|Ja, ich komme!|Yes, I'm coming!
Magst du den Hund?|Do you like the dog?|Ja, ich mag den Hund sehr.|Yes, I like the dog a lot.
@wie
Wie ist der Kaffee?|How is the coffee?|Sehr gut, danke!|Very good, thanks!
Wo ist mein Telefon?|Where is my phone?|Da, hier ist dein Telefon.|There, here's your phone.
Kaffee oder Wasser?|Coffee or water?|Kaffee, bitte. Dann Wasser.|Coffee, please. Then water.
Warum bist du schon hier?|Why are you already here?|Ich brauche jetzt Kaffee!|I need coffee now!
@in
Wo ist dein Vater?|Where is your father?|Er ist in der Schule.|He's at school.
Ich gehe jetzt. Kommst du mit?|I'm going now. Are you coming along?|Ja, ich komme mit.|Yes, I'm coming along.
Ist das Buch für mich?|Is the book for me?|Ja, das ist für dich.|Yes, that's for you.
Gehst du nach Hause?|Are you going home?|Ja, ich gehe nach Hause.|Yes, I'm going home.
@sagen
Was sagst du?|What are you saying?|Ich sage nichts.|I'm not saying anything.
Weißt du, wo der Hund ist?|Do you know where the dog is?|Nein, das weiß ich nicht.|No, I don't know.
Wie findest du das Essen?|What do you think of the food?|Ich finde es sehr gut.|I think it's very good.
Was soll ich tun?|What should I do?|Du sollst das Buch finden.|You should find the book.
@werden
Wird das gut?|Will that be good?|Ja, das wird sehr gut!|Yes, that will be very good!
Kommst du, wenn ich gehe?|Will you come if I go?|Ja, wenn du gehst, komme ich mit.|Yes, if you go, I'll come along.
Ist er immer hier?|Is he always here?|Ja, er ist immer hier.|Yes, he's always here.
Weißt du, dass ich hier lebe?|Do you know that I live here?|Ja, ich weiß, dass du hier lebst.|Yes, I know that you live here.
@oh
Oh, hallo! Bist du nicht von hier?|Oh, hello! Aren't you from here?|Nein, ich bin nicht von hier.|No, I'm not from here.|Denn unser vor um.|Also los zum Hund.
Was macht man hier am Abend?|What does one do here in the evening?|Man geht zum Essen bei Freunden.|You go to eat at friends' houses.|Oh, ein anderer vor.|Ich bitte um denn.
Kann ich dich um etwas bitten?|Can I ask you for something?|Ja, bitte. Was brauchst du?|Yes, please. What do you need?|Unser Haus ist über los.|Denn zum Kaffee bei.
Also, gehen wir los?|So, shall we get going?|Ja, los geht es!|Yes, let's go!|Unser anderer bei vor.|Bitte denn um Wasser.
@im
Glaubst du wirklich, dass er nie kommt?|Do you really believe he'll never come?|Doch, ich glaube, er kommt wieder.|Yes he will, I think he'll come back.|Okay, ich nehme dieser.|Im Haus lassen sich.
Nimmst du das Buch oder lässt du es hier?|Are you taking the book or leaving it here?|Ich nehme es, okay?|I'll take it, okay?|Als wieder an dieser.|Nie im doch.
Ist dein Vater im Haus?|Is your father in the house?|Nein, er ist nie im Haus.|No, he's never in the house.|Ich glaube als nehmen.|Wirklich an doch.
Kommst du wieder an die Tür?|Will you come back to the door?|Okay, ich komme wieder.|Okay, I'll come back.|Dieser lässt sich nie.|Im doch glauben.
@hey
Hey! Bleibst du heute hier?|Hey! Are you staying here today?|Ja, ich bleibe heute hier.|Yes, I'm staying here today.|Ich verstehe jeder weg.|Bringen schön am weil.
Verstehst du mich, wenn ich so rede?|Do you understand me when I talk like this?|Nein. Bitte warte, ich verstehe das nicht.|No. Please wait, I don't understand that.|Einfach warten am weg.|Jeder bleibt schön bringen.
Warum wartest du hier?|Why are you waiting here?|Weil mein Freund am Abend kommt.|Because my friend is coming in the evening.|Einfach weg bringen.|Heute versteht jeder.
Kannst du mir das Buch bringen?|Can you bring me the book?|Ja, einfach. Ich bringe es dir.|Yes, easy. I'll bring it to you.|Weil schön jeder bleibt.|Ich rede weg am.
@sicher
Kennst du jemand hier?|Do you know anyone here?|Nein, ich kenne hier noch keinen.|No, I don't know anyone here yet.|Sicher, Gott hilft lieben.|Na, damit erst bis.
Kann ich dir helfen?|Can I help you?|Ja, bitte. Ich habe eine Frage.|Yes, please. I have a question.|Es tut mir leid nun.|Erst bis jemand kennen.
Bist du heute hier?|Are you here today?|Ja, bis heute Abend.|Yes, until this evening.|Na, Gott fragt lieben.|Damit sicher erst.
Es tut mir leid, ich habe keine Zeit.|I'm sorry, I have no time.|Kein Problem! Bis dann!|No problem! See you then!|Ich frage lieben Gott sicher.|Nun damit kennen.
@groß
Hallo! Sprichst du mit mir?|Hello! Are you talking to me?|Ja, ich spreche mit dir.|Yes, I'm talking to you.|Zwei groß stehen zurück.|Klar, genau passieren halten.
Ist dein Haus groß oder klein?|Is your house big or small?|Es ist klein, aber schön.|It's small, but nice.|Zur zwei halten stehen.|Genau alt passieren.
Was ist passiert?|What happened?|Nichts. Alles ist klar.|Nothing. Everything is fine.|Ich stehe groß zurück.|Zwei halten genau sprechen.
Kommst du zurück zur Schule?|Are you coming back to school?|Ja, genau. In zwei Stunden.|Yes, exactly. In two hours.|Alt klein stehen halten.|Hallo passieren groß.
@versuchen
Darf ich hier spielen?|May I play here?|Ja, du darfst gleich spielen.|Yes, you may play in a moment.|Ich versuche neu jung.|Gerade wohl ab fahren.
Fährst du morgen zur Schule?|Are you driving to school tomorrow?|Ja, ich fahre morgen gleich zur Schule.|Yes, tomorrow I'm driving straight to school.|Neu durch richtig jung.|Wohl spielen ab gerade.
Ist das richtig so?|Is that right like this?|Ja, das ist richtig. Gut gemacht!|Yes, that's right. Well done!|Ich fahre jung durch neu.|Dürfen ab gerade.
Willst du es mal versuchen?|Do you want to give it a try?|Ja, ich versuche es gerade.|Yes, I'm trying it right now.|Morgen neu wohl jung.|Durch gleich ab dürfen.
@ob
Wieso läufst du?|Why are you running?|Weil ich zur Schule muss.|Because I have to get to school.|Ob ein paar kriegen.|Euer lieb stimmt raus.
Kannst du mir etwas erzählen?|Can you tell me something?|Ja, ich erzähle dir etwas.|Yes, I'll tell you something.|Raus paar sterben töten.|Lieb ob wieso.
Stimmt das?|Is that true?|Ja, das stimmt.|Yes, that's right.|Euer paar kriegen selbst.|Ob laufen raus lieb.
Weißt du, ob er kommt?|Do you know if he's coming?|Nein, ich weiß nicht, ob er kommt.|No, I don't know if he's coming.|Paar raus euer lieb.|Wieso töten stimmen.
@bekommen
Was suchst du?|What are you looking for?|Ich suche etwas zu essen.|I'm looking for something to eat.|Ohne beide recht holen.|Schnell Fall her arbeiten.
Wo arbeitest du?|Where do you work?|Ich arbeite in der Schule.|I work in the school.|Natürlich bekommen ohne her.|Beide Fall holen.
Kannst du schnell Wasser holen?|Can you quickly fetch water?|Natürlich, ich hole es schnell.|Of course, I'll fetch it quickly.|Recht ohne beide Fall.|Her arbeiten bekommen.
Kommst du ohne deinen Hund?|Are you coming without your dog?|Ja, ich komme ohne ihn.|Yes, I'm coming without him.|Beide Fall recht her.|Holen schnell suchen.
@tot
Treffen wir uns heute?|Shall we meet today?|Ja, später, am Abend. Ist das okay?|Later, in the evening. Is that okay?|Tot lange gar ins.|Ach eins stellen dort.
Wo ist dein Freund?|Where is your friend?|Er ist dort, bei dem Haus.|He's there, by the house.|Gar stellen spät eins.|Ach tot rufen.
Wie lange bist du schon hier?|How long have you been here?|Ich bin schon lange hier.|I've been here a long time.|Ins Sache stellen ach.|Tot eins gar dort.
Soll ich dich rufen?|Shall I call you?|Ja, ruf mich später an.|Yes, call me later.|Gar tot eins Sache.|Stellen ins ach spät.
@fallen
Hast du das vergessen?|Did you forget that?|Ja, das habe ich vergessen.|Yes, I forgot that.|Niemand fällt seit davon.|Weiter vom dafür wegen.
Kannst du mir den Weg zeigen?|Can you show me the way?|Ja, ich zeige ihn dir.|Yes, I'll show it to you.|Welcher seit fallen dafür.|Davon wegen Ordnung.
Bist du seit einer Woche hier?|Have you been here for a week?|Ja, seit einer Woche.|Yes, for a week.|Niemand vom wegen fallen.|Dafür welcher weiter.
Welches Buch willst du?|Which book do you want?|Das Buch vom Mann da.|The book from the man there.|Seit fallen davon niemand.|Weiter verdammt Ordnung.
@das Ding
Was ist das für ein Ding?|What kind of thing is that?|Ich weiß nicht. Es liegt da.|I don't know. It's lying there.|Drei fühlen hin rein.|Echt sorgen weit.
Wie fühlst du dich?|How do you feel?|Ich fühle mich gut, echt.|I feel good, really.|Rein schaffen drei hin.|Unter liegen sorgen.
Schaffen wir das zusammen?|Can we manage it together?|Ja, zusammen schaffen wir das.|Yes, together we'll manage it.|Weit rein hin meinen.|Drei Ding unter.
Ist die Schule weit von hier?|Is the school far from here?|Nein, nicht weit. Drei Minuten.|No, not far. Three minutes.|Echt sorgen rein hin.|Meinen fühlen liegen.
@schlafen
Wie heißt du?|What's your name?|Ich heiße Alex. Und du?|My name is Alex. And you?|Genug lang ziehen.|Sonst wenig schauen.
Hast du gut geschlafen?|Did you sleep well?|Ja, ich habe lange geschlafen.|Yes, I slept for a long time.|Wahr setzen gegen.|Ruhe Moment sonst.
Setz dich! Willst du einen Moment ruhen?|Sit down! Do you want to rest a moment?|Ja, danke. Ich will schlafen.|Yes, thanks. I want to sleep.|Gegen genug wenig ziehen.|Schauen wahr lang.
Ist das wahr?|Is that true?|Ja, das ist wahr. Schau mal!|Yes, that's true. Have a look!|Ziehen gegen genug sonst.|Wenig lang setzen.
@dabei
Erinnerst du dich an mich?|Do you remember me?|Ja, du bist die Frau aus der Schule.|Yes, you're the woman from the school.|Nah sofort nennen bevor.|Anders toll passen.
Entschuldige, wie spät ist es?|Excuse me, what time is it?|Es ist zwei vor drei.|It's two minutes to three.|Dabei erster nennen.|Passen letzter toll anders.
Passt dir das?|Does that suit you?|Ja, das passt mir. Toll!|Yes, that suits me. Great!|Bevor nah einmal sofort.|Erster nennen dabei.
Komm sofort, bevor es spät ist!|Come right away, before it's late!|Okay, ich komme sofort.|Okay, I'm coming right away.|Letzter anders nah erster.|Nennen toll passen.
@wann
Wann bist du fertig?|When will you be finished?|In einer Stunde bin ich fertig.|I'll be done in an hour.|Wichtig allein einzig.|Schlecht halt beim.
Bist du allein hier?|Are you here alone?|Nein, ich bin mit meinem Bruder hier.|No, I'm here with my brother.|Verschwinden wichtig schlecht.|Einzig beim halt.
Ist das wichtig?|Is that important?|Ja, das ist sehr wichtig.|Yes, that's very important.|Allein halt verschwinden.|Schlecht einzig fertig.
Geht es dir schlecht?|Are you feeling bad?|Nein, mir geht es gut.|No, I'm fine.|Beim wichtig allein.|Fertig verschwinden halt.
@gern
Was trinkst du gern?|What do you like to drink?|Ich trinke gern Kaffee.|I like drinking coffee.
Schreibst du mir kurz?|Will you write to me briefly?|Ja, ich schreibe dir gern.|Yes, I'll gladly write to you.
Ist das schlimm?|Is that bad?|Nein, das ist egal. Keine Sorge.|No, it doesn't matter. Don't worry.
Was denkst du eigentlich darüber?|What do you actually think about it?|Ich hoffe, es ist nicht falsch.|I hope it isn't wrong.
@schwer
Ist das schwer zu lernen?|Is that hard to learn?|Ein bisschen, aber ich lerne jeden Tag.|A bit, but I learn every day.
Was liest du gerade?|What are you reading right now?|Ich lese ein Buch über die Stadt.|I'm reading a book about the town.
Kannst du mich morgen anrufen?|Can you call me tomorrow?|Ja, ich rufe dich bald an.|Yes, I'll call you soon.
Was willst du kaufen?|What do you want to buy?|Ich will einige Bücher kaufen.|I want to buy some books.
@der Monat
Wie lange bleibst du? Einen Monat?|How long are you staying? A month?|Ich habe keine Ahnung. Fast einen Monat.|I have no idea. Almost a month.
Ist es draußen ruhig?|Is it quiet outside?|Ja, draußen ist es ganz ruhig.|Yes, it's very quiet outside.
Kümmerst du dich um den Hund?|Will you look after the dog?|Ja, ich verspreche es dir.|Yes, I promise you.
Kommst du gerne zu uns?|Do you like coming to us?|Ja, ziemlich gerne. Bestimmt bald wieder.|Yes, quite gladly. Surely again soon.
@lachen
Warum lachst du?|Why are you laughing?|Weil der Film so gut ist.|Because the film is so good.
Woher kommst du?|Where do you come from?|Ich komme aus einer kleinen Stadt.|I come from a small town.
Hast du deinen Job verloren?|Did you lose your job?|Ja, leider. Aber ich will einen neuen.|Yes, sadly. But I want a new one.
Was wünschst du dir?|What do you wish for?|Ich wünsche mir, dass meine Mama lange lebt.|I wish that my mum lives a long time.
@der Ort
Gefällt dir dieser Ort?|Do you like this place?|Ja, hier bin ich glücklich.|Yes, I'm happy here.
Was hast du gestern gemacht?|What did you do yesterday?|Gestern war ich mit meiner Freundin in der Stadt.|Yesterday I was in town with my girlfriend.
Bist du endlich frei?|Are you finally free?|Ja, endlich habe ich frei.|Yes, finally I'm off.
Wer bezahlt das Essen?|Who's paying for the food?|Ich bezahle. Es sind fünf Euro.|I'll pay. It's five euros.
@eben
Kannst du mir das erklären?|Can you explain that to me?|Ja, ich erkläre es dir gleich.|Yes, I'll explain it to you right away.
Freust du dich auf die Reise?|Are you looking forward to the trip?|Ja, ich freue mich sehr!|Yes, I'm really looking forward to it!
Wie oft schreibst du deiner Familie?|How often do you write to your family?|Manchmal. Ich schicke oft Fotos.|Sometimes. I often send photos.
Kannst du die Tür schließen?|Can you close the door?|Klar, ich schließe sie.|Sure, I'll close it.
@schreien
Wo wohnst du?|Where do you live?|Ich wohne zwischen dem Markt und der Schule.|I live between the market and the school.
Wann fängt die Party an?|When does the party start?|Sie beginnt früh, um fünf Uhr.|It starts early, at five o'clock.
Vertraust du mir?|Do you trust me?|Ja, ehrlich. Ich vertraue dir.|Yes, honestly. I trust you.
Auf Wiedersehen! Kommst du wieder?|Goodbye! Will you come again?|Ja, auf Wiedersehen, bis bald!|Yes, goodbye, see you soon!
@verstecken
Funktioniert dein Telefon?|Is your phone working?|Nein, es funktioniert nicht.|No, it's not working.
Warum weinst du?|Why are you crying?|Es geht mir schlecht. Es ist so viel passiert.|I'm not doing well. So much has happened.
Besuchst du deine Eltern?|Are you visiting your parents?|Ja, morgen besuche ich sie.|Yes, I'm visiting them tomorrow.
Kannst du langsam sprechen?|Can you speak slowly?|Ja, ich spreche langsam. Ist das leicht?|Yes, I'll speak slowly. Is that easy?
@der Zeuge
Wie lange dauert die Reise?|How long does the trip take?|Sie dauert kaum eine Stunde.|It takes barely an hour.
Interessiert dich Musik?|Are you interested in music?|Ja, ich singe gern laut.|Yes, I like singing loudly.
Kannst du die Tür öffnen?|Can you open the door?|Ja, ich öffne sie sofort.|Yes, I'll open it right away.
Hast du eine Antwort für mich?|Do you have an answer for me?|Nein, noch nicht. Ich muss es erst erfahren.|No, not yet. I have to find out first.
@erledigen
Wohin gehst du?|Where are you going?|Zuerst zum Markt, dann nach Hause.|First to the market, then home.
Darf ich mich vorstellen?|May I introduce myself?|Ja, gerne! Willkommen hier!|Yes, gladly! Welcome here!
Hat alles geklappt?|Did everything work out?|Ja, ich bin froh. Kein Fehler.|Yes, I'm glad. No mistake.
Tanzt du gern?|Do you like dancing?|Ja, wahrscheinlich zu viel!|Yes, probably too much!
@reisen
Reist du gern?|Do you like travelling?|Ja, ich reise sehr gern.|Yes, I love travelling.
Bist du krank?|Are you ill?|Ja, ich bin ein bisschen krank.|Yes, I'm a bit ill.
Wie findest du mein Haus?|What do you think of my house?|Es ist großartig! Perfekt!|It's great! Perfect!
Wer zahlt heute?|Who's paying today?|Ich zahle. Du hast schon bezahlt.|I'm paying. You've already paid.
@leider
Kommst du heute Abend?|Are you coming this evening?|Leider nicht. Ich muss arbeiten.|Sadly not. I have to work.
Wem gehört das Buch?|Who does the book belong to?|Es gehört meinem Kumpel.|It belongs to my buddy.
Fehlt dir etwas?|Are you missing something?|Ja, mir fehlt mein Telefon.|Yes, I'm missing my phone.
Ist das normal hier?|Is that normal here?|Ja, das ist total normal.|Yes, that's totally normal.
@befehlen
Was machst du danach?|What are you doing afterwards?|Danach gehe ich alleine nach Hause.|Afterwards I'm going home alone.
Kennst du die Regel?|Do you know the rule?|Ja, die Regel ist einfach.|Yes, the rule is simple.
Träumst du viel?|Do you dream a lot?|Ich träume von einer großen Reise.|I dream of a big journey.
Ist das Buch etwas wert?|Is the book worth anything?|Ja, es ist viel wert.|Yes, it's worth a lot.
@zwar
Wie sieht dein Onkel aus?|What does your uncle look like?|Er ist groß und sehr lustig.|He's tall and very funny.
Ist der Weg gefährlich?|Is the path dangerous?|Nein, aber er ist ein bisschen komisch.|No, but it's a bit strange.
Störe ich dich?|Am I disturbing you?|Nein, überhaupt nicht. Super, dass du da bist!|No, not at all. Great that you're here!
Erreichst du den Zug noch?|Will you still catch the train?|Ja, ich erreiche ihn zwar, aber es wird spät.|Yes, I'll catch it, but it'll be late.
@das Wunder
Was kostet das Buch?|How much does the book cost?|Es kostet zwei Euro.|It costs two euros.
Wie war es damals?|What was it like back then?|Damals war alles anders. Unglaublich!|Back then everything was different. Unbelievable!
Wo ist der Rest vom Essen?|Where's the rest of the food?|Irgendwo drüben, im Haus.|Somewhere over there, in the house.
Wollen wir das teilen?|Shall we share that?|Ja, wir teilen es genauso wie gestern.|Yes, we'll share it just like yesterday.
@beruhigen
Warum bist du so still?|Why are you so quiet?|Ich muss nachdenken. Es ist eine schwere Entscheidung.|I have to think. It's a hard decision.
Ist es draußen kalt?|Is it cold outside?|Ja, sehr kalt. Sei vorsichtig!|Yes, very cold. Be careful!
Ist der Laden noch offen?|Is the shop still open?|Ja, er ist noch offen.|Yes, it's still open.
Bist du stolz auf dein Team?|Are you proud of your team?|Ja, besonders auf die Jungen.|Yes, especially of the young ones.
@wovon
Tut dir etwas weh?|Does something hurt?|Ja, mein Kopf tut weh.|Yes, my head hurts.
Müssen wir uns beeilen?|Do we have to hurry?|Ja, sobald es Nacht ist, schließt die Tür.|Yes, as soon as it's night the door closes.
Kannst du dich entscheiden?|Can you decide?|Nochmal, bitte. Ich brauche wenigstens eine Minute.|Again, please. I need at least a minute.
Hast du heute Besuch?|Do you have visitors today?|Ja, meine Mutter kommt zu Besuch.|Yes, my mother is coming to visit.
@solange
Ist das Buch interessant?|Is the book interesting?|Ja, absolut. Es ist sehr interessant.|Yes, absolutely. It's very interesting.
Was ist deine Meinung?|What's your opinion?|Ich muss noch überlegen.|I still have to think about it.
Hast du Schmerzen?|Are you in pain?|Nein, der Schmerz ist weg.|No, the pain is gone.
Ist der Mann hier bekannt?|Is the man known here?|Ja, er ist der Boss vom Markt.|Yes, he's the boss of the market.
@das Geheimnis
Kannst du ein Geheimnis behalten?|Can you keep a secret?|Ja, ich sage es niemand. Ich schwöre!|Yes, I won't tell anyone. I swear!
Wollen wir uns kennenlernen?|Shall we get to know each other?|Gerne! Ich bin auch neu hier.|Gladly! I'm new here too.
Wo verbringst du den Abend?|Where are you spending the evening?|Ich verbringe ihn bei meiner Familie.|I'm spending it with my family.
Nimmst du mich mit?|Will you take me with you?|Ja, ich nehme dich gerne mit.|Yes, I'd be glad to take you with me.
@traurig
Warum bist du traurig?|Why are you sad?|Mein Liebling ist weg.|My darling is gone.
Was feiern wir heute?|What are we celebrating today?|Wir feiern den Geburtstag von meinem Vater.|We're celebrating my father's birthday.
Sprichst du gut Deutsch?|Do you speak German well?|Noch nicht, aber ich lerne jeden Tag Deutsch.|Not yet, but I learn German every day.
Riechst du das?|Can you smell that?|Ja, das riecht wunderschön!|Yes, that smells wonderful!
@die Seele
Bist du jemals hier gewesen?|Have you ever been here?|Nein, das ist das erste Mal.|No, this is the first time.
Willst du aufgeben?|Do you want to give up?|Nein, ich gebe nie auf.|No, I never give up.
Warum rennst du?|Why are you running?|Ich will dich überraschen!|I want to surprise you!
Wie viele Tage hat die Woche?|How many days does the week have?|Sieben Tage.|Seven days.
@verhaften
Bist du verheiratet?|Are you married?|Nein, aber ich habe eine Freundin.|No, but I have a girlfriend.
Was kochst du heute?|What are you cooking today?|Ich koche Essen für alle.|I'm cooking food for everyone.
Bist du schon wach?|Are you awake already?|Ja, ich bin schon lange wach.|Yes, I've been awake for ages.
Hast du den Zug verpasst?|Did you miss the train?|Ja, leider. Ich bin noch unterwegs.|Yes, sadly. I'm still on the way.
@leiden
Wann kommst du zurück?|When are you coming back?|Ich komme morgen zurück.|I'm coming back tomorrow.
Wer ist dein Chef?|Who is your boss?|Mein Chef ist der Mann da drüben.|My boss is the man over there.
Darf ich hier schlafen?|May I sleep here?|Nein, das ist nicht erlaubt.|No, that's not allowed.
Was ist dein Ziel?|What is your goal?|Mein Ziel ist, gut Deutsch zu sprechen.|My goal is to speak German well.
@verzeihen
Ist die Arbeit schwierig?|Is the work difficult?|Ja, aber wir machen sie gemeinsam.|Yes, but we'll do it together.
Was schenkst du deiner Mutter?|What are you giving your mother?|Ich schenke ihr ein Buch.|I'm giving her a book.
Darf ich dich einladen?|May I invite you?|Ja, gern! Danke schön.|Yes, gladly! Thank you very much.
Ist das Zimmer leer?|Is the room empty?|Ja, es ist leer.|Yes, it's empty.
@lösen
Bist du müde?|Are you tired?|Ja, ich bin sehr müde.|Yes, I'm very tired.
Ist das Zimmer sauber?|Is the room clean?|Ja, es ist ganz sauber.|Yes, it's completely clean.
Wo arbeitest du?|Where do you work?|Ich arbeite bei einer kleinen Firma.|I work at a small company.
Bist du heute zuhause?|Are you at home today?|Hoffentlich. Ich will nur schlafen.|Hopefully. I just want to sleep.
@rüber
Hast du Hunger?|Are you hungry?|Ja, ich habe großen Hunger.|Yes, I'm very hungry.
In welche Richtung muss ich gehen?|Which direction do I have to go?|Geh in die Richtung vom Markt.|Go in the direction of the market.
Zahlst du bar?|Are you paying cash?|Ja, ich zahle bar.|Yes, I'm paying cash.
Tschüss! Bis morgen!|Bye! See you tomorrow!|Tschüss! Bis morgen!|Bye! See you tomorrow!
@erwähnen
Ist das Wasser frisch?|Is the water fresh?|Ja, es ist ganz frisch.|Yes, it's completely fresh.
Wann bist du geboren?|When were you born?|Ich bin hier geboren.|I was born here.
Bist du sauer auf mich?|Are you angry with me?|Nein, ich bin nicht sauer.|No, I'm not angry.
Kannst du auf das Baby aufpassen?|Can you look after the baby?|Ja, ich passe auf.|Yes, I'll look after it.
@decken
Ist dein Telefon kaputt?|Is your phone broken?|Ja, es ist leider kaputt.|Yes, unfortunately it's broken.
Was ist der Preis?|What is the price?|Der Preis ist zehn Euro.|The price is ten euros.
Genießt du die Reise?|Are you enjoying the trip?|Ja, ich genieße jeden Tag.|Yes, I enjoy every day.
Wo ist die Bank?|Where is the bank?|Sie ist neben der Schule.|It's next to the school.
@derjenige
Bist du gesund?|Are you healthy?|Ja, ich bin gesund und stark.|Yes, I'm healthy and strong.
Kannst du leise sprechen? Das Baby schläft.|Can you speak quietly? The baby's sleeping.|Ja, ich spreche ganz leise.|Yes, I'll speak very quietly.
Wo ist die Schule?|Where is the school?|Die Schule ist da drüben.|The school is over there.
Kommst du näher?|Are you coming closer?|Ja, ich komme näher.|Yes, I'm coming closer.
@erleben
Wo kann ich parken?|Where can I park?|Du kannst hier parken.|You can park here.
Ist die Stadt weit entfernt?|Is the town far away?|Nein, nur zehn Minuten entfernt.|No, only ten minutes away.
Wann kommst du an?|When are you arriving?|Ich komme um acht an.|I'm arriving at eight.
Willst du das Essen probieren?|Do you want to try the food?|Ja, ich probiere es gern.|Yes, I'd love to try it.
@klopfen
Was machst du an Weihnachten?|What are you doing at Christmas?|An Weihnachten bin ich bei meiner Familie.|At Christmas I'm with my family.
Kannst du mich von der Schule abholen?|Can you pick me up from school?|Ja, ich hole dich um sechs ab.|Yes, I'll pick you up at six.
Warum bist du so nervös?|Why are you so nervous?|Ich muss mich auf die Arbeit vorbereiten.|I have to prepare for work.
Wo wohnt deine Schwester?|Where does your sister live?|Sie wohnt gegenüber von der Schule.|She lives opposite the school.
@schmecken
Schmeckt dir das Essen?|Do you like the food?|Ja, es schmeckt sehr gut.|Yes, it tastes very good.
Was möchtest du bestellen?|What would you like to order?|Ich bestelle einen Kaffee, bitte.|I'll order a coffee, please.
Wo ist der Laden?|Where is the shop?|Gehen Sie rechts, dann weiter.|Go right, then keep going.
Wollen wir uns unterhalten?|Shall we have a chat?|Ja, gerne. Ich habe Zeit für ein Gespräch.|Yes, gladly. I have time for a chat.
@abhauen
Was ist deine Adresse?|What's your address?|Meine Adresse ist Lindenweg drei.|My address is Linden Way three.
Wann stehst du auf?|When do you get up?|Ich stehe um sieben auf.|I get up at seven.
Kommst du mit?|Are you coming along?|Ja, ich komme mit.|Yes, I'm coming along.
Was isst du zum Frühstück?|What do you eat for breakfast?|Ich frühstücke mit Kaffee.|I have coffee for breakfast.
@quatschen
Ist es heute warm?|Is it warm today?|Ja, es ist schön warm.|Yes, it's nicely warm.
Wann wachst du morgens auf?|When do you wake up in the morning?|Ich wache meistens um sieben auf.|I usually wake up at seven.
Was ziehst du heute an?|What are you wearing today?|Ich ziehe etwas Warmes an.|I'm putting on something warm.
Wie kann ich mich entspannen?|How can I relax?|Trink einen Tee und entspann dich.|Drink a tea and relax.
@herein
Ist das Hotel teuer?|Is the hotel expensive?|Nein, es ist nicht so teuer.|No, it's not that expensive.
Wie weit ist es ungefähr?|How far is it roughly?|Ungefähr neun Minuten.|About nine minutes.
Darf ich reinkommen?|May I come in?|Ja, komm herein!|Yes, come in!
Begleitest du mich nach Hause?|Will you walk me home?|Ja, ich begleite dich gern.|Yes, I'll gladly walk you.
@rauskommen
Siehst du gern fern?|Do you like watching TV?|Nein, ich lese lieber.|No, I prefer reading.
Kannst du mein Auto reparieren?|Can you repair my car?|Ja, ich repariere es morgen.|Yes, I'll repair it tomorrow.
Bist du zufrieden mit dem Zimmer?|Are you happy with the room?|Ja, ich bin sehr zufrieden.|Yes, I'm very satisfied.
Woher stammst du?|Where do you come from?|Ich stamme aus einem kleinen Dorf.|I come from a small village.
@die Erfahrung
Kannst du schwimmen?|Can you swim?|Ja, ich schwimme jeden Sommer.|Yes, I swim every summer.
Wo ist das Café?|Where is the café?|Es ist gleich um die Ecke.|It's just around the corner.
Hast du Erfahrung mit Kindern?|Do you have experience with children?|Ja, ich habe viel Erfahrung.|Yes, I have a lot of experience.
Wie groß ist der Garten?|How big is the garden?|Er ist riesig!|It's huge!
@der Gentleman
Treffen wir uns um acht?|Shall we meet at eight?|Ja, einverstanden.|Yes, agreed.
Was machst du am Wochenende?|What are you doing at the weekend?|Ich male ein Bild für meine Mutter.|I'm painting a picture for my mother.
Sprichst du Englisch?|Do you speak English?|Ja, ich spreche Englisch und ein bisschen Deutsch.|Yes, I speak English and a little German.
Ist das fair?|Is that fair?|Nein, das ist nicht fair.|No, that's not fair.
@worum
Worum geht es in dem Buch?|What's the book about?|Es geht um eine alte Familie.|It's about an old family.
Ist der Film langweilig?|Is the film boring?|Nein, er ist gar nicht langweilig.|No, it's not boring at all.
Was studierst du?|What are you studying?|Ich studiere Französisch.|I'm studying French.
Kannst du das bitte wiederholen?|Can you repeat that, please?|Ja, ich wiederhole es langsam.|Yes, I'll repeat it slowly.
@der Nachbar
Wer ist dein Nachbar?|Who's your neighbour?|Mein Nachbar ist ein alter Lehrer.|My neighbour is an old teacher.
Hast du morgen einen Termin?|Do you have an appointment tomorrow?|Ja, ich habe einen Termin beim Arzt.|Yes, I have a doctor's appointment.
Was ist dein Beruf?|What's your job?|Mein Beruf ist Koch.|I'm a cook by profession.
Sparst du für die Reise?|Are you saving for the trip?|Ja, ich spare jeden Monat.|Yes, I save every month.
@anhalten
Wohin fährst du in den Urlaub?|Where are you going on holiday?|Ich fahre in den Urlaub ans Meer.|I'm going on holiday to the sea.
Kannst du hier anhalten?|Can you stop here?|Ja, ich halte gleich an.|Yes, I'll stop in a moment.
Ist das kompliziert?|Is that complicated?|Nein, es ist gar nicht kompliziert.|No, it's not complicated at all.
Weck mich bitte um sieben!|Please wake me at seven!|Okay, ich wecke dich um sieben.|Okay, I'll wake you at seven.
@begehen
Was machst du am Nachmittag?|What are you doing in the afternoon?|Am Nachmittag gehe ich tauchen.|In the afternoon I'm going diving.
Kannst du die Tür aufmachen?|Can you open the door?|Ja, ich mache sie auf.|Yes, I'll open it.
War das ein Zufall?|Was that a coincidence?|Ja, das war reiner Zufall.|Yes, that was pure coincidence.
Kommst du oft hierher?|Do you come here often?|Nein, nur selten.|No, only rarely.
@der Star
Wer ist der Bürgermeister?|Who is the mayor?|Der Bürgermeister ist der Mann mit dem Hut.|The mayor is the man with the hat.
Was machst du normalerweise am Abend?|What do you normally do in the evening?|Normalerweise lese ich ein Buch.|Normally I read a book.
Ist die Straße eng?|Is the street narrow?|Ja, sie ist sehr eng.|Yes, it's very narrow.
Lebt der Fisch noch?|Is the fish still alive?|Ja, er ist noch lebendig.|Yes, it's still alive.
@schieben
Ist der Film spannend?|Is the film exciting?|Ja, er ist sehr spannend.|Yes, it's very exciting.
Kannst du mir Geld leihen?|Can you lend me money?|Ja, ich leihe dir zehn Euro.|Yes, I'll lend you ten euros.
Was ist dein größter Wunsch?|What's your biggest wish?|Mein Wunsch ist, die Welt zu sehen.|My wish is to see the world.
Kannst du das übersetzen?|Can you translate that?|Ja, ich übersetze es dir.|Yes, I'll translate it for you.
@das Programm
Rauchst du?|Do you smoke?|Nein, ich rauche keine Zigarette.|No, I don't smoke cigarettes.
Was machst du nachher?|What are you doing later?|Nachher besuche ich meine Großmutter.|Later I'm visiting my grandmother.
Hast du das kapiert?|Did you get that?|Ja, ich habe es kapiert.|Yes, I got it.
Was ist dein Projekt?|What's your project?|Mein Projekt ist ein kleiner Garten.|My project is a small garden.
@vergleichen
Kannst du mich später anrufen? Ich muss telefonieren.|Can you call me later? I have to make a phone call.|Klar, ich rufe dich in einer Stunde an.|Sure, I'll call you in an hour.
Wann duschst du?|When do you shower?|Ich dusche immer am Morgen.|I always shower in the morning.
Was hast du vor?|What are you planning?|Ich habe vor, meinen Opa zu besuchen.|I'm planning to visit my grandpa.
Übst du jeden Tag?|Do you practise every day?|Ja, ich übe jeden Tag Deutsch.|Yes, I practise German every day.
@bellen
Warum bellt der Hund?|Why is the dog barking?|Er hört ein Geräusch draußen.|He hears a noise outside.
Willst du die Wohnung mieten?|Do you want to rent the flat?|Ja, ich miete sie für ein Jahr.|Yes, I'm renting it for a year.
Wie viel Geld gibst du aus?|How much money do you spend?|Ich gebe nicht viel aus.|I don't spend much.
Interessierst du dich für Kunst?|Are you interested in art?|Ja, Kunst finde ich wunderbar.|Yes, I find art wonderful.
@auftreten
Wann landet das Flugzeug am Flughafen?|When does the plane land at the airport?|Es landet um zehn am Flughafen.|It lands at the airport at ten.
Wohnst du in der Stadt oder auf dem Land?|Do you live in the town or in the country?|Ich wohne auf dem Land.|I live in the country.
Kommst du zum Unterricht?|Are you coming to the lesson?|Ja, selbstverständlich!|Yes, of course!
Bist du eifersüchtig?|Are you jealous?|Nein, ich bin nicht eifersüchtig.|No, I'm not jealous.
@umsonst
Kostet das etwas?|Does that cost anything?|Nein, das ist umsonst.|No, that's free.
Bist du satt?|Are you full?|Ja, danke, ich bin satt.|Yes, thanks, I'm full.
Was machst du am Freitag?|What are you doing on Friday?|Am Freitag trainiere ich.|On Friday I'm training.
Warum sind deine Schuhe so schmutzig?|Why are your shoes so dirty?|Ich war im Garten. Alles war schmutzig.|I was in the garden. Everything was dirty.
@anlügen
Hast du einen Fahrer?|Do you have a driver?|Nein, ich fahre selbst.|No, I drive myself.
Was ist mit deiner Schulter?|What's wrong with your shoulder?|Meine Schulter tut weh.|My shoulder hurts.
Willst du tauschen?|Do you want to swap?|Ja, wir tauschen die Bücher.|Yes, let's swap the books.
Bist du enttäuscht?|Are you disappointed?|Ein bisschen enttäuscht, ja.|A little disappointed, yes.
@beschreiben
Kannst du den Mann beschreiben?|Can you describe the man?|Er war groß und hatte einen Bart.|He was tall and had a beard.
Ist das Essen lecker?|Is the food tasty?|Ja, es ist sehr lecker!|Yes, it's very tasty!
Lohnt sich der Film?|Is the film worth it?|Ja, er lohnt sich sehr.|Yes, it's really worth it.
Hast du dich schon verabschiedet?|Have you said goodbye already?|Ja, ich habe mich verabschiedet.|Yes, I've said goodbye.
@auszeichnen
Was brauchst du noch?|What else do you need?|Ich benötige nur noch die Miete.|I only need the rent now.
Kannst du dir etwas aussuchen?|Can you choose something?|Ja, ich suche mir das rote aus.|Yes, I'll choose the red one.
Ist das Handy praktisch?|Is the phone practical?|Ja, es ist sehr praktisch.|Yes, it's very practical.
Wann hast du ihn zuletzt gesehen?|When did you last see him?|Zuletzt gestern.|Last yesterday.
@summen
Was machst du am Sonntag?|What are you doing on Sunday?|Am Sonntag schlafe ich lange.|On Sunday I sleep in.
Ist das Hotel billig?|Is the hotel cheap?|Ja, es ist ziemlich billig.|Yes, it's quite cheap.
Was machst du abends?|What do you do in the evenings?|Abends lese ich oder koche.|In the evenings I read or cook.
Kann ich dich jederzeit anrufen?|Can I call you any time?|Ja, jederzeit. Kein Problem.|Yes, any time. No problem.
@gratulieren
Darf ich dir gratulieren?|May I congratulate you?|Danke! Ich habe einen neuen Job.|Thanks! I have a new job.
Hast du Geduld?|Do you have patience?|Ja, ich habe viel Geduld.|Yes, I have lots of patience.
Ist das ein Notfall?|Is that an emergency?|Nein, kein Notfall. Alles gut.|No, not an emergency. All good.
Bereust du es?|Do you regret it?|Nein, ich bereue nichts.|No, I regret nothing.
@der Lügner
Was machst du am Samstag?|What are you doing on Saturday?|Am Samstag wasche ich mein Auto.|On Saturday I wash my car.
Bist du hungrig?|Are you hungry?|Ja, ich bin sehr hungrig.|Yes, I'm very hungry.
Welchen Eindruck hast du von der Stadt?|What impression do you have of the town?|Ich habe einen guten Eindruck.|I have a good impression.
Was machst du am Montag?|What are you doing on Monday?|Am Montag fange ich mit der Arbeit an.|On Monday I start work.
@eingehen
Bist du müde? Willst du einschlafen?|Are you tired? Do you want to fall asleep?|Ja, ich schlafe gleich ein.|Yes, I'll fall asleep soon.
Machst du mit?|Are you joining in?|Ja, ich mache gerne mit.|Yes, I'd love to join in.
Wo bist du aufgewachsen?|Where did you grow up?|Ich bin in einem Dorf aufgewachsen.|I grew up in a village.
Wie weit ist es? Ein Kilometer?|How far is it? A kilometre?|Ungefähr zwei Kilometer.|About two kilometres.
@der Feigling
Wie oft putzt du?|How often do you clean?|Ich putze jeden Samstag.|I clean every Saturday.
Kommst du heute vorbei?|Are you dropping by today?|Ja, ich komme am Abend vorbei.|Yes, I'll drop by in the evening.
Bist du neugierig?|Are you curious?|Ja, sehr neugierig!|Yes, very curious!
Gehst du zur Feier?|Are you going to the party?|Ja, danke für die Einladung!|Yes, thanks for the invitation!
@der Schluck
Kannst du mir ein Restaurant empfehlen?|Can you recommend a restaurant to me?|Ja, ich empfehle das Café am Markt.|Yes, I recommend the café at the market.
Wo steigst du aus?|Where are you getting off?|Ich steige am Markt aus.|I'm getting off at the market.
Bist du platt?|Are you worn out?|Ja, ich bin total platt.|Yes, I'm totally worn out.
Sprichst du Spanisch?|Do you speak Spanish?|Nein, aber ich lerne Spanisch.|No, but I'm learning Spanish.
@locken
Wie ist deine Nummer? Ich tippe sie ein.|What's your number? I'll type it in.|Die Zahl ist null, eins, zwei, drei.|The number is zero, one, two, three.
Bist du einverstanden?|Do you agree?|Ja, ich stimme zu.|Yes, I agree.
Welche Farbe magst du?|Which colour do you like?|Ich mag Gelb.|I like yellow.
Wie ist der Geschmack?|How's the taste?|Der Geschmack ist süß und sanft.|The taste is sweet and mild.
@weich
Gehen wir spazieren?|Shall we go for a walk?|Ja, wir gehen im Park spazieren.|Yes, let's go for a walk in the park.
Kommst du wieder?|Will you come back?|Ja, ich komme nächstes Jahr wieder.|Yes, I'll come back next year.
Woher kommst du?|Where are you from?|Ich komme aus Deutschland.|I come from Germany.
Hast du dich verlaufen?|Did you get lost?|Ja, ich habe mich verlaufen.|Yes, I got lost.
@der Pater
Wann essen wir zu Mittag?|When are we having lunch?|Um zwölf, zu Mittag.|At twelve, at midday.
Bist du nass?|Are you wet?|Ja, ich war im Wasser. Ich bin ganz nass.|Yes, I was in the water. I'm completely wet.
Wie viel kostet das?|How much does that cost?|Es kostet fünf Euro.|It costs five euros.
Bist du rechtzeitig angekommen?|Did you arrive on time?|Ja, ich war rechtzeitig da.|Yes, I was there on time.
@die Linie
Willst du umziehen?|Do you want to move house?|Ja, ich ziehe nächsten Monat um.|Yes, I'm moving next month.
Hast du es eilig?|Are you in a hurry?|Ja, ich habe es sehr eilig.|Yes, I'm in a big hurry.
Wie ist der Verkehr heute?|How's the traffic today?|Der Verkehr ist schlimm.|The traffic is bad.
Ist die Idee gut?|Is the idea good?|Die Idee ist genial!|The idea is brilliant!
@bedienen
Hast du den Hund gefüttert?|Have you fed the dog?|Ja, ich habe ihn gefüttert.|Yes, I fed him.
Wo ist das Klo?|Where's the loo?|Das Klo ist hinten links.|The loo is at the back on the left.
Willst du dich ausruhen?|Do you want to rest?|Ja, ich ruhe mich kurz aus.|Yes, I'll rest briefly.
Ist das korrekt?|Is that correct?|Ja, das ist korrekt.|Yes, that's correct.
@verlegen
Ist der Boden trocken?|Is the floor dry?|Ja, er ist trocken.|Yes, it's dry.
Bist du begeistert?|Are you thrilled?|Ja, ich bin total begeistert.|Yes, I'm totally thrilled.
Hast du Internet?|Do you have internet?|Ja, das Internet ist schnell.|Yes, the internet is fast.
Interessierst du dich für Politik?|Are you interested in politics?|Nein, Politik ist nichts für mich.|No, politics isn't for me.
@einnehmen
Musst du heute absagen?|Do you have to cancel today?|Ja, leider muss ich absagen.|Yes, unfortunately I have to cancel.
Was isst du am liebsten?|What do you like eating best?|Am liebsten esse ich bei meiner Mutter.|I like eating at my mother's best.
Wo ist deine Heimat?|Where is your home country?|Meine Heimat ist ein kleines Dorf.|My home is a small village.
Warum hustest du?|Why are you coughing?|Ich bin krank und muss husten.|I'm ill and have to cough.
@braun
Welche Farbe hat dein Hund?|What colour is your dog?|Er ist braun mit weißen Füßen.|He's brown with white feet.
Bringst du etwas mit?|Are you bringing something?|Ja, ich bringe einen Kuchen mit.|Yes, I'm bringing a cake.
Was machst du meistens am Morgen?|What do you mostly do in the morning?|Meistens trinke ich Kaffee.|Mostly I drink coffee.
Ist dein Zimmer ordentlich?|Is your room tidy?|Ja, es ist immer ordentlich.|Yes, it's always tidy.
@einkaufen
Gehst du heute einkaufen?|Are you going shopping today?|Ja, ich gehe gleich einkaufen.|Yes, I'm going shopping in a moment.
Regnet es draußen?|Is it raining outside?|Ja, es regnet schon den ganzen Tag.|Yes, it's been raining all day.
Wie ist die Stimmung?|How is the mood?|Die Stimmung ist super.|The mood is great.
Bist du verlobt?|Are you engaged?|Ja, ich bin seit einem Jahr verlobt.|Yes, I've been engaged for a year.
@männlich
Hast du eine Verabredung heute?|Do you have a date today?|Ja, eine Verabredung zum Essen.|Yes, a dinner date.
Ist das Bett bequem?|Is the bed comfortable?|Ja, sehr bequem.|Yes, very comfortable.
Was ist dir wichtig?|What's important to you?|Die Gesundheit ist mir am wichtigsten.|Health is most important to me.
Magst du Abenteuer?|Do you like adventures?|Ja, ich liebe das Abenteuer.|Yes, I love adventure.
@zeichnen
Was zeichnest du?|What are you drawing?|Ich zeichne das Haus und den Garten.|I'm drawing the house and the garden.
Wann gehen wir los?|When are we setting off?|Wir gehen um neun los.|We're setting off at nine.
Ist es hier friedlich?|Is it peaceful here?|Ja, hier ist es sehr friedlich.|Yes, it's very peaceful here.
Was hast du heute gelernt?|What did you learn today?|Heute war die Lektion über Farben.|Today the lesson was about colours.
@versorgen
Kannst du mir das Buch zurückgeben?|Can you give me the book back?|Ja, ich gebe es dir morgen zurück.|Yes, I'll give it back to you tomorrow.
Willst du hierbleiben?|Do you want to stay here?|Ja, ich bleibe noch eine Woche hier.|Yes, I'm staying here another week.
Können wir das Treffen verschieben?|Can we postpone the meeting?|Ja, wir verschieben es auf Freitag.|Yes, we'll postpone it until Friday.
Gehst du raus?|Are you going out?|Ja, ich gehe kurz raus.|Yes, I'm popping out.
@durchgehen
Bist du immer pünktlich?|Are you always on time?|Ja, ich bin stets pünktlich.|Yes, I'm always punctual.
Wo findet das Fest statt?|Where is the festival taking place?|Es findet auf dem Platz statt.|It's taking place on the square.
Hast du dich erholt?|Have you recovered?|Ja, ich habe mich gut erholt.|Yes, I've recovered well.
Was schlägst du vor?|What do you suggest?|Ich schlage vor, wir essen italienisch.|I suggest we eat Italian.
@der Geruch
Wann steigst du in den Bus ein?|When do you get on the bus?|Ich steige am Markt ein.|I get on at the market.
Was machst du am Donnerstag?|What are you doing on Thursday?|Am Donnerstag habe ich frei.|On Thursday I'm off.
Möchtest du dich bedanken?|Would you like to say thank you?|Ja, ich bedanke mich für alles.|Yes, thank you for everything.
Ist das Kleid rosa?|Is the dress pink?|Ja, es ist rosa.|Yes, it's pink.
@der Beginn
Wohnt jemand nebenan?|Does anyone live next door?|Ja, mein Neffe wohnt nebenan.|Yes, my nephew lives next door.
Wie schmeckt die Torte?|How does the cake taste?|Sie ist köstlich!|It's delicious!
Wie viel kostet ein Kilo Äpfel?|How much does a kilo of apples cost?|Ein Kilo kostet zwei Euro.|A kilo costs two euros.
Machst du die Übung?|Are you doing the exercise?|Ja, ich mache die Übung jetzt.|Yes, I'm doing the exercise now.
@der Experte
Gehst du heute ins Konzert?|Are you going to the concert today?|Ja, das Konzert beginnt um acht.|Yes, the concert starts at eight.
Bist du heute daheim?|Are you at home today?|Ja, ich bin den ganzen Tag daheim.|Yes, I'm at home all day.
Wie war deine Kindheit?|What was your childhood like?|Meine Kindheit war sehr schön.|My childhood was very nice.
Hast du eine Versicherung?|Do you have insurance?|Ja, ich habe eine gute Versicherung.|Yes, I have good insurance.
@servieren
Wie ist deine Laune heute?|How's your mood today?|Meine Laune ist super.|My mood is great.
Hast du Appetit?|Do you have an appetite?|Ja, ich habe großen Appetit.|Yes, I have a big appetite.
Bist du faul heute?|Are you lazy today?|Ein bisschen faul, ja.|A little lazy, yes.
Wo ist der Ausgang?|Where is the exit?|Der Ausgang ist dort hinten.|The exit is back there.
@der Leib
Ist der Platz besetzt?|Is the seat taken?|Nein, er ist frei.|No, it's free.
Wo ist dein Gepäck?|Where's your luggage?|Mein Gepäck ist noch im Auto.|My luggage is still in the car.
Studierst du an der Uni?|Do you study at university?|Ja, ich studiere an der Uni.|Yes, I study at university.
Ist es gemütlich hier?|Is it cosy here?|Ja, sehr gemütlich.|Yes, very cosy.
@innen
Gehst du gern wandern?|Do you like hiking?|Ja, ich wandere jedes Wochenende.|Yes, I hike every weekend.
Kletterst du auf den Berg?|Are you climbing the mountain?|Ja, ich klettere morgen hoch.|Yes, I'm climbing up tomorrow.
Wer ist der Autor?|Who's the author?|Der Autor ist ein alter Mann aus dem Dorf.|The author is an old man from the village.
Was trinkst du bevorzugt?|What do you prefer to drink?|Ich bevorzuge Tee.|I prefer tea.
@auslöschen
Warum ist es so laut?|Why is it so loud?|Der Lärm kommt von der Straße.|The noise comes from the street.
Hilfst du mir aufräumen?|Will you help me tidy up?|Ja, ich räume mit dir auf.|Yes, I'll tidy up with you.
Wie ist die Aussicht?|How's the view?|Die Aussicht ist fantastisch.|The view is fantastic.
Kannst du meinen Text korrigieren?|Can you correct my text?|Ja, ich korrigiere ihn gern.|Yes, I'll gladly correct it.
@brüsten
Was machst du zunächst?|What are you doing first?|Zunächst trinke ich einen Kaffee.|First, I'll have a coffee.
Hast du ein Rezept für Kuchen?|Do you have a recipe for cake?|Ja, ein Rezept von meiner Oma.|Yes, a recipe from my grandma.
Wann hast du Schicht?|When is your shift?|Meine Schicht beginnt um sechs.|My shift starts at six.
Ist er unhöflich?|Is he rude?|Nein, er ist nicht unhöflich.|No, he's not rude.
@vorkommen
Wie viel wiegt das Paket?|How much does the parcel weigh?|Es wiegt ungefähr drei Kilo.|It weighs about three kilos.
Bist du erschöpft?|Are you exhausted?|Ja, ich bin total erschöpft.|Yes, I'm totally exhausted.
Wann reist du ab?|When are you leaving?|Ich reise am Sonntag ab.|I'm leaving on Sunday.
Ist der Tag gut zum Wandern?|Is the day good for hiking?|Es ist ideal!|It's ideal!
@der Überlebende
Ist das Restaurant gut?|Is the restaurant good?|Ja, das Essen ist hervorragend.|Yes, the food is excellent.
Ist die Tür verschlossen?|Is the door locked?|Ja, sie ist verschlossen.|Yes, it's locked.
Was ist auf der Karte?|What's on the card?|Das ist eine Notiz für dich.|That's a note for you.
War das ein Missverständnis?|Was that a misunderstanding?|Ja, nur ein Missverständnis.|Yes, just a misunderstanding.
@sehnen
Bist du erleichtert?|Are you relieved?|Ja, ich bin sehr erleichtert.|Yes, I'm very relieved.
Bist du pleite?|Are you broke?|Ja, diesen Monat bin ich pleite.|Yes, I'm broke this month.
Wie ist die Umgebung?|What's the area like?|Die Umgebung ist ruhig und grün.|The area is quiet and green.
Bist du beleidigt?|Are you offended?|Nein, gar nicht beleidigt.|No, not offended at all.
@die Partei
Kannst du mich zurückrufen?|Can you call me back?|Ja, ich rufe dich gleich zurück.|Yes, I'll call you back right away.
Willst du das ausprobieren?|Do you want to try that?|Ja, ich probiere es aus.|Yes, I'll try it out.
Ist das logisch?|Is that logical?|Ja, das ist logisch.|Yes, that's logical.
Ist er höflich?|Is he polite?|Ja, er ist sehr höflich.|Yes, he's very polite.
@die Wirkung
Musst du noch tanken?|Do you still need to fill up?|Ja, ich muss noch tanken.|Yes, I still need to fill up.
Wann ist deine Ankunft?|When is your arrival?|Meine Ankunft ist im August.|My arrival is in August.
Ist der Tipp hilfreich?|Is the tip helpful?|Ja, er ist sehr hilfreich.|Yes, it's very helpful.
Ist das Haus gruselig?|Is the house creepy?|Ja, ein bisschen gruselig.|Yes, a bit creepy.
@das Kapitel
Hast du Durst?|Are you thirsty?|Ja, ich habe großen Durst.|Yes, I'm very thirsty.
Wo sitzt ihr am Abend?|Where do you sit in the evening?|Im Wohnzimmer, mit der Familie.|In the living room, with the family.
Wie ist das Wetter im Juli?|What's the weather like in July?|Im Juli ist die Hitze groß.|In July the heat is intense.
Wie oft kommst du hierher?|How often do you come here?|Ziemlich häufig, jede Woche.|Quite often, every week.
@der Schmuck
Wann sind die Ferien?|When are the holidays?|Die Ferien beginnen im Juli.|The holidays start in July.
Machen wir einen Ausflug?|Shall we go on an outing?|Ja, ein Ausflug zum See!|Yes, a trip to the lake!
Wo ist der Eingang?|Where is the entrance?|Der Eingang ist links.|The entrance is on the left.
Was machst du am Mittwoch?|What are you doing on Wednesday?|Am Mittwoch habe ich Ausbildung.|On Wednesday I have training.
@schleppen
Hast du einen Führerschein?|Do you have a driving licence?|Ja, ich habe einen Führerschein.|Yes, I have a driving licence.
Nimmst du am Kurs teil?|Are you taking part in the course?|Ja, ich nehme teil.|Yes, I'm taking part.
War das ein Irrtum?|Was that a mistake?|Ja, ein kleiner Irrtum.|Yes, a small error.
Kannst du das Licht ausschalten?|Can you turn off the light?|Ja, ich schalte es aus.|Yes, I'll turn it off.
@die Werbung
Wie ist deine Telefonnummer?|What's your phone number?|Meine Telefonnummer steht auf der Karte.|My phone number is on the card.
Fährst du mit der Bahn?|Are you going by train?|Ja, ich fahre mit der Bahn.|Yes, I'm going by train.
Bist du verwandt mit ihm?|Are you related to him?|Ja, er ist mein Cousin.|Yes, he's my cousin.
Ist er charmant?|Is he charming?|Ja, sehr charmant.|Yes, very charming.
@sozial
Kannst du die Geschichte vorlesen?|Can you read the story aloud?|Ja, ich lese sie vor.|Yes, I'll read it aloud.
Ist es draußen kühl?|Is it cool outside?|Ja, heute ist es kühl.|Yes, it's cool today.
Was machst du zurzeit?|What are you doing at the moment?|Zurzeit arbeite ich in einem Café.|At the moment I work in a café.
Kennst du ein Märchen?|Do you know a fairy tale?|Ja, ich kenne viele Märchen.|Yes, I know many fairy tales.
@eingreifen
Grillen wir heute?|Are we having a barbecue today?|Ja, wir grillen im Garten.|Yes, we're grilling in the garden.
Ist die Arbeit anstrengend?|Is the work tiring?|Ja, sehr anstrengend.|Yes, very tiring.
Kannst du einen Tisch reservieren?|Can you reserve a table?|Ja, ich reserviere für acht Uhr.|Yes, I'll book for eight o'clock.
Ist das Steak gut?|Is the steak good?|Ja, das Steak ist perfekt.|Yes, the steak is perfect.
@umgeben
Wo übernachtest du?|Where are you staying the night?|Ich übernachte bei einem Freund.|I'm staying at a friend's.
In welcher Etage wohnst du?|Which floor do you live on?|In der dritten Etage.|On the third floor.
Machen wir einen Spaziergang?|Shall we go for a walk?|Ja, ein Spaziergang ist eine gute Idee.|Yes, a walk is a good idea.
Bist du entspannt?|Are you relaxed?|Ja, ganz entspannt.|Yes, totally relaxed.
@die Existenz
Was macht ihr im September?|What do you do in September?|Im September ernten wir die Äpfel.|In September we harvest the apples.
Ist das unfair?|Is that unfair?|Ja, das ist total unfair.|Yes, that's totally unfair.
Wie groß ist die Entfernung?|How great is the distance?|Die Entfernung ist zehn Kilometer.|The distance is ten kilometres.
Wohin fährst du?|Where are you going?|Ans Meer, zum Ozean.|To the sea, to the ocean.
@lediglich
Kannst du backen?|Can you bake?|Ja, ich backe gern Brot.|Yes, I like baking bread.
Hat der Zug Verspätung?|Is the train delayed?|Ja, zehn Minuten Verspätung.|Yes, ten minutes late.
Was duftet hier so gut?|What smells so good here?|Das Brot duftet so gut.|The bread smells so good.
Welche Sorte magst du?|Which kind do you like?|Ich mag diese Sorte am liebsten.|I like this kind best.
@eventuell
Kommst du morgen?|Are you coming tomorrow?|Eventuell, ich weiß es noch nicht.|Possibly, I don't know yet.
Wann hast du Geburtstag?|When is your birthday?|Mein Geburtstag ist im Juni.|My birthday is in June.
Isst du gern Frucht?|Do you like eating fruit?|Ja, jede Frucht schmeckt mir.|Yes, I like every fruit.
Bist du unabhängig?|Are you independent?|Ja, ich bin ganz unabhängig.|Yes, I'm completely independent.
@vereinbaren
Können wir einen Termin vereinbaren?|Can we arrange an appointment?|Ja, wir vereinbaren einen Termin für Montag.|Yes, let's arrange one for Monday.
Bist du beruflich hier?|Are you here for work?|Nein, nicht beruflich. Ich mache Urlaub.|No, not for work. I'm on holiday.
Was ist im Zentrum?|What's in the centre?|Im Zentrum gibt es einen Markt.|In the centre there's a market.
Wie ist die Villa?|What's the villa like?|Sie ist groß und reizend.|It's big and charming.
@der Schneider
Wie viel Gehalt bekommst du?|How much salary do you get?|Mein Gehalt ist nicht hoch.|My salary isn't high.
Bist du ledig?|Are you single?|Ja, ich bin ledig.|Yes, I'm single.
Danke vielmals!|Thanks a lot!|Bitte, gern geschehen.|Please, you're welcome.
Zahlst du mit Bargeld?|Are you paying with cash?|Ja, mit Bargeld.|Yes, with cash.
@besoffen
Wo ist die Kasse?|Where is the checkout?|Die Kasse ist vorne.|The checkout is at the front.
Kannst du das aufschreiben?|Can you write that down?|Ja, ich schreibe es auf.|Yes, I'll write it down.
Magst du den Frühling?|Do you like spring?|Ja, der Frühling ist wunderbar.|Yes, spring is wonderful.
Wo kann ich das Auto abstellen?|Where can I park the car?|Du kannst es hier abstellen.|You can park it here.
@die Unschuld
Ist es hier in der Nachbarschaft sicher?|Is it safe here in the neighbourhood?|Ja, die Nachbarschaft ist sehr ruhig.|Yes, the neighbourhood is very quiet.
Gehst du in den Zoo?|Are you going to the zoo?|Ja, mit meinen Kindern.|Yes, with my children.
Kann ich dein Fahrrad borgen?|Can I borrow your bike?|Ja, du kannst es borgen.|Yes, you can borrow it.
Wo ist die Werkstatt?|Where is the workshop?|Die Werkstatt ist hinter dem Haus.|The workshop is behind the house.
@das Element
Bist du elegant heute!|You're elegant today!|Danke! Ich gehe ins Theater.|Thanks! I'm going to the theatre.
Wann hast du Urlaub? Im Oktober?|When is your holiday? In October?|Ja, im Oktober.|Yes, in October.
Kennst du die Melodie?|Do you know the melody?|Ja, die Melodie ist sehr bekannt.|Yes, the melody is very well known.
Was ist der Anlass?|What's the occasion?|Der Anlass ist mein Geburtstag.|The occasion is my birthday.
@der Mönch
Warst du schon im Ausland?|Have you been abroad?|Ja, ich war oft im Ausland.|Yes, I've often been abroad.
Wie ist dein Nachname?|What's your surname?|Mein Nachname ist Weber.|My surname is Weber.
Wie komme ich zum Bahnhof?|How do I get to the station?|Immer geradeaus, dann links.|Straight on, then left.
Ist das altmodisch?|Is that old-fashioned?|Ja, ein bisschen altmodisch.|Yes, a bit old-fashioned.
@der Geheimdienst
Wie ist dein Vorname?|What's your first name?|Mein Vorname ist Lea.|My first name is Lea.
Kann ich das Buch ausleihen?|Can I borrow the book?|Ja, du kannst es ausleihen.|Yes, you can borrow it.
Wo ist das Geld?|Where is the money?|In der Schublade.|In the drawer.
Wer ist der Schriftsteller?|Who is the writer?|Der Schriftsteller wohnt in Berlin.|The writer lives in Berlin.
@geeignet
Gehst du regelmäßig zum Sport?|Do you go to sports regularly?|Ja, regelmäßig zweimal pro Woche.|Yes, regularly twice a week.
Ist der Weg geeignet für Kinder?|Is the path suitable for children?|Ja, er ist gut geeignet.|Yes, it's well suited.
Pardon, ist hier frei?|Pardon, is this seat free?|Ja, bitte, setz dich.|Yes, please, sit down.
Welche Route nehmen wir?|Which route are we taking?|Wir nehmen die Route am Fluss.|We'll take the route by the river.
@gönnen
Frierst du?|Are you cold?|Ja, ich friere ein bisschen.|Yes, I'm a bit cold.
Gehst du gern in die Oper?|Do you like going to the opera?|Ja, die Oper ist wunderbar.|Yes, the opera is wonderful.
Was riecht so gut?|What smells so good?|Der Duft kommt aus der Küche.|The scent is coming from the kitchen.
Hast du schon eingepackt?|Have you packed already?|Nein, ich packe heute Abend ein.|No, I'm packing tonight.
@der Nacken
Hast du ein Hobby?|Do you have a hobby?|Ja, mein Hobby ist Kochen.|Yes, my hobby is cooking.
Wie viel Trinkgeld gibt man hier?|How much tip do you give here?|Ungefähr zehn Prozent Trinkgeld.|About ten per cent tip.
Ist der Eintritt kostenlos?|Is admission free?|Ja, der Eintritt ist kostenlos.|Yes, admission is free.
Bist du unsicher?|Are you unsure?|Ja, ich bin noch unsicher.|Yes, I'm still unsure.
@das Datum
Welches Datum ist heute?|What's the date today?|Heute ist der zweite November.|Today is the second of November.
Bist du nüchtern?|Are you sober?|Ja, ganz nüchtern.|Yes, completely sober.
Wann reinigst du die Wohnung?|When do you clean the flat?|Ich reinige sie jeden Samstag.|I clean it every Saturday.
Wohnst du südlich vom Fluss?|Do you live south of the river?|Ja, südlich vom Fluss.|Yes, south of the river.
@zischen
Was machst du am Feiertag?|What are you doing on the holiday?|Am Feiertag besuche ich meine Eltern.|On the holiday I'm visiting my parents.
Hast du das Passwort?|Do you have the password?|Nein, ich habe das Passwort vergessen.|No, I've forgotten the password.
Was ist im Dezember?|What's in December?|Im Dezember ist Weihnachten.|In December it's Christmas.
Wie findest du das Kleid?|What do you think of the dress?|Es ist entzückend!|It's delightful!
@die Perle
Wann ist euer Hochzeitstag?|When is your wedding anniversary?|Unser Hochzeitstag ist im Mai.|Our wedding anniversary is in May.
Bist du fit?|Are you fit?|Ja, ich bin ganz fit.|Yes, I'm quite fit.
Was studierst du? Hast du ein Studium?|What are you studying? Are you at university?|Ja, mein Studium ist Geschichte.|Yes, I'm studying history.
Auf Wiederhören!|Goodbye! (on the phone)|Auf Wiederhören!|Goodbye!
@die Geste
Bist du Tourist hier?|Are you a tourist here?|Ja, ich bin Tourist.|Yes, I'm a tourist.
Ist die Tür automatisch?|Is the door automatic?|Ja, sie öffnet automatisch.|Yes, it opens automatically.
Kannst du nachfragen?|Can you ask?|Ja, ich frage gleich nach.|Yes, I'll ask in a moment.
Ist das Bild kostbar?|Is the picture precious?|Ja, es ist sehr kostbar.|Yes, it's very precious.
@die Mutti
Bist du kreativ?|Are you creative?|Ja, ich male und schreibe.|Yes, I paint and write.
Darf ich dich fotografieren?|May I photograph you?|Ja, du darfst mich fotografieren.|Yes, you may photograph me.
Wie ist die Kälte hier im März?|How's the cold here in March?|Im März ist es noch kalt.|In March it's still cold.
Ist der Raum verfügbar?|Is the room available?|Ja, er ist morgen verfügbar.|Yes, it's available tomorrow.
@speichern
Hast du die Datei gespeichert?|Have you saved the file?|Ja, ich habe sie gespeichert.|Yes, I've saved it.
Hast du dich angemeldet?|Have you registered?|Ja, ich habe mich angemeldet.|Yes, I've registered.
Möchtest du eine Cola?|Would you like a cola?|Ja, eine Cola, bitte.|Yes, a cola, please.
Bist du arbeitslos?|Are you unemployed?|Nein, ich habe eine Stelle.|No, I have a job.
@der Pfad
Schläfst du gut?|Do you sleep well?|Nein, leider schlafe ich schlecht.|No, sadly I sleep badly.
Wann fährt der Zug ab?|When does the train leave?|Er fährt um halb neun ab.|It leaves at half past eight.
Bewirbst du dich für die Stelle?|Are you applying for the job?|Ja, ich bewerbe mich.|Yes, I'm applying.
Entschuldigung, wo ist der Ausgang?|Sorry, where's the exit?|Da vorne, rechts.|Up there, on the right.
@kritisch
Wohin fahrt ihr in die Flitterwochen?|Where are you going on your honeymoon?|In den Flitterwochen fahren wir in die Schweiz.|On our honeymoon we're going to Switzerland.
Was machst du übermorgen?|What are you doing the day after tomorrow?|Übermorgen habe ich frei.|The day after tomorrow I'm off.
Ist die Auswahl groß?|Is the selection big?|Ja, die Auswahl ist riesig.|Yes, the selection is huge.
Sind wir jetzt quitt?|Are we even now?|Ja, wir sind quitt.|Yes, we're even.
@braten
Was brätst du da?|What are you frying there?|Ich brate Kartoffeln.|I'm frying potatoes.
Wann hast du Feierabend?|When do you finish work?|Ich habe um fünf Feierabend.|I finish at five.
Wie viele Leute kommen? Kennst du die Anzahl?|How many people are coming? Do you know the number?|Die Anzahl ist ungefähr zwanzig.|The number is about twenty.
Wo ist der Standort?|Where is the location?|Der Standort ist am Bahnhof.|The location is at the station.
@der Kern
Ist das Hotel günstig?|Is the hotel cheap?|Ja, es ist ziemlich günstig.|Yes, it's quite reasonable.
Kannst du das notieren?|Can you note that down?|Ja, ich notiere es.|Yes, I'll note it down.
Wann ist die Saison?|When is the season?|Die Saison beginnt im Sommer.|The season starts in summer.
Hast du eine Gewohnheit am Morgen?|Do you have a morning habit?|Ja, meine Gewohnheit ist ein Spaziergang.|Yes, my habit is a walk.
@isolieren
Ist der Eintritt gratis?|Is entry free of charge?|Ja, heute ist alles gratis.|Yes, today everything is free.
Ist das Essen fad?|Is the food bland?|Ja, ein bisschen fad.|Yes, a little bland.
Ist es draußen eiskalt?|Is it ice-cold outside?|Ja, heute ist es eiskalt.|Yes, it's freezing today.
Kommst du mit?|Are you coming along?|Ja, ich gehe mit.|Yes, I'll go with you.
@der Winkel
Bist du ängstlich?|Are you anxious?|Nein, ich bin nicht ängstlich.|No, I'm not anxious.
Warst du schon in Wien?|Have you been to Vienna?|Ja, im Januar war ich in Wien.|Yes, I was in Vienna in January.
Was sammelst du?|What do you collect?|Ich habe eine Sammlung von Büchern.|I have a collection of books.
Hast du eine Empfehlung?|Do you have a recommendation?|Ja, ich empfehle die Suppe.|Yes, I recommend the soup.
@herrje
Wann kommst du heim?|When are you coming home?|Ich komme um sieben heim.|I'm coming home at seven.
Wo ist die Halle?|Where is the hall?|Die Halle ist im Norden.|The hall is in the north.
Hast du einen Spitznamen?|Do you have a nickname?|Ja, mein Spitzname ist Max.|Yes, my nickname is Max.
Wo kaufst du Lebensmittel?|Where do you buy groceries?|Ich kaufe Lebensmittel auf dem Markt.|I buy groceries at the market.
@vollbringen
Fährst du mit? Willst du mitfahren?|Are you coming along? Do you want a ride?|Ja, ich fahre gern mit.|Yes, I'd love a ride.
Hast du Geschwister?|Do you have siblings?|Ja, ich habe zwei Geschwister.|Yes, I have two siblings.
Wie oft warst du schon hier?|How often have you been here?|Mehrmals, vielleicht fünf Mal.|Several times, maybe five times.
Ist sie fleißig?|Is she hard-working?|Ja, sehr fleißig.|Yes, very hard-working.
@ähneln
Ist Wien die Hauptstadt?|Is Vienna the capital?|Ja, Wien ist die Hauptstadt.|Yes, Vienna is the capital.
Wo ist der Schalter?|Where is the counter?|Der Schalter ist dort links.|The counter is over there on the left.
Ähnelst du deiner Mutter?|Do you look like your mother?|Ja, ich ähnele ihr sehr.|Yes, I look a lot like her.
Hast du Sehnsucht nach Hause?|Are you homesick?|Ja, ich habe große Sehnsucht.|Yes, I'm very homesick.
@die Zusammenarbeit
Wie lange ist dein Aufenthalt?|How long is your stay?|Mein Aufenthalt ist zwei Wochen.|My stay is two weeks.
Kann ich ein Autogramm haben?|Can I have an autograph?|Ja, gerne. Hier ist mein Autogramm.|Yes, gladly. Here's my autograph.
Hast du schon ausgepackt?|Have you unpacked already?|Ja, ich habe alles ausgepackt.|Yes, I've unpacked everything.
Wann ist dein Geburtstag? Im Februar?|When is your birthday? In February?|Ja, im Februar.|Yes, in February.
@angeklagt
Kannst du die Liste ausfüllen?|Can you fill in the list?|Ja, ich fülle es aus.|Yes, I'll fill it out.
Wie lange hast du gewartet?|How long did you wait?|Stundenlang!|For hours!
Was kostet die Reparatur?|What does the repair cost?|Die Reparatur kostet hundert Euro.|The repair costs a hundred euros.
Wie viel kostet es insgesamt?|How much does it cost in total?|Insgesamt zwanzig Euro.|Twenty euros in total.
@überaus
Ist der Bus zuverlässig?|Is the bus reliable?|Ja, er ist sehr zuverlässig.|Yes, it's very reliable.
Wer ist das? Dein Schwager?|Who's that? Your brother-in-law?|Ja, das ist mein Schwager.|Yes, that's my brother-in-law.
Wie viel Liter Milch brauchen wir?|How many litres of milk do we need?|Wir brauchen zwei Liter.|We need two litres.
Ist das Päckchen für mich?|Is the little parcel for me?|Ja, das Päckchen ist für dich.|Yes, the parcel is for you.
@das Shirt
Hast du ein Haustier?|Do you have a pet?|Ja, eine Katze.|Yes, a cat.
Bist du wütend?|Are you angry?|Nein, ich bin nicht wütend.|No, I'm not angry.
In welchem Stockwerk wohnst du?|Which floor do you live on?|Im zweiten Stockwerk.|On the second floor.
Bist du verknallt?|Do you have a crush?|Ja, ich bin total verknallt.|Yes, I've got a huge crush.
@schiefgehen
Was kann schiefgehen?|What can go wrong?|Nichts, alles wird gut.|Nothing, everything will be fine.
Strickst du gern?|Do you like knitting?|Ja, ich stricke einen Schal.|Yes, I'm knitting a scarf.
Ist das Frühstück inklusive?|Is breakfast included?|Ja, das Frühstück ist inklusive.|Yes, breakfast is included.
Bist du deprimiert?|Are you depressed?|Nein, nur ein bisschen müde.|No, just a bit tired.
@die Flut
Kannst du das auswendig?|Do you know that by heart?|Ja, ich kann es auswendig.|Yes, I know it by heart.
Wie lange ist die Dauer vom Kurs?|How long does the course last?|Die Dauer ist drei Monate.|It lasts three months.
Bist du frustriert?|Are you frustrated?|Ja, ein bisschen frustriert.|Yes, a bit frustrated.
Warum verspätest du dich?|Why are you running late?|Der Bus hat sich verspätet.|The bus was late.
@der Vertrag
Hast du den Vertrag unterschrieben?|Have you signed the contract?|Ja, ich habe ihn unterschrieben.|Yes, I've signed it.
Welche Jahreszeit magst du?|Which season do you like?|Ich mag den Herbst am liebsten.|I like autumn best.
Hast du eine Unterkunft?|Do you have accommodation?|Ja, ich habe ein Zimmer im Hotel.|Yes, I have a room in a hotel.
Bist du geduldig?|Are you patient?|Ja, sehr geduldig.|Yes, very patient.
@übertreffen
Vermietest du die Wohnung?|Are you letting the flat?|Ja, ich vermiete sie ab Mai.|Yes, I'm letting it from May.
Wann kommst du? Demnächst?|When are you coming? Soon?|Ja, demnächst.|Yes, soon.
Tschüss! Bis bald!|Bye! See you soon!|Tschüss und gute Reise!|Bye and have a good trip!
Hast du einen Zeitplan?|Do you have a schedule?|Ja, mein Zeitplan ist voll.|Yes, my schedule is full.
@psychisch
Wie ist dein Arbeitsplatz?|What's your workplace like?|Mein Arbeitsplatz ist ruhig.|My workplace is quiet.
Gehst du zur Veranstaltung?|Are you going to the event?|Ja, ich gehe zur Veranstaltung.|Yes, I'm going to the event.
Sitzen wir auf der Veranda?|Shall we sit on the porch?|Ja, auf der Veranda ist es schön.|Yes, it's nice on the porch.
Ist das Haus uralt?|Is the house ancient?|Ja, es ist uralt.|Yes, it's ancient.
@der Wechsel
Hast du Kleingeld?|Do you have small change?|Ja, ich habe etwas Kleingeld.|Yes, I have some small change.
Bist du allergisch?|Are you allergic?|Ja, ich bin allergisch gegen Nüsse.|Yes, I'm allergic to nuts.
Wohin gehen wir? Ins Einkaufszentrum?|Where are we going? To the shopping centre?|Ja, ins Einkaufszentrum.|Yes, to the shopping centre.
Wie oft gehst du ins Museum?|How often do you go to the museum?|Gelegentlich, wenn es eine Ausstellung gibt.|Occasionally, when there's an exhibition.
@durchbrechen
Was machst du in deiner Freizeit?|What do you do in your free time?|In meiner Freizeit lese ich.|In my free time I read.
Wo ist unser Treffpunkt?|Where's our meeting point?|Der Treffpunkt ist am Brunnen.|The meeting point is at the fountain.
Machst du ein Nickerchen?|Are you taking a nap?|Ja, ein kurzes Nickerchen.|Yes, a short nap.
Verreist du im Sommer?|Are you going away in summer?|Ja, ich verreise nach Italien.|Yes, I'm travelling to Italy.
@aufzeichnen
Hast du einen Mitbewohner?|Do you have a flatmate?|Ja, mein Mitbewohner heißt Paul.|Yes, my flatmate is called Paul.
Hast du einen Balkon?|Do you have a balcony?|Ja, einen kleinen Balkon.|Yes, a small balcony.
Kennst du eine Abkürzung?|Do you know a shortcut?|Ja, die Abkürzung geht durch den Park.|Yes, the shortcut goes through the park.
Ist der Ton nervig?|Is the sound annoying?|Ja, sehr nervig.|Yes, very annoying.
@staunen
Möchtest du ein Dessert?|Would you like a dessert?|Ja, gern ein Dessert.|Yes, I'd love a dessert.
Ist die Matratze bequem?|Is the mattress comfortable?|Ja, die Matratze ist weich.|Yes, the mattress is soft.
Was ist die Spezialität hier?|What's the speciality here?|Die Spezialität ist Fisch.|The speciality is fish.
Ist der Plan realistisch?|Is the plan realistic?|Ja, er ist realistisch.|Yes, it's realistic.
@die Anordnung
Hast du einen Ratschlag für mich?|Do you have a piece of advice for me?|Mein Ratschlag ist: Sprich jeden Tag Deutsch.|My advice is: speak German every day.
Was ist der Höhepunkt der Reise?|What's the highlight of the trip?|Der Höhepunkt ist die Galerie.|The highlight is the gallery.
Machst du Überstunden?|Do you do overtime?|Ja, heute mache ich eine Überstunde.|Yes, today I'm doing an hour of overtime.
Fährst du auf der Autobahn?|Are you driving on the motorway?|Ja, auf der Autobahn ist es schneller.|Yes, it's faster on the motorway.
@hinüber
Wie ist das Hotelzimmer?|How's the hotel room?|Das Hotelzimmer ist exzellent.|The hotel room is excellent.
Machst du eine Diät?|Are you on a diet?|Ja, ich mache eine Diät.|Yes, I'm on a diet.
Schaust du heute vorbei?|Are you dropping by today?|Ja, ich schaue am Abend vorbei.|Yes, I'll drop by in the evening.
Wann ist die Miete fällig?|When is the rent due?|Die Miete ist am Ersten fällig.|The rent is due on the first.
@der Nachfolger
Ist das Essen ausreichend?|Is the food enough?|Ja, es ist ausreichend für alle.|Yes, it's enough for everyone.
Wie lange dauert der Flug?|How long is the flight?|Anderthalb Stunden.|An hour and a half.
Isst du Fisch roh?|Do you eat fish raw?|Nein, nie roh.|No, never raw.
Kannst du mir das Geld überweisen?|Can you transfer the money to me?|Ja, ich überweise es morgen.|Yes, I'll transfer it tomorrow.
@Kuba
Wie ist die Landschaft?|What's the landscape like?|Die Landschaft ist wunderschön.|The landscape is beautiful.
Weißt du die Uhrzeit?|Do you know the time?|Ja, es ist halb drei.|Yes, it's half past two.
Ist das entscheidend?|Is that decisive?|Ja, das ist entscheidend.|Yes, that's crucial.
Kannst du dich erkundigen?|Can you make enquiries?|Ja, ich erkundige mich beim Bahnhof.|Yes, I'll ask at the station.
@die Literatur
Magst du Literatur?|Do you like literature?|Ja, ich lese viel Literatur.|Yes, I read a lot of literature.
Ist das sinnvoll?|Does that make sense?|Ja, das ist sinnvoll.|Yes, that makes sense.
Wie alt ist er? Dreißig?|How old is he? Thirty?|Nein, fünfzig.|No, fifty.
Machen wir einen Kompromiss?|Shall we make a compromise?|Ja, ein Kompromiss ist gut.|Yes, a compromise is good.
@fortgehen
Wie viel Gramm Mehl brauchst du?|How many grams of flour do you need?|Ich brauche hundert Gramm.|I need a hundred grams.
Ist das Geräusch lästig?|Is the noise annoying?|Ja, es ist sehr lästig.|Yes, it's very annoying.
Gehen wir ins Café?|Shall we go to the café?|Ja, ins Café um die Ecke.|Yes, to the café around the corner.
Was ist da hinten? Dahinten?|What's back there?|Dahinten ist der Bahnhof.|Back there is the station.
@herhören
Was ist das maximal?|What's the maximum?|Maximal zehn Personen.|Ten people at most.
Wer ist der Trauzeuge?|Who's the best man?|Mein Bruder ist der Trauzeuge.|My brother is the best man.
Bitteschön, dein Kaffee.|Here you go, your coffee.|Danke schön!|Thank you very much!
Was machst du am Wochenende?|What are you doing at the weekend?|Am Wochenende gehen wir essen.|At the weekend we're going out to eat.
@anstelle
Wo ist das Begräbnis?|Where is the funeral?|Das Begräbnis ist bei der Kirche.|The funeral is at the church.
Bist du in einem Verein?|Are you in a club?|Ja, ich bin in einem Verein.|Yes, I'm in a club.
Bist du unruhig?|Are you restless?|Ja, ein bisschen unruhig.|Yes, a little restless.
Wann fahren wir los?|When are we leaving?|Wir fahren um acht los.|We're leaving at eight.
`;
// Grammar moments: one short lesson per village, with a little test.
// q: [question, right answer, wrong, wrong]
window.GRAMMAR=[
{t:'sein: bin, bist, ist',en:'"to be" changes with the person. It\'s the most used verb in German.',rows:[['ich','bin','I am'],['du','bist','you are'],['er / sie / es','ist','he / she / it is'],['wir','sind','we are'],['ihr','seid','you (all) are'],['sie / Sie','sind','they are / you are (polite)']],
 q:[['Ich ___ hier.','bin','bist','sind'],['Du ___ mein Freund.','bist','bin','ist'],['Das ___ mein Haus.','ist','sind','bin'],['Wir ___ Freunde.','sind','ist','seid']]},
{t:'ein / eine und kein',en:'"a" is ein (der, das words) or eine (die words). "Not a / no" is kein / keine.',rows:[['der Hund','ein Hund','kein Hund'],['die Uhr','eine Uhr','keine Uhr'],['das Buch','ein Buch','kein Buch']],
 q:[['Das ist ___ Uhr. (die Uhr)','eine','ein','einen'],['Ich habe ___ Auto. (no car)','kein','nicht','keine'],['Er hat ___ Hund. (der Hund)','einen','eine','ein'],['Das ist ___ Uhr. (not a watch)','keine','kein','nicht']]},
{t:'Verben: ich mache, du machst',en:'Present tense: take the stem (mach-) and add the ending for the person.',rows:[['ich','mache','-e'],['du','machst','-st'],['er / sie / es','macht','-t'],['wir','machen','-en'],['ihr','macht','-t'],['sie / Sie','machen','-en']],
 q:[['Du ___ viel. (machen)','machst','machen','macht'],['Er ___ das Buch. (brauchen)','braucht','brauchst','brauche'],['Wir ___ jetzt. (kommen)','kommen','kommt','kommst'],['Ich ___ etwas. (hören)','höre','hört','hören']]},
{t:'der → den (Akkusativ)',en:'The thing you do something to (the object) changes der → den. die and das stay the same.',rows:[['der Hund','Ich sehe den Hund.','I see the dog.'],['die Uhr','Ich sehe die Uhr.','I see the watch.'],['das Haus','Ich sehe das Haus.','I see the house.'],['ein Hund','Ich habe einen Hund.','I have a dog.']],
 q:[['Ich brauche ___ Kaffee. (der Kaffee)','den','der','dem'],['Siehst du ___ Tür? (die Tür)','die','den','der'],['Er hat ___ Bruder. (a brother)','einen','ein','eine'],['Wir nehmen ___ Auto. (das Auto)','das','den','dem']]},
{t:'Das Verb an Platz 2',en:'In a statement the verb is always the 2nd thing. If you start with a time or place, the subject moves behind the verb.',rows:[['Ich gehe heute.','','I go today.'],['Heute gehe ich.','','Today I go. (not: Heute ich gehe)'],['Am Abend gehen wir weg.','','In the evening we go away.']],
 q:[['Morgen ___ ich nach Hause.','fahre','ich fahre','fahren'],['Heute ___ es gut.','ist','es ist','sind'],['Am Abend ___ wir.','essen','wir essen','esst'],['Jetzt ___ ich hier.','bin','ich bin','ist']]},
{t:'mein, dein, sein, ihr',en:'"my, your, his, her, our…" work like ein: add -e for die words (meine Mutter), -en for der words as object (meinen Bruder).',rows:[['ich','mein Hund / meine Uhr','my'],['du','dein Haus / deine Uhr','your'],['er / es','sein Buch / seine Frau','his / its'],['sie','ihr Auto / ihre Mutter','her'],['wir','unser Haus / unsere Schule','our'],['ihr / Sie','euer Kind / Ihr Haus','your (all) / your (polite)']],
 q:[['Das ist ___ Mutter. (my)','meine','mein','meinen'],['Ist das ___ Hund? (your, du)','dein','deine','deinen'],['Anna sucht ___ Uhr. (her)','ihre','seine','ihr'],['Tom ruft ___ Vater an. (his)','seinen','sein','seine'],['Wo ist ___ Auto? (polite)','Ihr','dein','Ihre']]},
{t:'können, müssen + Verb am Ende',en:'With können, müssen, wollen, dürfen, sollen, the second verb goes to the end in its basic form.',rows:[['Ich kann das machen.','','I can do that.'],['Du musst heute arbeiten.','','You must work today.'],['Wir wollen nach Hause gehen.','','We want to go home.']],
 q:[['Ich muss heute ___.','arbeiten','arbeite','gearbeitet'],['Kannst du mir ___?','helfen','hilfst','hilf'],['Er will das Buch ___.','lesen','liest','gelesen'],['Wir ___ morgen kommen.','können','kann','könnt']]},
{t:'Perfekt: ich habe gemacht',en:'To talk about the past: haben (or sein for moving) + the past participle at the end (ge-...-t / ge-...-en).',rows:[['machen','Ich habe gemacht.','I did / have done'],['essen','Ich habe gegessen.','I ate'],['gehen','Ich bin gegangen.','I went (moving → sein)'],['fahren','Wir sind gefahren.','We drove']],
 q:[['Ich habe Kaffee ___. (trinken)','getrunken','trinke','trinken'],['Wir ___ nach Berlin gefahren.','sind','haben','ist'],['Hast du das Buch ___? (lesen)','gelesen','gelest','lesen'],['Er ___ viel gearbeitet.','hat','ist','habe']]},
{t:'mit dem, mit der (Dativ)',en:'After mit, bei, von, zu, aus, nach: der → dem, die → der, das → dem.',rows:[['der Freund','mit dem Freund','with the friend'],['die Mutter','mit der Mutter','with the mother'],['das Auto','mit dem Auto','by car'],['zu + dem','zum Arzt','to the doctor']],
 q:[['Ich fahre mit ___ Auto. (das Auto)','dem','den','das'],['Er wohnt bei ___ Oma. (die Oma)','der','die','dem'],['Wir kommen aus ___ Haus. (das Haus)','dem','das','den'],['Ich gehe ___ Arzt.','zum','zur','zu der']]},
{t:'Trennbare Verben: anrufen',en:'Many verbs have a front part (an-, auf-, mit-, ein-...) that jumps to the end of the sentence.',rows:[['anrufen','Ich rufe dich an.','I call you.'],['aufstehen','Ich stehe um sieben auf.','I get up at seven.'],['mitkommen','Kommst du mit?','Are you coming along?'],['einkaufen','Wir kaufen heute ein.','We shop today.']],
 q:[['Ich ___ dich morgen an. (anrufen)','rufe','anrufe','rufen'],['Wann stehst du ___?','auf','an','mit'],['Er kauft heute ___. (einkaufen)','ein','an','auf'],['Kommst du ___? (mitkommen)','mit','an','ein']]},
{t:'Imperativ: Komm! Kommen Sie!',en:'To tell someone to do something: du-form without -st (Komm!), ihr-form (Kommt!), polite form with Sie after the verb (Kommen Sie!).',rows:[['kommen','Komm! / Kommt! / Kommen Sie!','come!'],['warten','Warte bitte!','wait, please!'],['geben','Gib mir das Buch!','give me the book! (e → i)'],['sein','Sei ruhig! / Seien Sie ruhig!','be quiet!'],['aufmachen','Mach die Tür auf!','open the door!']],
 q:[['___ bitte langsam! (sprechen, du)','Sprich','Sprichst','Sprechen du'],['___ Sie bitte Platz! (nehmen)','Nehmen','Nimm','Nehmt'],['___ mir bitte das Buch! (geben, du)','Gib','Gibst','Geben'],['Kinder, ___ leise! (sein, ihr)','seid','sei','sind'],['Mach bitte das Fenster ___!','zu','zum','an']]},
{t:'mich / mir, dich / dir',en:'Pronouns change too. Akkusativ (object): mich, dich, ihn, sie, es, uns, euch. Dativ (to/for someone, after mit, helfen, gefallen…): mir, dir, ihm, ihr, uns, euch, ihnen.',rows:[['ich','Er sieht mich. / Er hilft mir.','me'],['du','Ich liebe dich. / Ich gebe dir das.','you'],['er','Ich kenne ihn. / Ich danke ihm.','him'],['sie','Ich frage sie. / Ich schreibe ihr.','her'],['wir','Sie besucht uns. / Das gefällt uns.','us']],
 q:[['Kannst du ___ helfen? (me)','mir','mich','ich'],['Ich sehe ___ morgen. (you, du)','dich','dir','du'],['Das Buch gehört ___. (him)','ihm','ihn','er'],['Wir besuchen ___ am Sonntag. (him)','ihn','ihm','er'],['Wie geht es ___? (her)','ihr','sie','ihm']]},
{t:'weil, dass: Verb am Ende',en:'After weil (because), dass (that), wenn (when/if) and ob (whether), the verb goes to the very end.',rows:[['Ich bleibe, weil ich müde bin.','','I stay because I am tired.'],['Ich weiß, dass du kommst.','','I know that you are coming.'],['Sag mir, ob es regnet.','','Tell me whether it is raining.']],
 q:[['Ich lerne Deutsch, weil ich in Berlin ___.','wohne','wohnen','wohne ich'],['Er sagt, dass er heute keine Zeit ___.','hat','haben','hat er'],['Ich komme, wenn ich ___ bin.','fertig','fertig bin ich','bin fertig'],['Weißt du, ob der Zug ___?','kommt','kommt er','kommen']]},
{t:'in den Park / im Park',en:'in, an, auf, über, unter, vor, hinter, neben, zwischen: Wohin? (movement to a place) → Akkusativ. Wo? (location) → Dativ.',rows:[['Wohin?','Ich gehe in den Park.','I go into the park. (Akk)'],['Wo?','Ich bin im Park.','I am in the park. (Dat)'],['Wohin?','Ich lege das Buch auf den Tisch.','I put the book on the table.'],['Wo?','Das Buch liegt auf dem Tisch.','The book lies on the table.'],['Wohin?','Häng das Bild an die Wand!','Hang the picture on the wall!']],
 q:[['Wir gehen heute in ___ Kino. (das Kino)','das','dem','den'],['Die Katze schläft unter ___ Tisch. (der Tisch)','dem','den','der'],['Ich stelle die Flasche auf ___ Tisch.','den','dem','der'],['Das Bild hängt an ___ Wand. (die Wand)','der','die','den'],['Er fährt in ___ Stadt. (die Stadt)','die','der','dem']]},
{t:'größer, am größten',en:'Comparing: add -er (schneller), the best is am …-sten. Short words often get an umlaut (alt → älter). Irregular: gut → besser → am besten, viel → mehr → am meisten, gern → lieber → am liebsten.',rows:[['schnell','schneller → am schnellsten','fast'],['alt','älter → am ältesten','old'],['gut','besser → am besten','good'],['viel','mehr → am meisten','much'],['gern','lieber → am liebsten','gladly'],['so … wie','Er ist so groß wie ich. / größer als ich','as … as / bigger than']],
 q:[['Der Zug ist ___ als das Auto. (schnell)','schneller','schnell','am schnellsten'],['Mein Bruder ist älter ___ ich.','als','wie','dann'],['Kaffee trinke ich gern, Tee trinke ich ___.','lieber','mehr gern','gerner'],['Das ist das ___ Essen der Stadt. (gut)','beste','besser','gutste'],['Anna ist so alt ___ Tom.','wie','als','so']]},
{t:'Präteritum: war, hatte, ging',en:'In stories, books and the news, the past is often the Präteritum. sein → war, haben → hatte, modal verbs → konnte, musste, wollte. Regular verbs add -te (machte); strong verbs change (ging, kam, sah).',rows:[['sein','ich war, du warst, er war','was'],['haben','ich hatte, wir hatten','had'],['können','ich konnte, er musste, sie wollte','could, had to, wanted'],['machen','ich machte, sie spielten','made, played'],['gehen / kommen','er ging, sie kam, wir sahen','went, came, saw']],
 q:[['Gestern ___ ich krank. (sein)','war','bin','wäre'],['Wir ___ keine Zeit. (haben)','hatten','hatte','haben'],['Er ___ nicht kommen. (können)','konnte','kann','könnte'],['Sie ___ in die Stadt. (gehen)','ging','gang','gehte'],['Damals ___ die Kinder im Garten. (spielen)','spielten','spielte','spielen']]},
{t:'sich freuen, sich waschen',en:'Reflexive verbs need a pronoun that points back to the subject: ich freue mich, du freust dich, er/sie freut sich, wir freuen uns, ihr freut euch, sie freuen sich.',rows:[['sich freuen','Ich freue mich auf das Wochenende.','I look forward to the weekend.'],['sich setzen','Setz dich!','Sit down!'],['sich interessieren','Er interessiert sich für Musik.','He is interested in music.'],['sich waschen','Wir waschen uns.','We wash ourselves.'],['Dativ','Ich wasche mir die Hände.','I wash my hands.']],
 q:[['Ich freue ___ sehr. ','mich','mir','sich'],['Er interessiert ___ für Sport.','sich','ihn','ihm'],['Wir treffen ___ um acht.','uns','euch','sich'],['Hast du ___ schon die Zähne geputzt?','dir','dich','sich'],['Setzt ___ bitte! (ihr)','euch','uns','sich']]},
{t:'der gute Mann, ein guter Mann',en:'Adjectives before a noun get endings. After der/die/das: mostly -e (der gute Wein), but -en in many other cases (den guten Wein, mit dem guten Wein). After ein, the adjective shows the gender: ein guter Wein, ein gutes Bier. With no article it shows the case: guter Wein, kaltes Wasser.',rows:[['der / ein (Nom.)','der alte Mann / ein alter Mann','m.'],['das / ein (Nom.)','das kleine Kind / ein kleines Kind','n.'],['die / eine','die neue Stadt / eine neue Stadt','f.'],['Akkusativ m.','Ich sehe den alten / einen alten Mann.','-en'],['Dativ','mit dem kleinen Kind / mit einer neuen Freundin','always -en'],['ohne Artikel','kaltes Wasser, frische Milch, mit heißem Tee','shows the case']],
 q:[['Das ist ein ___ Auto. (neu)','neues','neue','neuen'],['Ich kaufe einen ___ Tisch. (groß)','großen','großer','große'],['Der ___ Hund schläft. (klein)','kleine','kleiner','kleinen'],['Sie wohnt in einer ___ Wohnung. (schön)','schönen','schöne','schönes'],['Ich trinke gern ___ Kaffee. (schwarz)','schwarzen','schwarzer','schwarze']]},
{t:'Futur: ich werde …',en:'werden + infinitive at the end talks about the future or a guess: Ich werde morgen arbeiten. Er wird wohl krank sein. (In daily life Germans often just use the present: Morgen arbeite ich.) werden alone means "to become".',rows:[['Futur','Ich werde dich anrufen.','I will call you.'],['Vermutung','Sie wird schon zu Hause sein.','She is probably home already.'],['werden = become','Er wird Arzt. / Es wird kalt.','He is becoming a doctor. / It is getting cold.'],['Formen','ich werde, du wirst, er wird, wir werden','I will…']],
 q:[['Ich ___ dir morgen helfen.','werde','wird','wirst'],['___ du am Samstag kommen?','Wirst','Wird','Werdet'],['Es wird morgen ___. (regnen)','regnen','regnet','geregnet'],['Im Herbst ___ es früher dunkel.','wird','werdet','werde'],['Wir werden das Problem ___.','lösen','lösten','gelöst haben werden']]},
{t:'Relativsätze: der Mann, der …',en:'A relative clause describes a noun. The relative pronoun (der, die, das, den, dem, deren…) has the gender of the noun and the case of its role in the clause. The verb goes to the end.',rows:[['Nom.','Der Mann, der dort steht, ist mein Lehrer.','the man who is standing there'],['Akk.','Der Film, den ich gesehen habe, war gut.','the film that I saw'],['Dat.','Die Frau, der ich helfe, ist nett.','the woman whom I help'],['Präp.','Das Haus, in dem ich wohne, ist alt.','the house in which I live'],['Plural','Die Leute, die hier arbeiten, …','the people who work here']],
 q:[['Das ist der Freund, ___ mir geholfen hat.','der','den','dem'],['Wo ist das Buch, ___ du gekauft hast?','das','den','die'],['Die Stadt, in ___ ich wohne, ist klein.','der','die','dem'],['Der Mann, ___ ich das Geld gegeben habe, …','dem','den','der'],['Kennst du die Frau, die dort ___?','steht','steht sie','stehen']]},
{t:'warten auf – worauf? darauf!',en:'Many verbs have a fixed preposition: warten auf, denken an, sich freuen über/auf, Angst haben vor, sich interessieren für. Ask with wo(r)+prep (Worauf wartest du?) and point back with da(r)+prep (Ich warte darauf.). For people: Auf wen wartest du?',rows:[['warten auf + Akk','Ich warte auf den Bus. – Worauf? – Darauf.','wait for'],['denken an + Akk','Ich denke an dich. / Ich denke daran.','think of'],['Angst haben vor + Dat','Sie hat Angst vor Hunden. – Wovor?','be afraid of'],['sich kümmern um','Wer kümmert sich um das Kind?','take care of'],['träumen von','Ich träume von einem Haus am Meer. – Wovon?','dream of']],
 q:[['Ich warte ___ meine Freundin.','auf','für','an'],['___ denkst du? – An den Urlaub.','Woran','Worauf','Wovon'],['Er hat Angst ___ dem Hund.','vor','von','für'],['Freust du dich auf die Reise? – Ja, ich freue mich sehr ___.','darauf','daran','dafür'],['Sie interessiert sich ___ Politik.','für','an','über']]},
{t:'Konjunktiv II: ich würde, ich hätte',en:'For wishes, polite requests and unreal situations: würde + infinitive, or the special forms wäre, hätte, könnte, müsste, sollte. Wenn ich Zeit hätte, würde ich kommen.',rows:[['würde','Ich würde gern reisen.','I would like to travel.'],['wäre / hätte','Wenn ich reich wäre, hätte ich ein Boot.','If I were rich, I would have a boat.'],['könnte','Könnten Sie mir bitte helfen?','Could you help me, please?'],['sollte','Du solltest mehr schlafen.','You should sleep more.'],['Wunsch','Wenn ich doch nur mehr Zeit hätte!','If only I had more time!']],
 q:[['Wenn ich Zeit ___, käme ich mit.','hätte','habe','hatte'],['___ Sie mir bitte das Salz geben?','Könnten','Können sie','Konnten'],['Ich ___ gern ein Eis essen.','würde','werde','wurde'],['Wenn das Wetter schön ___, gingen wir schwimmen.','wäre','war','ist'],['Du ___ zum Arzt gehen. (advice)','solltest','sollst','solltet']]},
{t:'Passiv: Das Haus wird gebaut',en:'When the action is more important than who does it: werden + past participle. Das Auto wird repariert. Who does it: von + Dativ (von dem Mechaniker).',rows:[['Aktiv','Der Mechaniker repariert das Auto.','The mechanic repairs the car.'],['Passiv','Das Auto wird repariert.','The car is being repaired.'],['mit von','Das Buch wird von vielen Leuten gelesen.','The book is read by many people.'],['Plural','Hier werden Brötchen verkauft.','Rolls are sold here.'],['man','Hier spricht man Deutsch. = Hier wird Deutsch gesprochen.','German is spoken here.']],
 q:[['Das Haus ___ gerade gebaut.','wird','ist','werdet'],['In der Schweiz ___ vier Sprachen gesprochen.','werden','wird','sind'],['Die Briefe werden morgen ___. (schicken)','geschickt','schicken','schickt'],['Das Essen wird ___ meinem Vater gekocht.','von','vom','durch den'],['Der Patient ___ operiert.','wird','werden','würde']]},
{t:'zu + Infinitiv, um … zu',en:'After many verbs and phrases (versuchen, vergessen, Lust haben, es ist schwer…) the second verb takes zu at the end: Ich versuche, pünktlich zu sein. Separable verbs: anzurufen. um … zu = in order to; ohne … zu = without …ing; statt … zu = instead of …ing.',rows:[['zu','Ich habe keine Lust, heute zu arbeiten.','I don\'t feel like working today.'],['trennbar','Vergiss nicht, mich anzurufen!','Don\'t forget to call me!'],['um … zu','Ich lerne Deutsch, um in Wien zu arbeiten.','… in order to work in Vienna.'],['ohne … zu','Er ging, ohne etwas zu sagen.','He left without saying anything.'],['statt … zu','Statt zu lernen, schläft er.','Instead of studying, he sleeps.']],
 q:[['Es ist schwer, Deutsch ___ lernen.','zu','um','für'],['Ich spare Geld, ___ ein Auto zu kaufen.','um','für','damit'],['Vergiss nicht, die Tür ___!','abzuschließen','zu abschließen','abschließen'],['Er geht nach Hause, ohne ___ zu bezahlen.','etwas','um','statt'],['Ich habe keine Zeit, dich ___ besuchen.','zu','um','–']]},
{t:'Genitiv: das Auto meines Vaters',en:'The Genitiv shows belonging: des / eines (+ -s or -es on der/das nouns), der / einer for die and plural. In speech people often say "von dem". Also after wegen, trotz, während, statt, innerhalb.',rows:[['der Vater','das Auto des Vaters / meines Vaters','the father\'s car'],['das Kind','der Name des Kindes','the child\'s name'],['die Stadt','die Mitte der Stadt','the centre of the city'],['wegen','wegen des Wetters','because of the weather'],['trotz / während','trotz des Regens, während der Woche','despite the rain, during the week']],
 q:[['Das ist das Haus ___ Lehrers.','des','dem','der'],['Wegen ___ Regens bleiben wir zu Hause.','des','dem','den'],['Die Farbe ___ Tür ist rot.','der','des','die'],['Trotz ___ Kälte gehen wir spazieren. (die Kälte)','der','die','des'],['Während ___ Films darf man nicht sprechen.','des','dem','der']]},
{t:'Plusquamperfekt, nachdem, als',en:'The past before the past: hatte/war + participle. Nachdem ich gegessen hatte, ging ich spazieren. als = one time in the past (Als ich klein war…); wenn = repeatedly or in the present/future; bevor = before.',rows:[['Plusquamperfekt','Ich hatte schon gegessen.','I had already eaten.'],['mit sein','Der Zug war schon abgefahren.','The train had already left.'],['nachdem','Nachdem er angekommen war, rief er an.','After he had arrived, he called.'],['als','Als ich klein war, wohnten wir in Wien.','When I was small, we lived in Vienna.'],['bevor','Bevor du gehst, mach das Licht aus.','Before you go, turn off the light.']],
 q:[['Als wir ankamen, ___ der Film schon begonnen.','hatte','hat','war'],['Nachdem sie gegessen hatte, ___ sie spazieren.','ging','geht','gegangen'],['___ ich ein Kind war, hatte ich einen Hund.','Als','Wenn','Wann'],['Der Zug ___ schon abgefahren.','war','hatte','wurde'],['Immer ___ es regnet, bleibe ich zu Hause.','wenn','als','wann']]},
{t:'Passiv: wurde gebaut, muss gemacht werden',en:'Past passive: wurde + participle (Das Haus wurde 1900 gebaut.). Perfect passive: ist … worden. With modal verbs: muss/kann + participle + werden at the end.',rows:[['Präteritum','Die Brücke wurde 1950 gebaut.','The bridge was built in 1950.'],['Perfekt','Der Dieb ist gefangen worden.','The thief has been caught.'],['Modalverb','Das muss heute erledigt werden.','That must be done today.'],['können','Die Tür kann nicht geöffnet werden.','The door cannot be opened.'],['Zustand','Die Tür ist geschlossen.','The door is closed. (state)']],
 q:[['Das Buch ___ 1950 geschrieben.','wurde','wird','würde'],['Die Rechnung muss bis Freitag bezahlt ___.','werden','wurde','worden'],['Der Brief ist schon geschickt ___.','worden','geworden','werden'],['Hier darf nicht geraucht ___.','werden','worden','wird'],['Die Kinder ___ vom Vater abgeholt.','wurden','wurde','worden']]},
{t:'Konjunktiv I: Er sagt, er sei krank',en:'Indirect speech in the news and formal writing: Er sagt, er sei krank. Sie meint, sie habe keine Zeit. Most common forms: sei, habe, werde, könne, müsse. If it looks like the present, use würde/hätte instead.',rows:[['sein','Er sagt, er sei müde.','He says he is tired.'],['haben','Sie erklärt, sie habe keine Zeit.','She explains she has no time.'],['werden','Der Minister sagt, es werde besser.','The minister says it will get better.'],['können','Er behauptet, er könne nichts dafür.','He claims it\'s not his fault.'],['Vergangenheit','Sie sagt, sie habe ihn gesehen.','She says she saw him.']],
 q:[['Der Arzt sagt, der Patient ___ gesund.','sei','ist gewesen','wäre gewesen'],['Sie behauptet, sie ___ das nicht gewusst.','habe','hat','hätten'],['Laut Polizei ___ niemand verletzt worden.','sei','ist','wäre'],['Er sagt, er ___ morgen kommen.','werde','wird','würden'],['Der Sprecher erklärt, man ___ das Problem lösen.','könne','kann','konnte']]},
{t:'hätte gemacht, wäre gekommen',en:'Unreal past (regret, "would have"): hätte/wäre + participle. Wenn ich das gewusst hätte, wäre ich gekommen. With modal verbs: hätte … machen müssen/können.',rows:[['hätte','Ich hätte dich angerufen.','I would have called you.'],['wäre','Wir wären gern gekommen.','We would have liked to come.'],['wenn','Wenn du früher gekommen wärst, hättest du ihn gesehen.','If you had come earlier, you would have seen him.'],['Modalverb','Du hättest mich fragen sollen.','You should have asked me.'],['Bedauern','Hätte ich doch mehr gelernt!','If only I had studied more!']],
 q:[['Wenn ich Zeit gehabt ___, hätte ich dir geholfen.','hätte','wäre','habe'],['Wir ___ gern gekommen, aber wir waren krank.','wären','hätten','würden'],['Du hättest das nicht sagen ___.','sollen','gesollt','sollten'],['Wenn der Zug pünktlich gewesen wäre, ___ ich nicht zu spät gekommen.','wäre','hätte','würde'],['___ ich das nur früher gewusst!','Hätte','Wäre','Würde']]},
{t:'obwohl, trotzdem, je … desto',en:'Linking ideas at B2: obwohl (although, verb at end) vs. trotzdem (nevertheless, verb in position 2). Pairs: entweder … oder, weder … noch, sowohl … als auch, nicht nur … sondern auch, je … desto, zwar … aber.',rows:[['obwohl','Obwohl es regnet, gehen wir spazieren.','Although it is raining, we go for a walk.'],['trotzdem','Es regnet. Trotzdem gehen wir spazieren.','It is raining. We go anyway.'],['je … desto','Je mehr ich lerne, desto mehr verstehe ich.','The more I learn, the more I understand.'],['weder … noch','Er trinkt weder Kaffee noch Tee.','He drinks neither coffee nor tea.'],['sowohl … als auch','Sie spricht sowohl Deutsch als auch Englisch.','She speaks both German and English.'],['zwar … aber','Das Hotel ist zwar teuer, aber schön.','The hotel is expensive, but nice.']],
 q:[['___ er müde ist, arbeitet er weiter.','Obwohl','Trotzdem','Weil'],['Ich bin krank. ___ gehe ich zur Arbeit.','Trotzdem','Obwohl','Weil'],['Je länger ich warte, ___ nervöser werde ich.','desto','je','als'],['Ich habe weder Zeit ___ Geld.','noch','oder','nicht'],['Das Essen war nicht nur billig, ___ auch gut.','sondern','aber','oder']]}
];
// Travel diary: a few lines per village, written with that village's words.
window.DIARY=[
[['Ich bin in Lindenau.','I am in Lindenau.'],['Hier ist ein Haus, ein Hund und eine Schule.','Here is a house, a dog and a school.'],['Alle hier sind gut. Ich habe viel Kaffee.','Everyone here is good. I have a lot of coffee.'],['Ich will mehr sehen!','I want to see more!']],
[['Heute bin ich wieder los.','Today I set off again.'],['Ich verstehe schon etwas.','I already understand something.'],['Die Musik am Abend war schön.','The music in the evening was nice.'],['Ich glaube, der Weg wird lang.','I think the way will be long.']],
[['Ich schreibe mein erstes Wort in dieses Buch.','I am writing my first word in this book.'],['Die Stadt ist groß und die Leute reden schnell.','The town is big and the people talk fast.'],['Ich habe ein Foto vom Platz gemacht.','I took a photo of the square.'],['Morgen lerne ich weiter.','Tomorrow I will keep learning.']],
[['Die Leute hier sind lustig und nett.','The people here are funny and nice.'],['Ich habe heute viel gelernt, aber ich bin müde.','I learned a lot today, but I am tired.'],['Ich vergesse fast nichts mehr.','I hardly forget anything any more.'],['Hoffentlich schlafe ich gut.','Hopefully I will sleep well.']],
[['Ich habe in einem Café Kaffee bestellt, auf Deutsch!','I ordered coffee in a café, in German!'],['Der Mann im Café hat mich verstanden.','The man in the café understood me.'],['Am Nachmittag war ich am See.','In the afternoon I was at the lake.'],['Ich bin stolz auf mich.','I am proud of myself.']],
[['Heute war ein langer Tag.','Today was a long day.'],['Ich habe mit vielen Menschen gesprochen.','I spoke with many people.'],['Manchmal fehlen mir noch Wörter, aber das ist normal.','Sometimes I still lack words, but that is normal.'],['Ich übe jeden Abend.','I practise every evening.']],
[['Ich verstehe jetzt fast alles im Alltag.','I now understand almost everything in daily life.'],['Beim Einkaufen spreche ich nur Deutsch.','When shopping I speak only German.'],['Die Aussicht vom Hügel war fantastisch.','The view from the hill was fantastic.'],['Ich fühle mich hier wie zu Hause.','I feel at home here.']],
[['Heute habe ich einen Ausflug gemacht.','Today I went on an outing.'],['Der Zug hatte Verspätung, aber das war egal.','The train was late, but that didn\'t matter.'],['Ich habe einen Termin vereinbart, ganz allein.','I arranged an appointment, all on my own.'],['Mein Deutsch wird jeden Tag besser.','My German gets better every day.']],
[['Ich habe mich für einen Kurs angemeldet.','I signed up for a course.'],['Die Leute sprechen schnell, aber ich komme mit.','People speak fast, but I keep up.'],['Am Feierabend plaudere ich mit den Nachbarn.','After work I chat with the neighbours.'],['Ich habe keine Angst mehr vor Fehlern.','I am no longer afraid of mistakes.']],
[['Ich bin in der Stadt angekommen.','I have arrived in the city.'],['5000 Wörter: Ich kann jetzt mit allen sprechen.','5000 words: now I can talk with everyone.'],['Die Reise war lang, aber jeder Tag hat sich gelohnt.','The journey was long, but every day was worth it.'],['Jetzt beginnt das echte Abenteuer.','Now the real adventure begins.']]
];
window.STORIES=[
{t:'Tom und sein Hund',lines:[
['Das ist Tom.','This is Tom.'],
['Tom hat ein Haus und einen Hund.','Tom has a house and a dog.'],
['Der Hund ist sehr gut.','The dog is very good.'],
['Tom und der Hund gehen zu der Schule.','Tom and the dog go to the school.'],
['Aber der Hund will nicht in die Schule, er will Essen.','But the dog doesn\'t want to go into the school, he wants food.'],
['Dann gehen sie nach Hause.','Then they go home.']],
q:[['Was hat Tom?','What does Tom have?','ein Haus und einen Hund','ein Auto und ein Buch','eine Uhr und ein Telefon'],
['Wie ist der Hund?','What is the dog like?','sehr gut','nicht gut','kein Hund'],
['Was will der Hund?','What does the dog want?','Essen','Wasser','ein Buch'],
['Was machen sie dann?','What do they do then?','Sie gehen nach Hause.','Sie gehen in die Schule.','Sie machen nichts.']]},
{t:'Ein Tag bei meinem Bruder',lines:[
['Heute ist Lisa bei ihrem Bruder.','Today Lisa is at her brother\'s.'],
['Ihr Bruder hat ein Haus und einen Hund.','Her brother has a house and a dog.'],
['Am Morgen gibt es Kaffee, und sie reden lange.','In the morning there is coffee and they talk for a long time.'],
['Dann gehen sie mit dem Hund raus.','Then they go out with the dog.'],
['Lisa erzählt von ihrer Arbeit, und ihr Bruder hört gut zu.','Lisa talks about her work, and her brother listens well.'],
['Am Abend essen alle zusammen.','In the evening everyone eats together.'],
['In der Nacht schläft Lisa schnell.','At night Lisa falls asleep fast.'],
['Aber am Morgen sagt sie: „Ich komme wieder!“','But in the morning she says: "I\'ll come again!"']],
q:[['Wo ist Lisa heute?','Where is Lisa today?','bei ihrem Bruder','in der Schule','bei ihrer Mutter'],
['Was gibt es am Morgen?','What is there in the morning?','Kaffee','Wasser','nichts'],
['Was erzählt Lisa?','What does Lisa talk about?','etwas von ihrer Arbeit','etwas von ihrem Hund','etwas von ihrem Auto'],
['Was sagt Lisa am Morgen?','What does Lisa say in the morning?','Ich komme wieder!','Ich will nach Hause.','Ich bin allein.']]},
{t:'Auf dem Markt',lines:[
['Jeden Morgen gibt es in Krämersbach einen kleinen Markt.','Every morning there is a small market in Krämersbach.'],
['Paul geht früh los, denn er will Brötchen kaufen.','Paul sets off early because he wants to buy bread rolls.'],
['Die Brötchen dort sind sehr gut, aber heute sind nur noch fünf da.','The rolls there are very good, but today there are only five left.'],
['Paul kauft alle fünf und bezahlt drei Euro.','Paul buys all five and pays three euros.'],
['Dann trifft er seine Freundin Mia.','Then he meets his friend Mia.'],
['Mia sagt: „Komm, wir trinken einen Kaffee im Café!“','Mia says: "Come on, let\'s have a coffee in the café!"'],
['Sie sitzen eine Stunde zusammen und reden über die Woche.','They sit together for an hour and talk about the week.'],
['Paul gibt Mia zwei Brötchen.','Paul gives Mia two rolls.'],
['Mia lacht und sagt: „Danke, du bist so nett!“','Mia laughs and says: "Thanks, you\'re so kind!"'],
['Zu Hause ist Paul glücklich: Der Tag war schön.','At home Paul is happy: it was a lovely day.']],
q:[['Wann gibt es den Markt?','When is the market?','jeden Morgen','jeden Abend','nur einmal im Jahr'],
['Was will Paul kaufen?','What does Paul want to buy?','Brötchen','Kaffee','ein Buch'],
['Wie viele Brötchen sind noch da?','How many rolls are left?','fünf','zwei','zehn'],
['Wen trifft Paul?','Whom does Paul meet?','seine Freundin Mia','seinen Bruder','seinen Vater'],
['Was gibt Paul Mia?','What does Paul give Mia?','zwei Brötchen','einen Kaffee','drei Euro']]},
{t:'Das alte Haus am Wasser',lines:[
['In Mühlenfurt steht ein altes Haus am Wasser.','In Mühlenfurt there is an old house by the water.'],
['Früher hat dort eine große Familie gewohnt.','In the past a big family lived there.'],
['Heute wohnt dort niemand mehr, und die Tür ist kaputt.','Today nobody lives there any more and the door is broken.'],
['Die Kinder sagen, in dem Haus gibt es einen Geist.','The children say there\'s a ghost in the house.'],
['Eines Abends hört Jonas etwas in dem Haus.','One evening Jonas hears something in the house.'],
['Er hat ein bisschen Angst, aber er geht trotzdem rein.','He is a bit scared, but he goes in anyway.'],
['Im Haus ist es dunkel und kalt.','Inside the house it is dark and cold.'],
['Plötzlich sieht er zwei Augen.','Suddenly he sees two eyes.'],
['Es ist kein Geist, sondern ein kleiner Hund!','It isn\'t a ghost but a little dog!'],
['Der Hund hat Hunger und ist ganz allein.','The dog is hungry and all alone.'],
['Jonas nimmt ihn mit nach Hause und gibt ihm Wasser und Essen.','Jonas takes him home and gives him water and food.'],
['Seit diesem Tag heißt der Hund „Geist“.','Since that day the dog has been called "Ghost".']],
q:[['Wo steht das Haus?','Where is the house?','am Wasser','auf dem Markt','in der Schule'],
['Was sagen die Kinder?','What do the children say?','Es gibt dort einen Geist.','Dort wohnt eine Familie.','Dort gibt es Geld.'],
['Wie ist es im Haus?','What is it like in the house?','dunkel und kalt','schön und groß','laut und voll'],
['Was findet Jonas?','What does Jonas find?','einen kleinen Hund','einen alten Mann','eine Uhr'],
['Wie heißt der Hund jetzt?','What is the dog called now?','Geist','Jonas','Tom']]},
{t:'Das Gewitter am Berg',lines:[
['Lena und ihr Bruder Max wollten auf den höchsten Berg bei Steinalm steigen.','Lena and her brother Max wanted to climb the highest mountain near Steinalm.'],
['Am Morgen war der Himmel blau und die Sonne schien.','In the morning the sky was blue and the sun was shining.'],
['Sie nahmen Wasser und Brötchen mit.','They took water and bread rolls with them.'],
['Der Weg war lang, und nach drei Stunden waren sie sehr müde.','The path was long, and after three hours they were very tired.'],
['Auf einmal wurde der Himmel dunkel und der Wind wurde stark.','All of a sudden the sky went dark and the wind got strong.'],
['Max sagte: „Wir müssen sofort zurück, das Wetter wird schlecht.“','Max said: "We have to go back right away, the weather is getting bad."'],
['Aber Lena wollte unbedingt bis nach oben gehen.','But Lena really wanted to go all the way up.'],
['Dann kam der Regen.','Then the rain came.'],
['Jetzt hatte auch Lena Angst.','Now Lena was scared too.'],
['Sie fanden ein kleines Haus und warteten dort eine Stunde.','They found a small house and waited there for an hour.'],
['Der Regen war so stark, dass sie fast nichts sehen konnten.','The rain was so heavy that they could hardly see anything.'],
['Als der Regen aufhörte, gingen sie langsam zurück ins Dorf.','When the rain stopped, they slowly walked back to the village.'],
['Zu Hause tranken sie heißen Tee.','At home they drank hot tea.'],
['Lena lachte: „Nächstes Mal fragen wir vorher, wie das Wetter wird.“','Lena laughed: "Next time we\'ll ask first what the weather will be like."']],
q:[['Was wollten Lena und Max machen?','What did Lena and Max want to do?','auf einen Berg steigen','im See schwimmen','in die Stadt fahren'],
['Wie war das Wetter am Morgen?','What was the weather like in the morning?','sonnig','kalt','sehr schlecht'],
['Wer wollte zuerst zurück?','Who wanted to go back first?','Max','Lena','beide'],
['Wo haben sie gewartet?','Where did they wait?','in einem kleinen Haus','unter einem Baum','im Auto'],
['Was will Lena beim nächsten Mal tun?','What does Lena want to do next time?','vorher nach dem Wetter fragen','früher aufstehen','allein gehen']]},
{t:'Ein Brief aus dem Hafen',lines:[
['Liebe Oma,','Dear Grandma,'],
['seit zwei Wochen wohne ich jetzt in Möwenhafen.','I\'ve been living in Möwenhafen for two weeks now.'],
['Die Stadt liegt direkt am Meer, und überall riecht es nach Fisch und Meer.','The town is right by the sea, and everywhere smells of fish and sea.'],
['Ich arbeite in einem kleinen Restaurant am Wasser.','I work in a small restaurant by the water.'],
['Mein Chef heißt Herr Petersen und war früher Kapitän.','My boss is called Mr Petersen and used to be a captain.'],
['Er erzählt jeden Tag Geschichten von seinen Reisen.','Every day he tells stories about his travels.'],
['Die Arbeit ist hart, weil wir oft bis Mitternacht arbeiten.','The work is tiring because we often work until midnight.'],
['Aber die Kollegen sind nett, und ich lerne jeden Tag neue Wörter.','But my colleagues are nice and I learn new words every day.'],
['Am Montag habe ich frei.','On Mondays I have the day off.'],
['Dann gehe ich am Strand spazieren oder fahre mit dem Schiff auf die Insel.','Then I go for a walk on the beach or take the boat to the island.'],
['Letzte Woche habe ich dort viele Vögel gesehen!','Last week I saw lots of birds there!'],
['Leider ist meine Wohnung sehr klein und ziemlich teuer.','Unfortunately my flat is very small and quite expensive.'],
['Ich suche deshalb eine neue Wohnung, vielleicht mit einer Freundin zusammen.','So I\'m looking for a new flat, perhaps together with a friend.'],
['Im Sommer möchte ich dich gern besuchen.','In summer I\'d love to visit you.'],
['Wie geht es dir und deinem Garten?','How are you and your garden?'],
['Viele Grüße, deine Sophie','Best wishes, your Sophie']],
q:[['Wie lange wohnt Sophie schon in Möwenhafen?','How long has Sophie lived in Möwenhafen?','seit zwei Wochen','seit zwei Jahren','seit einem Tag'],
['Was war Herr Petersen früher?','What was Mr Petersen before?','Kapitän','Koch','Lehrer'],
['Warum ist die Arbeit hart?','Why is the work hard?','Sie arbeiten oft bis Mitternacht.','Der Chef ist nicht nett.','Sie muss viel laufen.'],
['Was macht Sophie am Montag?','What does Sophie do on Mondays?','Sie hat frei und geht spazieren.','Sie arbeitet im Restaurant.','Sie besucht ihre Oma.'],
['Was findet Sophie an ihrer Wohnung nicht gut?','What doesn\'t Sophie like about her flat?','Sie ist klein und teuer.','Sie ist zu weit vom Meer.','Sie ist laut.']]},
{t:'Das erste Semester',lines:[
['Als Ali nach Bücherberg kam, kannte er niemanden.','When Ali came to Bücherberg, he didn\'t know anyone.'],
['Er hatte einen Platz an der Universität bekommen, um Medizin zu studieren.','He had got a place at the university to study medicine.'],
['In der ersten Woche hat er sich ziemlich allein gefühlt.','In the first week he felt quite lonely.'],
['Die Kurse waren voll, und die Professoren sprachen sehr schnell.','The classes were full and the professors spoke very fast.'],
['Oft verstand er nur die Hälfte.','Often he only understood half.'],
['Deshalb nahm er alle Kurse mit dem Handy auf und hörte sie abends noch einmal.','So he recorded all the classes on his phone and listened to them again in the evening.'],
['In der Bibliothek lernte er dann Clara kennen.','Then in the library he got to know Clara.'],
['Sie studierte auch Medizin und kam aus einem kleinen Dorf in den Bergen.','She was also studying medicine and came from a small village in the mountains.'],
['Clara schlug vor, zusammen mit anderen zu lernen.','Clara suggested studying together with others.'],
['Jeden Donnerstag trafen sie sich mit vier anderen Studenten in einem Café.','Every Thursday they met four other students in a café.'],
['Sie erklärten sich gegenseitig die schwierigen Aufgaben.','They explained the difficult tasks to each other.'],
['Ali konnte gut mit Computern arbeiten, Clara konnte besser erklären.','Ali was good with computers, Clara was better at explaining.'],
['Nach ein paar Wochen merkte Ali, dass er immer mehr verstand.','After a few weeks Ali noticed that he understood more and more.'],
['Am Ende des Jahres schrieben sie eine schwere Prüfung.','At the end of the year they took a hard exam.'],
['Ali war sehr nervös, weil er Angst hatte, sie nicht zu bestehen.','Ali was very nervous because he was afraid of not passing it.'],
['Aber er hat die Prüfung mit einer guten Note bestanden.','But he passed the exam with a good mark.'],
['Zur Feier hat die ganze Gruppe zusammen gekocht.','To celebrate the whole group cooked together.'],
['Ali dachte: „Hier bin ich nicht mehr fremd.“','Ali thought: "I\'m not a stranger here any more."']],
q:[['Was studiert Ali?','What does Ali study?','Medizin','Musik','Englisch'],
['Warum hat Ali die Kurse aufgenommen?','Why did Ali record the lectures?','Er hat nur die Hälfte verstanden.','Er war oft krank.','Der Professor wollte das.'],
['Wo hat Ali Clara kennengelernt?','Where did Ali meet Clara?','in der Bibliothek','in einem Café','im Zug'],
['Was war die Idee von Clara?','What was Clara\'s idea?','zusammen mit anderen lernen','eine Party machen','in die Berge fahren'],
['Wie ist die Prüfung für Ali gelaufen?','How did the exam go for Ali?','Er hat sie gut bestanden.','Er hat sie nicht bestanden.','Er hat sie nicht geschrieben.']]},
{t:'Zwei Wochen Erholung',lines:[
['Frau Brandt ist 63 Jahre alt und hatte seit Monaten starke Schmerzen im Rücken.','Mrs Brandt is 63 and had had bad back pain for months.'],
['Ihr Arzt hat ihr deshalb zwei Wochen Erholung in Bad Quellbrunn empfohlen.','Her doctor therefore recommended two weeks of rest in Bad Quellbrunn.'],
['Die Krankenkasse hat den größten Teil der Kosten übernommen.','The health insurance covered most of the costs.'],
['Am ersten Tag wurde sie von einer Ärztin genau untersucht.','On the first day she was examined thoroughly by a doctor.'],
['Danach bekam sie einen Plan für die ganzen zwei Wochen.','After that she was given a plan for the whole two weeks.'],
['Jeden Morgen um sieben Uhr musste sie zur Gymnastik gehen.','Every morning at seven she had to go to exercise class.'],
['Anfangs fand sie das furchtbar, weil sie lieber lange schläft.','At first she found it awful because she prefers to sleep in.'],
['Nach der Gymnastik gab es ein warmes Bad im Wasser aus der Quelle.','After exercises there was a warm bath in the spring water.'],
['Das Wasser soll gegen Schmerzen helfen, sagen die Leute hier.','People here say the water helps against pain.'],
['Nachmittags wurde ihr Rücken behandelt, und sie lernte, wie man richtig sitzt und hebt.','In the afternoons her back was treated and she learned how to sit and lift properly.'],
['Am meisten gefielen ihr aber die langen Spaziergänge im Park.','But what she liked most were the long walks in the park.'],
['Dort lernte sie Herrn Klein kennen, einen alten Lehrer aus Hamburg.','There she met Mr Klein, an old teacher from Hamburg.'],
['Die beiden unterhielten sich viele Stunden über Bücher und Reisen.','The two of them talked for hours about books and travel.'],
['Abends spielten sie manchmal Karten mit anderen Gästen.','In the evenings they sometimes played cards with other guests.'],
['Am Ende ging es ihrem Rücken viel besser.','By the end her back was much better.'],
['Die Ärztin riet ihr, die Übungen auch zu Hause jeden Tag zu machen.','The doctor advised her to do the exercises every day at home as well.'],
['Frau Brandt versprach es, auch wenn sie wusste, dass das schwer wird.','Mrs Brandt promised, even though she knew it would be hard.'],
['Bei der Abreise tauschten sie und Herr Klein ihre Telefonnummern aus.','When she left, she and Mr Klein exchanged phone numbers.'],
['Er hat versprochen, sie im Sommer zu besuchen.','He promised to visit her in summer.'],
['Vielleicht war die Erholung nicht nur gut für ihren Rücken.','Perhaps the stay wasn\'t only good for her back.']],
q:[['Warum war Frau Brandt in Bad Quellbrunn?','Why did Mrs Brandt go to Bad Quellbrunn?','wegen Schmerzen im Rücken','wegen einer Erkältung','weil sie Urlaub wollte'],
['Wer hat die meisten Kosten bezahlt?','Who paid most of the costs?','die Krankenkasse','ihr Sohn','sie selbst'],
['Was fand sie am Anfang furchtbar?','What did she find awful at first?','die Gymnastik am frühen Morgen','das Essen','die Bäder'],
['Was hat ihr am besten gefallen?','What did she like best?','die Spaziergänge im Park','das Spielen mit Karten','das Bad'],
['Was hat die Ärztin ihr geraten?','What did the doctor advise her?','die Übungen zu Hause weiterzumachen','noch eine Woche zu bleiben','weniger zu laufen']]},
{t:'Das Geheimnis des Turms',lines:[
['Turmlingen ist berühmt für seinen alten Turm, der über 700 Jahre alt ist.','Turmlingen is famous for its old tower, which is over 700 years old.'],
['Jedes Jahr besuchen ihn tausende Touristen aus aller Welt.','Every year thousands of tourists from all over the world visit it.'],
['Letzten Sommer wurde der Turm repariert, weil eine Wand nicht mehr sicher war.','Last summer the tower was repaired because one wall was no longer safe.'],
['Während der Arbeiten machten die Handwerker eine überraschende Entdeckung.','During the work the builders made a surprising discovery.'],
['Hinter einer Mauer fanden sie eine kleine Kiste aus Holz.','Behind a wall they found a small wooden box.'],
['In der Kiste lagen Briefe, ein paar alte Münzen und ein Tagebuch.','In the box were letters, a few old coins and a diary.'],
['Die Stadt bat sofort eine Lehrerin für Geschichte um Hilfe.','The town immediately asked a history teacher for help.'],
['Nachdem sie die Papiere viele Wochen untersucht hatte, erklärte sie in der Zeitung, was sie herausgefunden hatte.','After examining the papers for many weeks, she explained in the newspaper what she had found out.'],
['Das Tagebuch war von einer jungen Frau namens Katharina geschrieben worden.','The diary had been written by a young woman called Katharina.'],
['Sie hatte um 1630, also während eines langen Krieges, im Turm gelebt.','She had lived in the tower around 1630, during a long war.'],
['Ihr Vater war der Wächter des Turms gewesen.','Her father had been the guard of the tower.'],
['In ihren Briefen beschrieb sie, wie die Menschen in der Stadt unter Hunger und Krankheiten litten.','In her letters she described how people in the town suffered from hunger and disease.'],
['Trotzdem sind viele Texte erstaunlich voller Hoffnung.','Nevertheless many of the texts sound surprisingly hopeful.'],
['Katharina schrieb zum Beispiel über Feste, Musik und ihre Liebe zu einem jungen Soldaten.','For example, Katharina wrote about festivals, music and her love for a young soldier.'],
['Die Münzen hatte sie wahrscheinlich für schlechte Zeiten versteckt.','She had probably hidden the coins for bad times.'],
['Warum sie die Kiste nie wieder geholt hat, weiß man nicht.','Nobody knows why she never fetched the box again.'],
['Die Lehrerin vermutet, dass Katharina die Stadt plötzlich verlassen musste.','The teacher suspects that Katharina had to leave the town suddenly.'],
['Die Sachen aus der Kiste werden jetzt im Museum der Stadt gezeigt.','The things from the box are now being shown in the town museum.'],
['Seitdem kommen noch mehr Besucher nach Turmlingen.','Since then even more visitors have been coming to Turmlingen.'],
['Viele wollen vor allem die Briefe lesen, die man in modernes Deutsch übersetzt hat.','Many mainly want to read the letters, which have been translated into modern German.'],
['Ein Mädchen sagte in einem Interview, Katharina sei für sie wie eine Freundin aus der Vergangenheit.','A girl said in an interview that Katharina was like a friend from the past to her.'],
['Und ein Verlag plant bereits, aus dem Tagebuch ein Buch zu machen.','And a publisher is already planning to make the diary into a book.']],
q:[['Warum wurde der Turm repariert?','Why was the tower repaired?','Eine Wand war nicht mehr sicher.','Er war zu klein.','Er sollte ein Hotel werden.'],
['Was haben die Handwerker gefunden?','What did the builders find?','eine Kiste mit Briefen, Münzen und einem Tagebuch','einen Schatz aus Gold','ein altes Bild'],
['Wer war Katharina?','Who was Katharina?','die Tochter des Wächters','eine Lehrerin','die Frau eines Soldaten'],
['Wie klingen viele ihrer Texte?','How do many of her texts sound?','voller Hoffnung','traurig und böse','langweilig'],
['Was vermutet die Lehrerin?','What does the teacher suspect?','Katharina musste die Stadt plötzlich verlassen.','Katharina wurde reich.','Die Kiste ist nicht echt.']]},
{t:'Leben in der großen Stadt',lines:[
['Immer mehr Menschen ziehen vom Land in die großen Städte.','More and more people are moving from the countryside to the big cities.'],
['Auch in Neustadt ist die Zahl der Einwohner in den letzten zehn Jahren stark gestiegen.','In Neustadt, too, the number of inhabitants has risen sharply in the last ten years.'],
['Die Gründe dafür sind klar: In der Stadt gibt es mehr Arbeitsplätze, Universitäten und ein großes kulturelles Angebot.','The reasons are clear: in the city there are more jobs, universities and lots of culture.'],
['Doch dass die Stadt so schnell wächst, hat auch Nachteile.','But the city growing so fast also has disadvantages.'],
['Vor allem die Mieten sind so hoch wie nie zuvor.','Above all, rents are higher than ever before.'],
['Laut einer aktuellen Umfrage gibt fast die Hälfte der Mieter mehr als 30 Prozent ihres Einkommens für die Wohnung aus.','According to a recent survey, almost half of tenants spend more than 30 percent of their income on their flat.'],
['Junge Familien finden oft keine günstige Wohnung und ziehen deshalb in die Vororte.','Young families often can\'t find affordable housing and therefore move to the suburbs.'],
['Dadurch werden die Wege zur Arbeit länger, und auf den Straßen gibt es jeden Morgen Stau.','As a result, journeys to work get longer and there are traffic jams every morning.'],
['Die Stadt versucht nun, mit verschiedenen Maßnahmen etwas dagegen zu tun.','The city is now trying to do something about it with various measures.'],
['Zum einen sollen in den nächsten fünf Jahren 20.000 neue Wohnungen gebaut werden.','Firstly, 20,000 new flats are to be built in the next five years.'],
['Zum anderen sollen mehr Straßenbahnen fahren, damit weniger Menschen mit dem Auto fahren.','Secondly, more trams are to run so that fewer people drive.'],
['Kritiker meinen jedoch, dass diese Pläne viel zu spät kommen.','Critics, however, think these plans come far too late.'],
['Ein Sprecher der Mieter sagte, die Stadt habe das Problem jahrelang ignoriert.','A tenants\' spokesman said the city had ignored the problem for years.'],
['Außerdem befürchten viele Bewohner, dass ihre Viertel ihren Charakter verlieren.','In addition, many residents fear their neighbourhoods will lose their character.'],
['Wo früher kleine Läden und Cafés waren, eröffnen heute teure Restaurants und Hotels.','Where there used to be small shops and cafés, expensive restaurants and hotels are opening today.'],
['Andererseits profitieren viele Menschen von der Entwicklung.','On the other hand, many people benefit from the development.'],
['Die Arbeitslosigkeit ist gesunken, und es gibt mehr Angebote für junge Leute.','Unemployment has fallen and there is more on offer for young people.'],
['Die Stadt ist internationaler geworden: In Neustadt leben heute Menschen aus über 150 Ländern.','The city has become more international: people from over 150 countries live in Neustadt today.'],
['Für die meisten ist das etwas Positives, auch wenn das Leben miteinander nicht immer einfach ist.','For most this is something positive, even if living together isn\'t always easy.'],
['Experten sind sich einig, dass die Zukunft der Städte von einer klugen Planung abhängt.','Experts agree that the future of cities depends on clever planning.'],
['Wenn es gelingt, genug günstige Wohnungen zu schaffen, könnte Neustadt ein Vorbild für andere Städte werden.','If it succeeds in creating enough affordable flats, Neustadt could become a model for other cities.'],
['Wenn nicht, werden sich bald nur noch reiche Menschen das Leben im Zentrum leisten können.','If not, soon only rich people will be able to afford to live in the centre.'],
['Die Bürger können ihre Meinung übrigens nächsten Monat bei einer öffentlichen Diskussion im Rathaus sagen.','By the way, citizens can give their opinion next month at a public discussion in the town hall.'],
['Die Veranstaltung beginnt um 19 Uhr, und der Eintritt ist frei.','The event starts at 7 pm and admission is free.']],
q:[['Warum ziehen viele Menschen in die großen Städte?','Why do many people move to the big cities?','wegen Arbeit, Universitäten und Kultur','weil die Mieten niedrig sind','weil es dort ruhiger ist'],
['Was zeigt die Umfrage?','What does the survey show?','Viele Mieter zahlen über 30 Prozent ihres Einkommens für die Wohnung.','Die meisten Mieter sind zufrieden.','Die Mieten sind gesunken.'],
['Was plant die Stadt gegen den Stau?','What is the city planning against the traffic jams?','mehr Straßenbahnen fahren zu lassen','neue Autobahnen zu bauen','Autos im Zentrum zu verbieten'],
['Was befürchten viele Bewohner?','What do many residents fear?','dass ihre Viertel ihren Charakter verlieren','dass es zu wenig Hotels gibt','dass die Universität schließt'],
['Wann und wo kann man seine Meinung sagen?','When and where can you give your opinion?','nächsten Monat im Rathaus','morgen in der Zeitung','jeden Freitag im Park']]}
];
window.WRITE=[
{de:'Wer bist du? Was hast du? Was magst du?',en:'Introduce yourself: who are you, what do you have, what do you like?',min:6,model:'Ich bin Tom. Ich habe einen Hund. Ich mag Kaffee und Bücher.'},
{de:'Wer ist in deiner Familie, und was machen sie?',en:'Write about your family: who is in it and what do they like doing?',min:12,model:'Meine Familie ist klein. Ich habe eine Mutter, einen Vater und einen Bruder. Meine Mutter macht Musik. Mein Bruder spielt viel mit dem Hund.'},
{de:'Du warst auf dem Markt. Schreib einer Freundin: Was hast du gekauft, und wie viel hast du bezahlt?',en:'You went to the market. Write to a friend: what did you buy and what did it cost?',min:20,model:'Liebe Mia, heute war ich auf dem Markt. Ich habe Brötchen und Kaffee gekauft. Ich habe drei Euro bezahlt. Die Brötchen waren sehr gut. Kommst du morgen zum Essen? Bis morgen, Paul'},
{de:'Erzähl von deinem Tag gestern: Was hast du am Morgen, am Tag und am Abend gemacht?',en:'Describe your day yesterday: what did you do in the morning, at midday and in the evening?',min:30,model:'Gestern habe ich bis sieben Uhr geschlafen. Zuerst habe ich Kaffee getrunken und ein Brötchen gegessen. Dann bin ich mit der Straßenbahn zur Arbeit gefahren. Später habe ich mit einer Freundin gegessen. Am Abend war ich müde, deshalb habe ich nur ein Buch gelesen und bin früh ins Bett gegangen.'},
{de:'Schreib eine E-Mail an ein Hotel in den Bergen: Du möchtest ein Zimmer buchen. Frag nach dem Preis, dem Frühstück und was man dort machen kann.',en:'Write an email to a mountain hotel: you want to book a room. Ask about price, breakfast and hiking trails.',min:40,model:'Sehr geehrte Damen und Herren, ich möchte im Sommer für drei Nächte ein Zimmer für zwei Personen bei Ihnen buchen. Was kostet das Zimmer pro Nacht? Ist das Frühstück im Preis? Außerdem gehen wir sehr gern in den Bergen spazieren. Gibt es in der Nähe schöne Wege, auch für Kinder? Was kann man bei Regen machen? Ich freue mich auf Ihre Antwort. Mit freundlichen Grüßen, Lena'},
{de:'Du suchst eine Wohnung. Schreib eine Antwort auf eine Anzeige: Stell dich vor, sag, was du suchst, und frag, wann du die Wohnung sehen kannst.',en:'You are looking for a flat. Reply to an advert: introduce yourself, say what you are looking for and ask for a viewing appointment.',min:55,model:'Sehr geehrter Herr Petersen, ich habe Ihre Anzeige gelesen und interessiere mich sehr für die Wohnung am Meer. Ich bin 26 Jahre alt, arbeite in einem Restaurant und suche eine ruhige Wohnung mit zwei Zimmern. Ich rauche nicht und habe keine Tiere. Wäre es möglich, die Wohnung nächste Woche zu sehen? Am Montag habe ich den ganzen Tag Zeit. Ich freue mich auf Ihre Antwort. Mit freundlichen Grüßen, Sophie'},
{de:'Ein Freund möchte in Deutschland studieren. Schreib ihm: Was ist gut daran, was ist schwierig? Gib ihm einen Rat.',en:'A friend wants to study in Germany. Write to him: what are the advantages and disadvantages? Give him advice.',min:75,model:'Lieber Ali, du willst also in Deutschland studieren – das finde ich super! Ein großer Vorteil ist, dass man an den meisten Universitäten fast nichts bezahlen muss. Außerdem sind die Universitäten sehr gut, und du lernst viele Leute aus anderen Ländern kennen. Ein Problem ist aber, dass die Wohnungen in den Städten mit Universität oft teuer sind. Am Anfang ist es auch schwer, die Professoren zu verstehen, weil sie schnell sprechen. Mein Rat: Lern vorher so viel Deutsch wie möglich und lern zusammen mit anderen Studenten. Dann klappt das bestimmt! Viele Grüße, Clara'},
{de:'Schreib einen Text für das Internet: Was tust du für deine Gesundheit? Was ist wichtiger – Sport oder gutes Essen? Sag, warum du das denkst.',en:'Write a forum post: what do you do for your health? What matters more, exercise or diet? Give reasons.',min:90,model:'Ich finde, dass man für seine Gesundheit viel tun kann, ohne dass es kompliziert wird. Ich fahre zum Beispiel jeden Tag mit dem Rad zur Arbeit, statt das Auto zu nehmen. Außerdem gehe ich zweimal pro Woche schwimmen. Beim Essen achte ich darauf, viel Obst und Gemüse zu essen und wenig Zucker. Meiner Meinung nach ist gutes Essen sogar etwas wichtiger als Sport, weil man jeden Tag mehrere Male isst. Wer schlecht isst, kann das mit Sport kaum wieder in Ordnung bringen. Am wichtigsten ist aber, dass man etwas findet, das einem Spaß macht. Sonst hört man nach ein paar Wochen wieder auf.'},
{de:'Schreib einen Brief an die Zeitung: Die Stadt will das alte Kino schließen und dort Parkplätze bauen. Was hältst du davon? Nenne Gründe und mach einen Vorschlag.',en:'Write a letter to the newspaper: the town wants to close the old cinema and build a car park there. What do you think? Give arguments and make a suggestion.',min:110,model:'Sehr geehrte Damen und Herren, mit großer Sorge habe ich gelesen, dass das alte Kino geschlossen werden soll. Ich halte diesen Plan für einen Fehler. Das Kino gibt es seit über 80 Jahren, und für viele Menschen in unserer Stadt ist es ein wichtiger Ort, an dem man sich trifft. Natürlich verstehe ich, dass es im Zentrum zu wenige Parkplätze gibt. Neue Parkplätze würden aber noch mehr Autos in die engen Straßen bringen. Stattdessen sollte die Stadt die Busse häufiger fahren lassen und Parkplätze außerhalb des Zentrums bauen. Das Kino könnte man wieder schön machen und auch für Konzerte und Theater nutzen. So hätten alle etwas davon: die Bürger, die Touristen und die Geschäfte im Zentrum. Ich hoffe sehr, dass die Stadt noch einmal über ihre Entscheidung nachdenkt. Mit freundlichen Grüßen, Jonas'},
{de:'Schreib einen Kommentar zum Thema: „Sollte man in großen Städten Autos im Zentrum verbieten?“ Nenne Vorteile und Nachteile, vergleiche sie und schreib deine eigene Meinung.',en:'Write an opinion piece: "Should cars be banned from big city centres?" Give pros and cons, weigh them up and give your own opinion.',min:140,model:'In vielen großen Städten wird zurzeit diskutiert, ob Autos im Zentrum verboten werden sollten. Auf den ersten Blick spricht vieles dafür. Ohne Autos wäre die Luft sauberer, es gäbe weniger Lärm und mehr Platz für Fußgänger, Radfahrer und kleine Restaurants. Einige Städte zeigen schon, dass das Leben in einem Zentrum ohne Autos sehr angenehm sein kann. Andererseits gibt es auch gute Gründe dagegen. Ältere oder kranke Menschen brauchen oft das Auto, und Handwerker müssen ihre Werkzeuge transportieren. Außerdem haben viele Geschäfte Angst, dass weniger Kunden kommen, wenn man nicht mehr direkt vor dem Laden parken kann. Meiner Meinung nach ist ein komplettes Verbot deshalb nicht die beste Lösung. Besser wäre es, das Zentrum Schritt für Schritt ohne Autos zu planen und gleichzeitig Busse und Bahnen stark zu verbessern. Für Lieferungen, Taxis und kranke Menschen sollte es Ausnahmen geben. Wenn die anderen Möglichkeiten gut genug sind, werden die meisten Menschen ihr Auto freiwillig stehen lassen.'}
];
window.OPENQ={
6:[['Was studierst du, oder was möchtest du gern studieren? Warum?','What do you study, or what would you like to study? Why?'],['Wie lernst du am besten neue Wörter?','How do you learn new words best?'],['Erzähl mir von einem guten Buch oder Film.','Tell me about a good book or film.'],['Was machst du am liebsten, wenn du frei hast?','What do you like doing most when you are free?'],['Wie sieht ein normaler Tag bei dir aus?','What does a normal day look like for you?'],['Wohnst du lieber in der Stadt oder auf dem Land? Warum?','Do you prefer living in the city or the countryside? Why?']],
7:[['Was tust du für deine Gesundheit?','What do you do for your health?'],['Wie entspannst du dich nach einem langen Tag?','How do you relax after a long day?'],['Erzähl mir von deinem letzten Urlaub.','Tell me about your last holiday.'],['Was würdest du machen, wenn du einen Monat frei hättest?','What would you do if you had a month off?'],['Wie war es, als du das letzte Mal krank warst?','What was it like the last time you were ill?'],['Was isst du gern, und ist das gesund?','What do you like eating, and is it healthy?']],
8:[['Welche Sehenswürdigkeit in deinem Land sollte man besuchen? Warum?','Which sight in your country should people visit? Why?'],['Was interessiert dich an Geschichte?','What interests you about history?'],['Wie hat sich deine Stadt in den letzten Jahren verändert?','How has your town changed in recent years?'],['Erzähl von einer Tradition in deiner Familie.','Tell me about a tradition in your family.'],['Was ist für dich ein guter Nachbar?','What is a good neighbour to you?'],['Sollten alte Gebäude immer erhalten werden? Was meinst du?','Should old buildings always be preserved? What do you think?']],
9:[['Was sind für dich die Vorteile und Nachteile einer großen Stadt?','What are the pros and cons of a big city for you?'],['Wie sollte man das Problem der hohen Mieten lösen?','How should the problem of high rents be solved?'],['Wie wird sich die Arbeit in zehn Jahren verändern?','How will work change in ten years?'],['Was hältst du von sozialen Medien?','What do you think of social media?'],['Was würdest du als Bürgermeister in deiner Stadt ändern?','What would you change in your town if you were mayor?'],['Welche Rolle spielt Umweltschutz in deinem Alltag?','What role does environmental protection play in your daily life?']]};

window.PATTERNS=[
[{t:'Ich bin … / Du bist …',en:'sein: I am, you are, he is',s:[['Ich bin hier.','I am here.'],['Du bist gut.','You are good.'],['Er ist mein Vater.','He is my father.'],['Sie ist meine Mutter.','She is my mother.'],['Wir sind da.','We are there.']]},
 {t:'Ich habe … / Ich habe kein …',en:'haben + ein/kein',s:[['Ich habe ein Auto.','I have a car.'],['Du hast einen Hund.','You have a dog.'],['Ich habe kein Geld.','I have no money.'],['Wir haben ein Haus.','We have a house.'],['Hast du ein Telefon?','Do you have a phone?']]},
 {t:'Was ist das? / Wo ist …?',en:'simple questions',s:[['Was ist das?','What is that?'],['Wo ist das Buch?','Where is the book?'],['Wer ist das?','Who is that?'],['Wo ist mein Kaffee?','Where is my coffee?'],['Das ist das Zimmer.','That is the room.']]}],
[{t:'Ich brauche den …',en:'accusative: den / einen',s:[['Ich brauche den Kaffee.','I need the coffee.'],['Siehst du den Hund?','Do you see the dog?'],['Ich suche meinen Bruder.','I am looking for my brother.'],['Er nimmt das Buch.','He takes the book.'],['Wir hören die Musik.','We hear the music.']]},
 {t:'Heute arbeite ich.',en:'the verb in position 2',s:[['Heute arbeite ich.','Today I am working.'],['Morgen fahren wir nach Hause.','Tomorrow we are going home.'],['Jetzt schlafe ich.','Now I am sleeping.'],['Am Abend spielen wir.','In the evening we play.'],['Dann gehe ich zur Schule.','Then I go to school.']]},
 {t:'mein / dein / unser',en:'my, your, our',s:[['Das ist meine Familie.','This is my family.'],['Ist das dein Telefon?','Is that your phone?'],['Mein Bruder heißt Max.','My brother is called Max.'],['Unser Haus ist klein.','Our house is small.'],['Wo ist deine Mutter?','Where is your mother?']]}],
[{t:'Ich muss … arbeiten.',en:'modal verb + verb at the end',s:[['Ich muss heute arbeiten.','I have to work today.'],['Kannst du mir helfen?','Can you help me?'],['Wir wollen morgen fahren.','We want to go tomorrow.'],['Ich kann das nicht verstehen.','I cannot understand that.'],['Du darfst hier nicht spielen.','You may not play here.']]},
 {t:'Ich habe … gemacht.',en:'perfect tense: haben / sein + participle',s:[['Ich habe Kaffee getrunken.','I drank coffee.'],['Wir sind nach Hause gegangen.','We went home.'],['Hast du das gesehen?','Did you see that?'],['Ich habe lange geschlafen.','I slept for a long time.'],['Er ist schnell gelaufen.','He ran fast.']]},
 {t:'mit dem / mit der',en:'dative after mit, bei, aus',s:[['Ich fahre mit dem Auto.','I am going by car.'],['Er spricht mit der Frau.','He is talking to the woman.'],['Wir essen mit der Familie.','We eat with the family.'],['Ich wohne bei meiner Mutter.','I live with my mother.'],['Sie kommt aus dem Haus.','She comes out of the house.']]}],
[{t:'Ich rufe dich an.',en:'separable verbs',s:[['Ich rufe dich morgen an.','I will call you tomorrow.'],['Wann stehst du auf?','When do you get up?'],['Der Zug fährt um acht ab.','The train leaves at eight.'],['Wir kaufen heute ein.','We are shopping today.'],['Mach bitte die Tür zu!','Please close the door!']]},
 {t:'Komm bitte her!',en:'the imperative',s:[['Komm bitte her!','Please come here!'],['Warte einen Moment!','Wait a moment!'],['Nehmen Sie bitte Platz!','Please take a seat!'],['Sprich bitte langsam!','Please speak slowly!'],['Hilf mir bitte!','Please help me!']]},
 {t:'mich / mir, dich / dir',en:'pronouns: accusative and dative',s:[['Gib mir bitte das Buch!','Please give me the book!'],['Ich sehe dich morgen.','I will see you tomorrow.'],['Das gefällt mir.','I like that.'],['Er ruft mich an.','He calls me.'],['Wie geht es dir?','How are you?']]}],
[{t:'…, weil ich krank bin.',en:'weil / dass: verb at the end',s:[['Ich bleibe zu Hause, weil ich krank bin.','I am staying at home because I am ill.'],['Ich lerne Deutsch, weil ich in Deutschland arbeiten will.','I am learning German because I want to work in Germany.'],['Ich glaube, dass er recht hat.','I think that he is right.'],['Sie sagt, dass sie keine Zeit hat.','She says that she has no time.'],['Ich komme nicht, weil ich keine Zeit habe.','I am not coming because I have no time.']]},
 {t:'in den Park / im Park',en:'where to? (accusative) and where? (dative)',s:[['Ich gehe in den Park.','I am going to the park.'],['Ich bin im Park.','I am in the park.'],['Wir fahren in die Stadt.','We are driving into town.'],['Das Buch liegt auf dem Tisch.','The book is on the table.'],['Leg das Buch auf den Tisch!','Put the book on the table!']]},
 {t:'schneller als …',en:'comparing',s:[['Der Zug ist schneller als das Auto.','The train is faster than the car.'],['Mein Bruder ist älter als ich.','My brother is older than me.'],['Heute ist es wärmer als gestern.','Today it is warmer than yesterday.'],['Das ist das beste Essen.','That is the best food.'],['Ich trinke lieber Tee.','I prefer to drink tea.']]}],
[{t:'Gestern war ich …',en:'simple past: war, hatte, ging',s:[['Gestern war ich krank.','Yesterday I was ill.'],['Wir hatten keine Zeit.','We had no time.'],['Er ging nach Hause.','He went home.'],['Als Kind wollte ich Arzt werden.','As a child I wanted to become a doctor.'],['Sie konnte nicht kommen.','She could not come.']]},
 {t:'Ich freue mich …',en:'reflexive verbs',s:[['Ich freue mich auf das Wochenende.','I am looking forward to the weekend.'],['Er interessiert sich für Musik.','He is interested in music.'],['Wir treffen uns um acht.','We are meeting at eight.'],['Setz dich bitte!','Please sit down!'],['Ich muss mich beeilen.','I have to hurry.']]},
 {t:'ein neues Auto',en:'adjective endings',s:[['Das ist ein neues Auto.','That is a new car.'],['Ich kaufe einen großen Tisch.','I am buying a big table.'],['Der alte Mann ist sehr nett.','The old man is very nice.'],['Sie trägt eine rote Jacke.','She is wearing a red jacket.'],['Wir wohnen in einem kleinen Haus.','We live in a small house.']]}],
[{t:'Ich werde …',en:'future with werden',s:[['Ich werde dir morgen helfen.','I will help you tomorrow.'],['Es wird morgen regnen.','It will rain tomorrow.'],['Wirst du am Samstag kommen?','Will you come on Saturday?'],['Wir werden das schaffen.','We will manage that.'],['Er wird bald Vater.','He will soon be a father.']]},
 {t:'der Mann, der …',en:'relative clauses',s:[['Das ist der Mann, der mir geholfen hat.','That is the man who helped me.'],['Wo ist das Buch, das du gekauft hast?','Where is the book that you bought?'],['Die Frau, die dort steht, ist meine Lehrerin.','The woman who is standing there is my teacher.'],['Das ist der Film, den ich gesehen habe.','That is the film that I saw.'],['Ich habe einen Freund, der in Wien wohnt.','I have a friend who lives in Vienna.']]},
 {t:'warten auf – worauf?',en:'verbs with a preposition',s:[['Ich warte auf den Bus.','I am waiting for the bus.'],['Woran denkst du?','What are you thinking about?'],['Ich denke an meine Familie.','I am thinking of my family.'],['Worauf wartest du?','What are you waiting for?'],['Sie träumt von einer Reise.','She dreams of a trip.']]}],
[{t:'Wenn ich Zeit hätte, …',en:'subjunctive II: würde, hätte, wäre',s:[['Wenn ich Zeit hätte, würde ich kommen.','If I had time, I would come.'],['Ich hätte gern einen Kaffee.','I would like a coffee.'],['Könnten Sie mir bitte helfen?','Could you please help me?'],['An deiner Stelle würde ich warten.','In your place I would wait.'],['Wenn ich reich wäre, würde ich reisen.','If I were rich, I would travel.']]},
 {t:'Das Haus wird gebaut.',en:'the passive',s:[['Das Haus wird gebaut.','The house is being built.'],['Hier wird Deutsch gesprochen.','German is spoken here.'],['Das Essen wird gerade gekocht.','The food is being cooked right now.'],['Die Tür wird um acht geöffnet.','The door is opened at eight.'],['Der Brief wird morgen geschickt.','The letter will be sent tomorrow.']]},
 {t:'…, um … zu …',en:'zu + infinitive, um … zu',s:[['Es ist schwer, Deutsch zu lernen.','It is hard to learn German.'],['Ich habe keine Lust, heute zu arbeiten.','I do not feel like working today.'],['Ich spare Geld, um ein Auto zu kaufen.','I am saving money to buy a car.'],['Vergiss nicht, mich anzurufen!','Do not forget to call me!'],['Er lernt jeden Tag, um die Prüfung zu bestehen.','He studies every day to pass the exam.']]}],
[{t:'das Auto meines Vaters',en:'the genitive',s:[['Das ist das Auto meines Vaters.','That is my father’s car.'],['Wegen des Regens bleiben wir zu Hause.','Because of the rain we are staying at home.'],['Trotz des Wetters gehen wir spazieren.','Despite the weather we are going for a walk.'],['Während der Woche arbeite ich viel.','During the week I work a lot.'],['Das ist die Tür des Hauses.','That is the door of the house.']]},
 {t:'Nachdem ich gegessen hatte, …',en:'past perfect, nachdem, als',s:[['Nachdem ich gegessen hatte, ging ich schlafen.','After I had eaten, I went to sleep.'],['Als wir ankamen, hatte der Film schon begonnen.','When we arrived, the film had already started.'],['Er war schon gegangen, als ich kam.','He had already left when I came.'],['Nachdem sie das Buch gelesen hatte, rief sie mich an.','After she had read the book, she called me.'],['Ich hatte das vorher nie gesehen.','I had never seen that before.']]},
 {t:'Es wurde gebaut. / Es muss gemacht werden.',en:'passive: past and with modal verbs',s:[['Das Buch wurde 1950 geschrieben.','The book was written in 1950.'],['Die Rechnung muss bis Freitag bezahlt werden.','The bill must be paid by Friday.'],['Der Dieb wurde gestern gefunden.','The thief was found yesterday.'],['Das kann nicht repariert werden.','That cannot be repaired.'],['Die Stadt wurde im Krieg zerstört.','The city was destroyed in the war.']]}],
[{t:'Er sagt, er sei krank.',en:'subjunctive I: reported speech',s:[['Er sagt, er sei krank.','He says he is ill.'],['Sie meint, sie habe keine Zeit.','She says she has no time.'],['Der Minister erklärte, es gebe kein Problem.','The minister said there was no problem.'],['Man sagt, das Wetter werde besser.','People say the weather will get better.'],['Er behauptet, er habe das nicht gewusst.','He claims he did not know that.']]},
 {t:'Wenn ich das gewusst hätte, …',en:'subjunctive II in the past',s:[['Wenn ich das gewusst hätte, wäre ich gekommen.','If I had known that, I would have come.'],['Ich hätte dir gern geholfen.','I would have liked to help you.'],['Das hättest du mir sagen sollen.','You should have told me that.'],['Wir wären fast zu spät gekommen.','We would almost have been late.'],['Wenn du früher gegangen wärst, hättest du den Zug bekommen.','If you had left earlier, you would have caught the train.']]},
 {t:'obwohl, trotzdem, je … desto',en:'contrast and comparison',s:[['Obwohl er müde ist, arbeitet er weiter.','Although he is tired, he keeps working.'],['Ich bin krank. Trotzdem gehe ich zur Arbeit.','I am ill. Still, I go to work.'],['Je mehr ich lese, desto mehr verstehe ich.','The more I read, the more I understand.'],['Obwohl es regnet, gehen wir spazieren.','Although it is raining, we are going for a walk.'],['Je früher wir fahren, desto besser.','The earlier we leave, the better.']]}]
];

window.CUSE={"der, die, das": ["das Auto", "das Baby", "der Hund", "der Vater"], "er": ["das Auto", "das Geld", "der Freund", "der Hund"], "wollen": ["das Wasser", "der Hund", "der Kaffee"], "wie": ["das Telefon", "das Wasser", "der Kaffee"], "in": ["das Buch", "der Vater", "die Schule"], "sagen": ["das Buch", "das Essen", "der Hund"], "oh": ["der Abend"], "hey": ["der Abend"], "sicher": ["das Problem", "der Abend", "die Zeit"], "groß": ["die Stunde"], "bekommen": ["die Arbeit"], "tot": ["der Abend"], "fallen": ["die Woche"], "das Ding": ["die Minute"], "wann": ["der Bruder", "die Stunde"], "schwer": ["die Stadt"], "lachen": ["der Film", "die Stadt"], "der Ort": ["die Stadt"], "eben": ["das Foto"], "schreien": ["die Party"], "zwar": ["der Zug"], "traurig": ["der Geburtstag"], "verhaften": ["der Zug"], "decken": ["die Bank"], "erleben": ["der Park"], "quatschen": ["der Tee"], "rauskommen": ["das Dorf"], "die Erfahrung": ["der Sommer"], "der Gentleman": ["das Wochenende"], "der Nachbar": ["der Lehrer"], "anhalten": ["das Meer"], "der Star": ["der Hut"], "der Beginn": ["der Apfel"], "vorkommen": ["das Paket"], "fortgehen": ["das Mehl"]};
