// Wortwelt vocabulary. Objects: emoji|article|word|plural('-' = none)|english[|example|exampleEn]
// NPC words: german|english|example|exampleEn
window.ZONES=[
{id:'home',name:'Zuhause',en:'Home',floor:'#c8955a',line:'#7a4f2a',pat:'planks',
npc:{name:'Oma Helga',role:'your neighbour',look:{skin:'#f1c9a5',hair:'#e8e8e8',shirt:'#8e5aa8',pants:'#4a3d5c'},
greet:['Hallo, mein Schatz! Schön, dass du da bist.','Hello, dear! Lovely that you are here.'],
topic:'family, home and introducing yourself',persona:'a warm, chatty grandmother who loves baking and asking about family',
script:[["Hallo! Wie heißt du?","Hello! What's your name?",["Ich heiße Alex.","Ich bin drei Äpfel.","Gute Nacht, Tisch."]],["Freut mich! Woher kommst du?","Nice to meet you! Where are you from?",["Ich komme aus England.","Ich komme morgen Brot.","Ja, bitte grün."]],["Und wie geht's dir?","And how are you?",["Mir geht es gut, danke.","Ich heiße gut.","Der Stuhl ist danke."]]],
list:`Hallo|hello|Hallo, wie geht's?|Hello, how are you?
Guten Morgen|good morning|Guten Morgen, Oma!|Good morning, Grandma!
Guten Tag|hello / good day|Guten Tag, Herr Becker.|Hello, Mr Becker.
Guten Abend|good evening|Guten Abend, schön dich zu sehen.|Good evening, nice to see you.
Gute Nacht|good night|Gute Nacht und schlaf gut!|Good night and sleep well!
Tschüss|bye|Tschüss, bis morgen!|Bye, see you tomorrow!
Auf Wiedersehen|goodbye (formal)|Auf Wiedersehen, Frau Schmidt.|Goodbye, Ms Schmidt.
Bis später|see you later|Bis später im Park!|See you later in the park!
danke|thank you|Danke für den Kaffee.|Thanks for the coffee.
bitte|please / you're welcome|Ein Wasser, bitte.|A water, please.
Entschuldigung|excuse me / sorry|Entschuldigung, wo ist der Bahnhof?|Excuse me, where is the station?
ja|yes|Ja, das stimmt.|Yes, that's right.
nein|no|Nein, danke.|No, thank you.
vielleicht|maybe|Vielleicht komme ich morgen.|Maybe I'll come tomorrow.
Wie geht's?|how are you?|Hallo Lukas, wie geht's?|Hi Lukas, how are you?
gut|good / well|Mir geht es gut.|I'm doing well.
schlecht|bad|Heute geht es mir schlecht.|I feel bad today.
Ich heiße …|my name is …|Ich heiße Helga.|My name is Helga.
der Name|name|Wie ist dein Name?|What is your name?
Freut mich|nice to meet you|Freut mich, dich kennenzulernen.|Nice to meet you.
Willkommen|welcome|Willkommen in Wortwelt!|Welcome to Wortwelt!
die Familie|family|Meine Familie wohnt in Berlin.|My family lives in Berlin.
die Mutter|mother|Meine Mutter kocht gern.|My mother likes to cook.
der Vater|father|Mein Vater arbeitet viel.|My father works a lot.
die Schwester|sister|Ich habe eine Schwester.|I have a sister.
der Bruder|brother|Mein Bruder ist zehn.|My brother is ten.
die Oma|grandma|Die Oma backt einen Kuchen.|Grandma is baking a cake.
der Opa|grandpa|Der Opa liest die Zeitung.|Grandpa reads the newspaper.
das Kind|child|Das Kind spielt im Garten.|The child plays in the garden.
der Freund|friend (m)|Das ist mein Freund Jonas.|This is my friend Jonas.
die Freundin|friend (f)|Mia ist meine Freundin.|Mia is my friend.
wohnen|to live (reside)|Ich wohne in Hamburg.|I live in Hamburg.
kommen|to come|Ich komme aus England.|I come from England.
sprechen|to speak|Sprichst du Deutsch?|Do you speak German?
verstehen|to understand|Ich verstehe das nicht.|I don't understand that.`},
items:`🛏️|das|Bett|Betten|bed
🛋️|das|Sofa|Sofas|sofa
🪑|der|Stuhl|Stühle|chair
🚪|die|Tür|Türen|door
🪟|das|Fenster|Fenster|window
🖼️|das|Bild|Bilder|picture
🪞|der|Spiegel|Spiegel|mirror
🚿|die|Dusche|Duschen|shower
🛁|die|Badewanne|Badewannen|bathtub
🚽|die|Toilette|Toiletten|toilet
🧻|das|Toilettenpapier|-|toilet paper
🧼|die|Seife|Seifen|soap
🪥|die|Zahnbürste|Zahnbürsten|toothbrush
🧴|die|Creme|Cremes|cream
🪒|der|Rasierer|Rasierer|razor
🧽|der|Schwamm|Schwämme|sponge
🧹|der|Besen|Besen|broom
🧺|der|Korb|Körbe|basket
🪣|der|Eimer|Eimer|bucket
💡|die|Glühbirne|Glühbirnen|light bulb
🕯️|die|Kerze|Kerzen|candle
🔑|der|Schlüssel|Schlüssel|key
⏰|der|Wecker|Wecker|alarm clock
🕰️|die|Uhr|Uhren|clock
📺|der|Fernseher|Fernseher|television
📻|das|Radio|Radios|radio
☎️|das|Telefon|Telefone|telephone
📱|das|Handy|Handys|mobile phone
💻|der|Laptop|Laptops|laptop
🖥️|der|Computer|Computer|computer
🔌|der|Stecker|Stecker|plug
🔋|die|Batterie|Batterien|battery
🧸|der|Teddybär|Teddybären|teddy bear
🎁|das|Geschenk|Geschenke|present
🪴|die|Topfpflanze|Topfpflanzen|potted plant
🍽️|der|Teller|Teller|plate
🥄|der|Löffel|Löffel|spoon
🍴|die|Gabel|Gabeln|fork
🔪|das|Messer|Messer|knife
🥣|die|Schüssel|Schüsseln|bowl
🍳|die|Pfanne|Pfannen|frying pan
🫖|die|Teekanne|Teekannen|teapot
🧂|das|Salz|-|salt|Das Salz ist auf dem Tisch.|The salt is on the table.
🫙|das|Marmeladenglas|Marmeladengläser|jam jar
🧊|der|Eiswürfel|Eiswürfel|ice cube
🧲|der|Magnet|Magnete|magnet
🗑️|der|Mülleimer|Mülleimer|bin
📦|der|Karton|Kartons|cardboard box
🪜|die|Leiter|Leitern|ladder
🧯|der|Feuerlöscher|Feuerlöscher|fire extinguisher
🌡️|das|Thermometer|Thermometer|thermometer
🧵|der|Faden|Fäden|thread
🧶|die|Wolle|-|wool|Die Wolle ist weich.|The wool is soft.`},

{id:'park',name:'Garten & Park',en:'Garden & park',floor:'#7fc25a',line:'#3f7a2c',pat:'meadow',
npc:{name:'Lukas',role:'jogger',look:{skin:'#e0ac84',hair:'#6b3d1f',shirt:'#2f9e8f',pants:'#2b3a55'},
greet:['Hey! Lust auf einen Spaziergang?','Hey! Fancy a walk?'],
topic:'daily routine, weather, hobbies and what you do in your free time',persona:'a sporty, upbeat student who jogs every morning',
script:[["Was machst du heute?","What are you doing today?",["Ich gehe in den Park.","Ich bin ein Park.","Heute Park gehen du."]],["Spielst du gern Fußball?","Do you like playing football?",["Ja, ich spiele gern Fußball.","Ja, Fußball ist mein Name.","Nein, ich trinke Fußball."]],["Wollen wir zusammen spazieren gehen?","Shall we go for a walk together?",["Ja, gern!","Ja, ich bin gern.","Nein, ich heiße Lukas."]]],
list:`sein|to be|Ich bin müde.|I am tired.
haben|to have|Ich habe einen Hund.|I have a dog.
werden|to become|Es wird kalt.|It's getting cold.
gehen|to go / walk|Wir gehen in den Park.|We are going to the park.
laufen|to run|Der Hund läuft schnell.|The dog runs fast.
fahren|to drive / ride|Ich fahre mit dem Fahrrad.|I ride my bike.
sehen|to see|Siehst du den Vogel?|Do you see the bird?
hören|to hear / listen|Ich höre Musik.|I'm listening to music.
machen|to do / make|Was machst du heute?|What are you doing today?
spielen|to play|Die Kinder spielen Fußball.|The children play football.
schlafen|to sleep|Die Katze schläft.|The cat is sleeping.
essen|to eat|Wir essen um sieben.|We eat at seven.
trinken|to drink|Ich trinke Wasser.|I'm drinking water.
lesen|to read|Sie liest ein Buch.|She is reading a book.
schreiben|to write|Ich schreibe einen Brief.|I'm writing a letter.
arbeiten|to work|Er arbeitet im Büro.|He works in the office.
lernen|to learn|Ich lerne Deutsch.|I'm learning German.
wissen|to know (a fact)|Ich weiß es nicht.|I don't know.
kennen|to know (be familiar with)|Kennst du Mia?|Do you know Mia?
denken|to think|Ich denke an dich.|I'm thinking of you.
finden|to find|Ich finde meinen Schlüssel nicht.|I can't find my key.
suchen|to look for|Ich suche den Bahnhof.|I'm looking for the station.
geben|to give|Gib mir bitte das Buch.|Please give me the book.
nehmen|to take|Ich nehme den Bus.|I'm taking the bus.
bringen|to bring|Bring bitte Brot mit.|Please bring bread.
sitzen|to sit|Wir sitzen auf der Bank.|We're sitting on the bench.
stehen|to stand|Er steht an der Tür.|He is standing at the door.
liegen|to lie (be lying)|Das Buch liegt auf dem Tisch.|The book is on the table.
warten|to wait|Ich warte auf den Zug.|I'm waiting for the train.
helfen|to help|Kannst du mir helfen?|Can you help me?
fragen|to ask|Darf ich etwas fragen?|May I ask something?
antworten|to answer|Er antwortet nicht.|He's not answering.
sagen|to say|Was sagst du?|What are you saying?
zeigen|to show|Zeig mir das Foto!|Show me the photo!
öffnen|to open|Öffne bitte das Fenster.|Please open the window.
schließen|to close|Schließ die Tür!|Close the door!
beginnen|to begin|Der Film beginnt um acht.|The film starts at eight.
spazieren gehen|to go for a walk|Wir gehen im Park spazieren.|We go for a walk in the park.
schwimmen|to swim|Im Sommer schwimme ich gern.|I like swimming in summer.
das Wetter|weather|Das Wetter ist heute schön.|The weather is nice today.`},
items:`🌳|der|Baum|Bäume|tree
🌲|die|Tanne|Tannen|fir tree
🌴|die|Palme|Palmen|palm tree
🌵|der|Kaktus|Kakteen|cactus
🌷|die|Tulpe|Tulpen|tulip
🌹|die|Rose|Rosen|rose
🌻|die|Sonnenblume|Sonnenblumen|sunflower
🌼|die|Blume|Blumen|flower
🌸|die|Blüte|Blüten|blossom
🍀|das|Kleeblatt|Kleeblätter|clover leaf
🍁|das|Blatt|Blätter|leaf
🌿|das|Kraut|Kräuter|herb
🌱|die|Pflanze|Pflanzen|plant
🍄|der|Pilz|Pilze|mushroom
🪨|der|Stein|Steine|stone
🪵|das|Holz|Hölzer|wood
🌞|die|Sonne|Sonnen|sun
🌙|der|Mond|Monde|moon
⭐|der|Stern|Sterne|star
☁️|die|Wolke|Wolken|cloud
🌧️|der|Regen|-|rain|Der Regen ist kalt.|The rain is cold.
❄️|der|Schnee|-|snow|Der Schnee ist weiß.|The snow is white.
⛄|der|Schneemann|Schneemänner|snowman
🌈|der|Regenbogen|Regenbögen|rainbow
⚡|der|Blitz|Blitze|lightning
🌪️|der|Wirbelsturm|Wirbelstürme|tornado
🌊|die|Welle|Wellen|wave
🔥|das|Feuer|Feuer|fire
💧|der|Tropfen|Tropfen|drop
🦋|der|Schmetterling|Schmetterlinge|butterfly
🐝|die|Biene|Bienen|bee
🐞|der|Marienkäfer|Marienkäfer|ladybird
🐜|die|Ameise|Ameisen|ant
🐌|die|Schnecke|Schnecken|snail
🪱|der|Wurm|Würmer|worm
🕷️|die|Spinne|Spinnen|spider
🐦|der|Vogel|Vögel|bird
🐿️|das|Eichhörnchen|Eichhörnchen|squirrel
🦔|der|Igel|Igel|hedgehog
🐸|der|Frosch|Frösche|frog
🦆|die|Ente|Enten|duck
🪺|das|Nest|Nester|nest
⛲|der|Brunnen|Brunnen|fountain
🪁|der|Drachen|Drachen|kite
🎈|der|Luftballon|Luftballons|balloon
⛺|das|Zelt|Zelte|tent
⛰️|der|Berg|Berge|mountain
🏝️|die|Insel|Inseln|island
🌋|der|Vulkan|Vulkane|volcano
🌍|die|Erde|-|earth|Die Erde ist rund.|The earth is round.`},

{id:'market',name:'Markt',en:'Market',floor:'#b9ab95',line:'#6e6150',pat:'cobble',
npc:{name:'Frau Yilmaz',role:'market trader',look:{skin:'#c98d62',hair:'#2a1b12',shirt:'#d9482b',pants:'#5a3a2a'},
greet:['Guten Tag! Frisches Obst, ganz billig!','Hello! Fresh fruit, really cheap!'],
topic:'shopping at the market, prices, numbers and colours',persona:'a friendly, quick-talking market trader who loves bargaining',
script:[["Guten Tag! Was möchten Sie?","Hello! What would you like?",["Ein Kilo Äpfel, bitte.","Ich bin ein Kilo.","Guten Appetit, Äpfel."]],["Sonst noch etwas?","Anything else?",["Ja, drei Tomaten, bitte.","Ja, ich etwas noch.","Nein, ich bin Tomate."]],["Das macht vier Euro.","That's four euros.",["Hier, bitte. Danke!","Vier Euro heiße ich.","Ich kaufe die Euro."]]],
list:`null|zero|Das kostet null Euro? Super!|That costs zero euros? Great!
eins|one|Ich nehme eins.|I'll take one.
zwei|two|Zwei Äpfel, bitte.|Two apples, please.
drei|three|Drei Birnen kosten zwei Euro.|Three pears cost two euros.
vier|four|Ich habe vier Katzen.|I have four cats.
fünf|five|Fünf Bananen, bitte.|Five bananas, please.
sechs|six|Der Markt öffnet um sechs.|The market opens at six.
sieben|seven|Die Woche hat sieben Tage.|The week has seven days.
acht|eight|Wir essen um acht.|We eat at eight.
neun|nine|Mein Bruder ist neun.|My brother is nine.
zehn|ten|Zehn Eier, bitte.|Ten eggs, please.
elf|eleven|Es ist elf Uhr.|It is eleven o'clock.
zwölf|twelve|Ein Jahr hat zwölf Monate.|A year has twelve months.
zwanzig|twenty|Das kostet zwanzig Euro.|That costs twenty euros.
dreißig|thirty|Sie ist dreißig Jahre alt.|She is thirty years old.
fünfzig|fifty|Ich habe fünfzig Euro.|I have fifty euros.
hundert|hundred|Hundert Gramm Käse, bitte.|A hundred grams of cheese, please.
tausend|thousand|Tausend Dank!|A thousand thanks!
die Hälfte|half|Die Hälfte, bitte.|Half, please.
das Kilo|kilo|Ein Kilo Kartoffeln.|A kilo of potatoes.
das Stück|piece|Zwei Stück Kuchen, bitte.|Two pieces of cake, please.
der Euro|euro|Das kostet fünf Euro.|That costs five euros.
kosten|to cost|Was kostet das?|How much is that?
kaufen|to buy|Ich kaufe Obst.|I'm buying fruit.
verkaufen|to sell|Sie verkauft Gemüse.|She sells vegetables.
bezahlen|to pay|Kann ich mit Karte bezahlen?|Can I pay by card?
billig|cheap|Die Bananen sind billig.|The bananas are cheap.
teuer|expensive|Das ist zu teuer.|That's too expensive.
frisch|fresh|Das Brot ist frisch.|The bread is fresh.
viel|much / a lot|Das ist viel Geld.|That's a lot of money.
wenig|little / not much|Ich habe wenig Zeit.|I have little time.
die Farbe|colour|Welche Farbe magst du?|Which colour do you like?
rot|red|Die Tomate ist rot.|The tomato is red.
blau|blue|Der Himmel ist blau.|The sky is blue.
grün|green|Die Gurke ist grün.|The cucumber is green.
gelb|yellow|Die Banane ist gelb.|The banana is yellow.
orange|orange (colour)|Die Karotte ist orange.|The carrot is orange.
lila|purple|Die Aubergine ist lila.|The aubergine is purple.
rosa|pink|Das Schwein ist rosa.|The pig is pink.
braun|brown|Der Bär ist braun.|The bear is brown.
schwarz|black|Die Katze ist schwarz.|The cat is black.
weiß|white|Die Wolke ist weiß.|The cloud is white.
grau|grey|Die Maus ist grau.|The mouse is grey.`},
items:`🍎|der|Apfel|Äpfel|apple
🍐|die|Birne|Birnen|pear
🍊|die|Orange|Orangen|orange
🍋|die|Zitrone|Zitronen|lemon
🍌|die|Banane|Bananen|banana
🍉|die|Wassermelone|Wassermelonen|watermelon
🍇|die|Traube|Trauben|grape
🍓|die|Erdbeere|Erdbeeren|strawberry
🫐|die|Heidelbeere|Heidelbeeren|blueberry
🍒|die|Kirsche|Kirschen|cherry
🍑|der|Pfirsich|Pfirsiche|peach
🥭|die|Mango|Mangos|mango
🍍|die|Ananas|Ananas|pineapple
🥥|die|Kokosnuss|Kokosnüsse|coconut
🥝|die|Kiwi|Kiwis|kiwi
🍅|die|Tomate|Tomaten|tomato
🍆|die|Aubergine|Auberginen|aubergine
🥑|die|Avocado|Avocados|avocado
🥦|der|Brokkoli|Brokkoli|broccoli
🥬|der|Salat|Salate|lettuce
🥒|die|Gurke|Gurken|cucumber
🌶️|die|Peperoni|Peperoni|chilli pepper
🫑|die|Paprika|Paprikas|bell pepper
🌽|der|Mais|-|corn|Der Mais ist gelb.|The corn is yellow.
🥕|die|Karotte|Karotten|carrot
🧄|der|Knoblauch|-|garlic|Der Knoblauch riecht stark.|The garlic smells strong.
🧅|die|Zwiebel|Zwiebeln|onion
🥔|die|Kartoffel|Kartoffeln|potato
🍠|die|Süßkartoffel|Süßkartoffeln|sweet potato
🥜|die|Erdnuss|Erdnüsse|peanut
🌰|die|Kastanie|Kastanien|chestnut
🫘|die|Bohne|Bohnen|bean
🥚|das|Ei|Eier|egg
🧀|der|Käse|-|cheese|Der Käse ist lecker.|The cheese is tasty.
🥩|das|Fleisch|-|meat|Das Fleisch ist frisch.|The meat is fresh.
🍗|das|Hähnchen|Hähnchen|chicken (food)
🥓|der|Speck|-|bacon|Ich esse gern Speck.|I like eating bacon.
🐟|der|Fisch|Fische|fish
🦐|die|Garnele|Garnelen|prawn
🍚|der|Reis|-|rice|Der Reis ist heiß.|The rice is hot.
🍝|die|Nudel|Nudeln|noodle
🍞|das|Brot|Brote|bread
🧈|die|Butter|-|butter|Die Butter ist weich.|The butter is soft.
🍯|der|Honig|-|honey|Der Honig ist süß.|The honey is sweet.
🥛|die|Milch|-|milk|Die Milch ist kalt.|The milk is cold.
🛒|der|Einkaufswagen|Einkaufswagen|shopping trolley
🛍️|die|Einkaufstüte|Einkaufstüten|shopping bag
💰|das|Geld|-|money|Ich habe kein Geld.|I have no money.
🪙|die|Münze|Münzen|coin
💶|der|Geldschein|Geldscheine|banknote
🧾|die|Quittung|Quittungen|receipt
⚖️|die|Waage|Waagen|scales`},

{id:'cafe',name:'Café & Bäckerei',en:'Café & bakery',floor:'#e9d2bd',line:'#8a5a3c',pat:'checker',
npc:{name:'Jonas',role:'barista',look:{skin:'#f0c29b',hair:'#d9a441',shirt:'#3b3b3b',pants:'#6b4a2f'},
greet:['Hallo! Was darf es sein?','Hi! What can I get you?'],
topic:'ordering food and drinks, what you like to eat',persona:'a relaxed barista who bakes the best pretzels in town',
script:[["Hallo! Was darf es sein?","Hi! What can I get you?",["Einen Kaffee, bitte.","Ich darf Kaffee sein.","Kaffee ist es, danke nein."]],["Mit Milch?","With milk?",["Ja, mit Milch, bitte.","Ja, ich bin Milch.","Milch heißt nein."]],["Möchtest du auch etwas essen?","Would you like something to eat too?",["Ja, ein Croissant, bitte.","Ja, ich esse möchten.","Nein, ich bin Hunger."]]],
list:`möchten|would like|Ich möchte einen Kaffee.|I'd like a coffee.
wollen|to want|Willst du mitkommen?|Do you want to come along?
können|can / to be able|Ich kann gut kochen.|I can cook well.
müssen|must / to have to|Ich muss jetzt gehen.|I have to go now.
dürfen|may / to be allowed|Darf ich hier sitzen?|May I sit here?
sollen|should / supposed to|Was soll ich machen?|What should I do?
mögen|to like|Ich mag Schokolade.|I like chocolate.
gern|gladly / like to|Ich trinke gern Tee.|I like drinking tea.
bestellen|to order|Ich bestelle eine Pizza.|I'm ordering a pizza.
kochen|to cook|Er kocht Suppe.|He's cooking soup.
backen|to bake|Wir backen Brezeln.|We're baking pretzels.
schmecken|to taste|Der Kuchen schmeckt gut.|The cake tastes good.
lecker|tasty|Das ist sehr lecker!|That's very tasty!
süß|sweet|Die Torte ist süß.|The gateau is sweet.
salzig|salty|Die Suppe ist zu salzig.|The soup is too salty.
heiß|hot|Vorsicht, der Tee ist heiß!|Careful, the tea is hot!
kalt|cold|Das Bier ist kalt.|The beer is cold.
der Hunger|hunger|Ich habe Hunger.|I'm hungry.
der Durst|thirst|Hast du Durst?|Are you thirsty?
das Frühstück|breakfast|Das Frühstück ist fertig.|Breakfast is ready.
das Mittagessen|lunch|Was gibt es zum Mittagessen?|What's for lunch?
das Abendessen|dinner|Das Abendessen ist um sieben.|Dinner is at seven.
die Speisekarte|menu|Die Speisekarte, bitte.|The menu, please.
die Rechnung|bill|Die Rechnung, bitte!|The bill, please!
das Trinkgeld|tip|Das Trinkgeld ist für Sie.|The tip is for you.
der Kellner|waiter|Der Kellner bringt den Tee.|The waiter brings the tea.
Prost!|cheers!|Prost auf uns!|Cheers to us!
Guten Appetit!|enjoy your meal|Guten Appetit, alle zusammen!|Enjoy your meal, everyone!
zusammen|together|Wir essen zusammen.|We eat together.
noch|still / another|Noch einen Kaffee, bitte.|Another coffee, please.`},
items:`☕|der|Kaffee|Kaffees|coffee
🍵|der|Tee|Tees|tea
🧃|der|Saft|Säfte|juice
🥤|das|Getränk|Getränke|drink
🍺|das|Bier|Biere|beer
🍷|der|Wein|Weine|wine
🥂|der|Sekt|-|sparkling wine|Zum Geburtstag gibt es Sekt.|There's sparkling wine for the birthday.
🍾|die|Flasche|Flaschen|bottle
🥃|das|Glas|Gläser|glass
🍹|der|Cocktail|Cocktails|cocktail
🥐|das|Croissant|Croissants|croissant
🥨|die|Brezel|Brezeln|pretzel
🥖|das|Baguette|Baguettes|baguette
🧁|der|Muffin|Muffins|muffin
🎂|die|Torte|Torten|gateau
🍰|der|Kuchen|Kuchen|cake
🍪|der|Keks|Kekse|biscuit
🍩|der|Donut|Donuts|doughnut
🍫|die|Schokolade|Schokoladen|chocolate
🍬|das|Bonbon|Bonbons|sweet
🍭|der|Lutscher|Lutscher|lollipop
🍦|das|Eis|-|ice cream|Das Eis ist kalt und süß.|The ice cream is cold and sweet.
🥞|der|Pfannkuchen|Pfannkuchen|pancake
🧇|die|Waffel|Waffeln|waffle
🥪|das|Sandwich|Sandwiches|sandwich
🍕|die|Pizza|Pizzas|pizza
🍔|der|Hamburger|Hamburger|hamburger
🌭|das|Würstchen|Würstchen|sausage
🍜|die|Suppe|Suppen|soup`},

{id:'school',name:'Schule & Büro',en:'School & office',floor:'#efe0a8',line:'#8f7a3a',pat:'tiles',
npc:{name:'Herr Klaus',role:'teacher',look:{skin:'#efc6a0',hair:'#8a8a8a',shirt:'#2f5fa8',pants:'#3a3a3a'},
greet:['Guten Morgen! Heute lernen wir die kleinen Wörter.','Good morning! Today we learn the little words.'],
topic:'school, learning German, grammar questions and the meaning of words',persona:'a patient, slightly nerdy German teacher who loves grammar',
script:[["Guten Morgen! Hast du die Hausaufgabe gemacht?","Good morning! Did you do the homework?",["Ja, hier ist sie.","Ja, ich bin Hausaufgabe.","Nein, die Hausaufgabe macht mich."]],["Was bedeutet „Wort“?","What does 'Wort' mean?",["Es bedeutet „word“.","Es ist ein Wörter.","Ich bedeute Buch."]],["Sehr gut! Kannst du das buchstabieren?","Very good! Can you spell that?",["Ja: W-O-R-T.","Ja, ich kann Buch.","Nein, buchstabieren ist rot."]]],
list:`ich|I|Ich lerne Deutsch.|I'm learning German.
du|you (informal)|Du bist nett.|You are nice.
er|he|Er ist mein Lehrer.|He is my teacher.
sie|she / they|Sie wohnt in Köln.|She lives in Cologne.
es|it|Es regnet.|It's raining.
wir|we|Wir lernen zusammen.|We learn together.
ihr|you (plural)|Habt ihr Zeit?|Do you (all) have time?
Sie|you (formal)|Können Sie mir helfen?|Can you help me?
mein|my|Das ist mein Buch.|That is my book.
dein|your|Ist das dein Stift?|Is that your pen?
unser|our|Unser Haus ist klein.|Our house is small.
ein / eine|a / an|Ich habe eine Frage.|I have a question.
kein|no / not a|Ich habe kein Auto.|I don't have a car.
nicht|not|Das ist nicht richtig.|That isn't right.
und|and|Kaffee und Kuchen|coffee and cake
oder|or|Tee oder Kaffee?|Tea or coffee?
aber|but|Klein, aber schön.|Small but beautiful.
weil|because|Ich bleibe zu Hause, weil ich krank bin.|I'm staying home because I'm ill.
dass|that (conjunction)|Ich weiß, dass du müde bist.|I know that you are tired.
wenn|if / when|Wenn es regnet, bleibe ich hier.|If it rains, I'll stay here.
denn|because / for|Ich esse, denn ich habe Hunger.|I'm eating, for I'm hungry.
also|so / therefore|Also, was machen wir?|So, what shall we do?
auch|also / too|Ich komme auch.|I'm coming too.
sehr|very|Das ist sehr gut.|That is very good.
nur|only|Ich habe nur fünf Euro.|I only have five euros.
schon|already|Ich bin schon fertig.|I'm already finished.
wieder|again|Bis wieder!|Until next time!
hier|here|Ich bin hier.|I am here.
dort|there|Das Café ist dort.|The café is there.
mit|with|Ich fahre mit dem Bus.|I go by bus.
ohne|without|Kaffee ohne Milch.|Coffee without milk.
für|for|Das ist für dich.|That's for you.
in|in|Ich wohne in Berlin.|I live in Berlin.
auf|on|Das Buch liegt auf dem Tisch.|The book is on the table.
unter|under|Die Katze ist unter dem Bett.|The cat is under the bed.
über|over / about|Das Bild hängt über dem Sofa.|The picture hangs above the sofa.
neben|next to|Ich sitze neben Mia.|I'm sitting next to Mia.
vor|in front of / before|Ich warte vor der Schule.|I'm waiting in front of the school.
hinter|behind|Der Garten ist hinter dem Haus.|The garden is behind the house.
zwischen|between|Die Bank ist zwischen den Bäumen.|The bench is between the trees.
zu|to|Ich gehe zu Oma.|I'm going to Grandma's.
nach|to / after|Nach dem Essen gehen wir.|After the meal we'll go.
von|from / of|Das ist ein Brief von Lukas.|That is a letter from Lukas.
aus|from / out of|Ich komme aus Spanien.|I come from Spain.
bei|at / near|Ich bin bei Mia.|I'm at Mia's.
alle|all / everyone|Alle sind hier.|Everyone is here.
etwas|something|Möchtest du etwas trinken?|Would you like something to drink?
nichts|nothing|Ich sehe nichts.|I see nothing.
das Wort|word|Das Wort ist neu.|The word is new.
der Satz|sentence|Schreib einen Satz.|Write a sentence.
die Frage|question|Ich habe eine Frage.|I have a question.
die Antwort|answer|Die Antwort ist richtig.|The answer is right.
die Sprache|language|Deutsch ist eine schöne Sprache.|German is a beautiful language.
Deutsch|German (language)|Ich spreche ein bisschen Deutsch.|I speak a little German.
der Lehrer|teacher (m)|Der Lehrer erklärt die Regel.|The teacher explains the rule.
die Lehrerin|teacher (f)|Die Lehrerin ist nett.|The teacher is nice.
der Schüler|pupil|Der Schüler macht Hausaufgaben.|The pupil does homework.
die Hausaufgabe|homework|Die Hausaufgabe ist schwer.|The homework is hard.
die Prüfung|exam|Morgen habe ich eine Prüfung.|I have an exam tomorrow.
erklären|to explain|Kannst du das erklären?|Can you explain that?
wiederholen|to repeat|Können Sie das wiederholen?|Can you repeat that?
üben|to practise|Ich übe jeden Tag.|I practise every day.
buchstabieren|to spell|Wie buchstabiert man das?|How do you spell that?`},
items:`📚|das|Buch|Bücher|book
📓|das|Heft|Hefte|exercise book
📒|das|Notizbuch|Notizbücher|notebook
📄|das|Papier|Papiere|paper
✏️|der|Bleistift|Bleistifte|pencil
🖊️|der|Kugelschreiber|Kugelschreiber|pen
🖍️|der|Buntstift|Buntstifte|crayon
🖌️|der|Pinsel|Pinsel|paintbrush
🎨|die|Palette|Paletten|palette
📏|das|Lineal|Lineale|ruler
📐|das|Geodreieck|Geodreiecke|set square
✂️|die|Schere|Scheren|scissors
📎|die|Büroklammer|Büroklammern|paper clip
📌|die|Reißzwecke|Reißzwecken|drawing pin
📁|der|Ordner|Ordner|folder
📅|der|Kalender|Kalender|calendar
✉️|der|Brief|Briefe|letter
📮|der|Briefkasten|Briefkästen|postbox
📰|die|Zeitung|Zeitungen|newspaper
🖨️|der|Drucker|Drucker|printer
⌨️|die|Tastatur|Tastaturen|keyboard
🖱️|die|Computermaus|Computermäuse|computer mouse
💾|die|Diskette|Disketten|floppy disk
📷|die|Kamera|Kameras|camera
🔍|die|Lupe|Lupen|magnifying glass
🔬|das|Mikroskop|Mikroskope|microscope
🔭|das|Teleskop|Teleskope|telescope
🌐|der|Globus|Globen|globe
🧪|das|Reagenzglas|Reagenzgläser|test tube
🎓|der|Abschluss|Abschlüsse|graduation
🏫|die|Schule|Schulen|school
🔔|die|Glocke|Glocken|bell
🪧|das|Schild|Schilder|sign
📋|das|Klemmbrett|Klemmbretter|clipboard
📊|das|Diagramm|Diagramme|chart
🔒|das|Schloss|Schlösser|lock`},

{id:'station',name:'Bahnhof',en:'Station',floor:'#a7aeb8',line:'#4f5763',pat:'asphalt',
npc:{name:'Herr Becker',role:'station master',look:{skin:'#e8b892',hair:'#3a2a1a',shirt:'#c0392b',pants:'#22304a'},
greet:['Guten Tag! Der Zug hat leider Verspätung.','Hello! The train is unfortunately delayed.'],
topic:'travel, train tickets, times, days and asking for directions',persona:'a precise, polite station master who is proud of punctual trains',
script:[["Guten Tag! Wohin möchten Sie fahren?","Hello! Where would you like to go?",["Nach München, bitte.","Ich bin München.","Morgen ist Zug."]],["Hin und zurück?","Return ticket?",["Nur hin, bitte.","Ja, zurück hin ist.","Der Zug heißt zurück."]],["Der Zug fährt um zehn Uhr von Gleis drei.","The train leaves at ten from platform three.",["Danke! Hat der Zug Verspätung?","Danke, ich bin Gleis drei.","Zehn Uhr ist mein Name."]]],
list:`der Montag|Monday|Am Montag arbeite ich.|On Monday I work.
der Dienstag|Tuesday|Am Dienstag habe ich Deutsch.|On Tuesday I have German.
der Mittwoch|Wednesday|Am Mittwoch gehe ich schwimmen.|On Wednesday I go swimming.
der Donnerstag|Thursday|Der Markt ist am Donnerstag.|The market is on Thursday.
der Freitag|Friday|Am Freitag gehen wir aus.|On Friday we go out.
der Samstag|Saturday|Am Samstag schlafe ich lange.|On Saturday I sleep in.
der Sonntag|Sunday|Am Sonntag besuche ich Oma.|On Sunday I visit Grandma.
der Januar|January|Im Januar ist es kalt.|In January it's cold.
der Februar|February|Der Februar ist kurz.|February is short.
der März|March|Im März kommt der Frühling.|In March spring comes.
der April|April|Im April regnet es oft.|In April it often rains.
der Mai|May|Im Mai blühen die Blumen.|In May the flowers bloom.
der Juni|June|Mein Geburtstag ist im Juni.|My birthday is in June.
der Juli|July|Im Juli ist es heiß.|In July it's hot.
der August|August|Im August fahren wir ans Meer.|In August we go to the sea.
der September|September|Im September beginnt die Schule.|In September school starts.
der Oktober|October|Im Oktober fallen die Blätter.|In October the leaves fall.
der November|November|Der November ist grau.|November is grey.
der Dezember|December|Im Dezember schneit es.|In December it snows.
heute|today|Heute ist Montag.|Today is Monday.
morgen|tomorrow|Bis morgen!|See you tomorrow!
gestern|yesterday|Gestern war ich müde.|Yesterday I was tired.
jetzt|now|Ich muss jetzt gehen.|I have to go now.
später|later|Wir sprechen später.|We'll talk later.
früh|early|Ich stehe früh auf.|I get up early.
spät|late|Es ist schon spät.|It's already late.
immer|always|Der Zug ist immer pünktlich.|The train is always on time.
nie|never|Ich trinke nie Kaffee.|I never drink coffee.
oft|often|Ich fahre oft Bus.|I often take the bus.
manchmal|sometimes|Manchmal regnet es.|Sometimes it rains.
die Zeit|time|Hast du Zeit?|Do you have time?
die Stunde|hour|Die Fahrt dauert eine Stunde.|The journey takes an hour.
die Minute|minute|Der Bus kommt in fünf Minuten.|The bus comes in five minutes.
der Tag|day|Guten Tag!|Good day!
die Woche|week|Bis nächste Woche!|See you next week!
der Monat|month|Ich bleibe einen Monat.|I'm staying for a month.
das Jahr|year|Ich lerne seit einem Jahr Deutsch.|I've been learning German for a year.
wer|who|Wer ist das?|Who is that?
was|what|Was ist das?|What is that?
wo|where|Wo ist der Bahnhof?|Where is the station?
wohin|where to|Wohin fährst du?|Where are you going?
woher|where from|Woher kommst du?|Where are you from?
wann|when|Wann fährt der Zug?|When does the train leave?
warum|why|Warum lernst du Deutsch?|Why are you learning German?
wie|how|Wie heißt du?|What's your name?
wie viel|how much|Wie viel kostet das?|How much does that cost?
abfahren|to depart|Der Zug fährt um acht ab.|The train departs at eight.
ankommen|to arrive|Wann kommen wir an?|When do we arrive?
umsteigen|to change (trains)|Sie müssen in Köln umsteigen.|You have to change in Cologne.
reisen|to travel|Ich reise gern.|I like travelling.
die Verspätung|delay|Der Zug hat Verspätung.|The train is delayed.
pünktlich|on time|Sei bitte pünktlich!|Please be on time!
links|left|Gehen Sie nach links.|Go left.
rechts|right|Das Hotel ist rechts.|The hotel is on the right.
geradeaus|straight ahead|Immer geradeaus!|Keep going straight!`},
items:`🚆|der|Zug|Züge|train
🚇|die|U-Bahn|U-Bahnen|underground train
🚊|die|Straßenbahn|Straßenbahnen|tram
🚌|der|Bus|Busse|bus
🚕|das|Taxi|Taxis|taxi
🚗|das|Auto|Autos|car
🚓|das|Polizeiauto|Polizeiautos|police car
🚑|der|Krankenwagen|Krankenwagen|ambulance
🚒|das|Feuerwehrauto|Feuerwehrautos|fire engine
🚚|der|Lastwagen|Lastwagen|lorry
🚜|der|Traktor|Traktoren|tractor
🏍️|das|Motorrad|Motorräder|motorbike
🛵|der|Roller|Roller|scooter
🚲|das|Fahrrad|Fahrräder|bicycle
🛴|der|Tretroller|Tretroller|kick scooter
✈️|das|Flugzeug|Flugzeuge|aeroplane
🚁|der|Hubschrauber|Hubschrauber|helicopter
🚀|die|Rakete|Raketen|rocket
⛵|das|Segelboot|Segelboote|sailing boat
🚢|das|Schiff|Schiffe|ship
🛶|das|Kanu|Kanus|canoe
⚓|der|Anker|Anker|anchor
🚦|die|Ampel|Ampeln|traffic light
🛑|das|Stoppschild|Stoppschilder|stop sign
🚧|die|Baustelle|Baustellen|roadworks
⛽|die|Tankstelle|Tankstellen|petrol station
🛞|das|Rad|Räder|wheel
🗺️|die|Landkarte|Landkarten|map
🧭|der|Kompass|Kompasse|compass
🧳|der|Koffer|Koffer|suitcase
🎫|die|Fahrkarte|Fahrkarten|ticket
🚏|die|Haltestelle|Haltestellen|bus stop
🛤️|das|Gleis|Gleise|railway track
🚉|der|Bahnhof|Bahnhöfe|station
🅿️|der|Parkplatz|Parkplätze|car park
⏱️|die|Stoppuhr|Stoppuhren|stopwatch`},

{id:'fashion',name:'Modegeschäft',en:'Clothes shop',floor:'#e8b4c6',line:'#93465f',pat:'tiles',
npc:{name:'Mia',role:'shop assistant',look:{skin:'#f3cfb3',hair:'#b5312b',shirt:'#f2c14e',pants:'#2e2a4f'},
greet:['Hallo! Kann ich dir helfen? Das ist ganz neu!','Hi! Can I help you? This is brand new!'],
topic:'clothes, describing things, sizes and what looks good',persona:'a stylish, enthusiastic shop assistant who has an opinion about everything',
script:[["Hallo! Kann ich helfen?","Hi! Can I help?",["Ja, ich suche einen Mantel.","Ja, ich bin einen Mantel.","Nein, Mantel hilft."]],["Welche Größe brauchst du?","What size do you need?",["Größe M, bitte.","Ich brauche groß Mantel bin.","Die Größe ist blau."]],["Möchtest du ihn anprobieren?","Would you like to try it on?",["Ja, gern. Danke!","Ja, ich probiere die Kabine Mantel.","Nein, ich bin anprobieren."]]],
list:`groß|big / tall|Der Mantel ist zu groß.|The coat is too big.
klein|small|Die Mütze ist klein.|The hat is small.
lang|long|Das Kleid ist lang.|The dress is long.
kurz|short|Die Hose ist zu kurz.|The trousers are too short.
neu|new|Meine Schuhe sind neu.|My shoes are new.
alt|old|Das Hemd ist alt.|The shirt is old.
schön|beautiful / nice|Das Kleid ist schön.|The dress is beautiful.
hässlich|ugly|Der Hut ist hässlich.|The hat is ugly.
jung|young|Sie ist sehr jung.|She is very young.
dick|thick / fat|Der Pullover ist dick.|The jumper is thick.
dünn|thin|Die Bluse ist dünn.|The blouse is thin.
weich|soft|Der Schal ist weich.|The scarf is soft.
hart|hard|Der Stuhl ist hart.|The chair is hard.
schwer|heavy / difficult|Der Koffer ist schwer.|The suitcase is heavy.
leicht|light / easy|Die Jacke ist leicht.|The jacket is light.
warm|warm|Der Mantel ist warm.|The coat is warm.
sauber|clean|Das T-Shirt ist sauber.|The T-shirt is clean.
schmutzig|dirty|Die Schuhe sind schmutzig.|The shoes are dirty.
eng|tight|Die Hose ist zu eng.|The trousers are too tight.
weit|wide / loose / far|Das Kleid ist weit.|The dress is loose.
bequem|comfortable|Die Schuhe sind bequem.|The shoes are comfortable.
modern|modern|Das ist sehr modern.|That is very modern.
hell|bright / light|Das Zimmer ist hell.|The room is bright.
dunkel|dark|Im Winter ist es früh dunkel.|In winter it's dark early.
einfach|simple / easy|Das ist ganz einfach.|That's really simple.
schnell|fast|Das geht schnell.|That's quick.
langsam|slow|Bitte sprich langsam.|Please speak slowly.
laut|loud|Die Musik ist laut.|The music is loud.
leise|quiet|Bitte sei leise.|Please be quiet.
voll|full|Der Laden ist voll.|The shop is full.
leer|empty|Die Flasche ist leer.|The bottle is empty.
richtig|correct|Das ist richtig.|That is correct.
falsch|wrong|Das ist falsch.|That is wrong.
wichtig|important|Das ist sehr wichtig.|That is very important.
interessant|interesting|Das Buch ist interessant.|The book is interesting.
langweilig|boring|Der Film ist langweilig.|The film is boring.
toll|great|Das sieht toll aus!|That looks great!
anziehen|to put on (clothes)|Ich ziehe die Jacke an.|I'm putting on the jacket.
ausziehen|to take off (clothes)|Zieh die Schuhe aus!|Take off your shoes!
tragen|to wear / carry|Sie trägt ein Kleid.|She is wearing a dress.
passen|to fit|Die Hose passt gut.|The trousers fit well.
gefallen|to please (to like)|Das Kleid gefällt mir.|I like the dress.
anprobieren|to try on|Kann ich das anprobieren?|Can I try that on?
die Größe|size|Welche Größe haben Sie?|What size are you?`},
items:`👕|das|T-Shirt|T-Shirts|T-shirt
👔|das|Hemd|Hemden|shirt
👖|die|Hose|Hosen|trousers
👗|das|Kleid|Kleider|dress
👚|die|Bluse|Blusen|blouse
🧥|der|Mantel|Mäntel|coat
🥼|der|Kittel|Kittel|lab coat
🦺|die|Weste|Westen|vest
🩳|die|Shorts|Shorts|shorts
👙|der|Bikini|Bikinis|bikini
🩱|der|Badeanzug|Badeanzüge|swimsuit
🧦|die|Socke|Socken|sock
🧤|der|Handschuh|Handschuhe|glove
🧣|der|Schal|Schals|scarf
🎩|der|Hut|Hüte|hat
🧢|die|Mütze|Mützen|cap
👒|der|Sonnenhut|Sonnenhüte|sun hat
👟|der|Turnschuh|Turnschuhe|trainer
👞|der|Schuh|Schuhe|shoe
👢|der|Stiefel|Stiefel|boot
👠|der|Absatzschuh|Absatzschuhe|high-heeled shoe
🩴|die|Sandale|Sandalen|sandal
👜|die|Handtasche|Handtaschen|handbag
🎒|der|Rucksack|Rucksäcke|backpack
👛|der|Geldbeutel|Geldbeutel|purse
💼|die|Aktentasche|Aktentaschen|briefcase
👓|die|Brille|Brillen|glasses
🕶️|die|Sonnenbrille|Sonnenbrillen|sunglasses
💍|der|Ring|Ringe|ring
📿|die|Halskette|Halsketten|necklace
⌚|die|Armbanduhr|Armbanduhren|wristwatch
👑|die|Krone|Kronen|crown
🌂|der|Regenschirm|Regenschirme|umbrella
🎀|die|Schleife|Schleifen|bow
💄|der|Lippenstift|Lippenstifte|lipstick
💅|der|Nagellack|Nagellacke|nail polish
🏷️|das|Preisschild|Preisschilder|price tag`},

{id:'doctor',name:'Arztpraxis',en:"Doctor's surgery",floor:'#cfe8ec',line:'#3f7f8c',pat:'tiles',
npc:{name:'Dr. Schmidt',role:'doctor',look:{skin:'#f2cfb0',hair:'#4b2c1a',shirt:'#f4f4f4',pants:'#3f7f8c'},
greet:['Guten Tag. Was fehlt Ihnen denn?','Hello. So what seems to be the problem?'],
topic:'health, how you feel, the body and emotions',persona:'a calm, kind doctor who speaks clearly and reassuringly',
script:[["Guten Tag. Was fehlt Ihnen?","Hello. What's the matter?",["Ich habe Kopfschmerzen.","Ich bin Kopfschmerzen.","Mir fehlt ein Apfel."]],["Seit wann haben Sie das?","Since when have you had it?",["Seit gestern.","Seit morgen.","Ich habe seit."]],["Nehmen Sie diese Tabletten und ruhen Sie sich aus.","Take these tablets and get some rest.",["Vielen Dank, Frau Doktor.","Ich nehme den Bus.","Die Tablette ist müde."]]],
list:`krank|ill|Ich bin krank.|I am ill.
gesund|healthy|Obst ist gesund.|Fruit is healthy.
müde|tired|Ich bin so müde.|I'm so tired.
glücklich|happy|Ich bin heute glücklich.|I'm happy today.
traurig|sad|Warum bist du traurig?|Why are you sad?
wütend|angry|Er ist wütend.|He is angry.
nervös|nervous|Vor der Prüfung bin ich nervös.|I'm nervous before the exam.
ruhig|calm / quiet|Bleib ruhig.|Stay calm.
froh|glad|Ich bin froh, dass du da bist.|I'm glad you're here.
Angst haben|to be afraid|Ich habe Angst vor Spinnen.|I'm afraid of spiders.
der Schmerz|pain|Der Schmerz ist stark.|The pain is strong.
wehtun|to hurt|Mein Bein tut weh.|My leg hurts.
die Kopfschmerzen|headache|Ich habe Kopfschmerzen.|I have a headache.
die Bauchschmerzen|stomach ache|Er hat Bauchschmerzen.|He has stomach ache.
husten|to cough|Das Kind hustet.|The child is coughing.
sich fühlen|to feel|Ich fühle mich nicht gut.|I don't feel well.
sich ausruhen|to rest|Ruhen Sie sich aus.|Get some rest.
der Arzt|doctor (m)|Ich gehe zum Arzt.|I'm going to the doctor.
die Ärztin|doctor (f)|Die Ärztin ist sehr nett.|The doctor is very nice.
der Termin|appointment|Ich habe um zehn einen Termin.|I have an appointment at ten.
das Rezept|prescription / recipe|Hier ist Ihr Rezept.|Here is your prescription.
die Apotheke|pharmacy|Die Apotheke ist neben der Bank.|The pharmacy is next to the bank.
Gute Besserung!|get well soon|Gute Besserung, Lukas!|Get well soon, Lukas!
atmen|to breathe|Bitte tief atmen.|Please breathe deeply.
lachen|to laugh|Wir lachen viel.|We laugh a lot.
weinen|to cry|Das Baby weint.|The baby is crying.
lieben|to love|Ich liebe dich.|I love you.
die Liebe|love|Liebe ist wichtig.|Love is important.
Hilfe!|help!|Hilfe! Ich brauche einen Arzt!|Help! I need a doctor!
der Notfall|emergency|Das ist ein Notfall!|This is an emergency!`},
items:`👁️|das|Auge|Augen|eye
👂|das|Ohr|Ohren|ear
👃|die|Nase|Nasen|nose
👄|der|Mund|Münder|mouth
👅|die|Zunge|Zungen|tongue
🦷|der|Zahn|Zähne|tooth
🦴|der|Knochen|Knochen|bone
🫀|das|Herz|Herzen|heart
🫁|die|Lunge|Lungen|lung
🧠|das|Gehirn|Gehirne|brain
✋|die|Hand|Hände|hand
☝️|der|Finger|Finger|finger
💪|der|Arm|Arme|arm
🦵|das|Bein|Beine|leg
🦶|der|Fuß|Füße|foot
👶|das|Baby|Babys|baby
💇|das|Haar|Haare|hair
🩸|das|Blut|-|blood|Das Blut ist rot.|Blood is red.
💊|die|Tablette|Tabletten|tablet
💉|die|Spritze|Spritzen|syringe
🩹|das|Pflaster|Pflaster|plaster
🩺|das|Stethoskop|Stethoskope|stethoscope
🩼|die|Krücke|Krücken|crutch
🦽|der|Rollstuhl|Rollstühle|wheelchair
😷|die|Maske|Masken|mask
🤧|die|Erkältung|Erkältungen|cold (illness)
🤒|das|Fieber|-|fever|Ich habe Fieber.|I have a fever.
🏥|das|Krankenhaus|Krankenhäuser|hospital
🦠|der|Keim|Keime|germ
🫂|die|Umarmung|Umarmungen|hug
😴|der|Schlaf|-|sleep|Schlaf ist wichtig.|Sleep is important.
🤕|die|Verletzung|Verletzungen|injury`},

{id:'library',name:'Bibliothek',en:'Library',floor:'#8a5a3a',line:'#3d2414',pat:'planks',lib:1,
npc:{name:'Frau Ida',role:'librarian',look:{skin:'#e9bf98',hair:'#5c5c7a',shirt:'#3e6b4a',pants:'#2d2d3a'},
greet:['Willkommen in der Bibliothek! Psst, bitte leise.','Welcome to the library! Shh, quiet please.'],
topic:'books, reading, stories and learning new words',persona:'a gentle librarian who whispers and loves stories and word origins',
script:[["Willkommen in der Bibliothek! Was suchst du?","Welcome to the library! What are you looking for?",["Ich suche ein Buch über Tiere.","Ich bin ein Buch.","Ich suche leise."]],["Möchtest du das Buch leihen?","Would you like to borrow the book?",["Ja, bitte. Bis wann?","Ja, ich leihe mich.","Nein, das Buch liest mich."]],["Bitte gib es in zwei Wochen zurück.","Please return it in two weeks.",["Okay, mache ich. Danke!","Zwei Wochen bin ich.","Zurück ist die Bibliothek."]]],
list:`die Bibliothek|library|Die Bibliothek ist ruhig.|The library is quiet.
die Geschichte|story / history|Erzähl mir eine Geschichte!|Tell me a story!
das Märchen|fairy tale|Das Märchen ist alt.|The fairy tale is old.
der Roman|novel|Ich lese einen Roman.|I'm reading a novel.
die Seite|page|Lies Seite zehn.|Read page ten.
das Kapitel|chapter|Das erste Kapitel ist spannend.|The first chapter is exciting.
der Autor|author|Der Autor kommt aus Wien.|The author is from Vienna.
leihen|to lend / borrow|Kann ich das Buch leihen?|Can I borrow the book?
zurückgeben|to give back|Ich gebe das Buch morgen zurück.|I'll return the book tomorrow.
das Wörterbuch|dictionary|Ich brauche ein Wörterbuch.|I need a dictionary.
die Bedeutung|meaning|Was ist die Bedeutung?|What is the meaning?
bedeuten|to mean|Was bedeutet das?|What does that mean?
übersetzen|to translate|Kannst du das übersetzen?|Can you translate that?
erzählen|to tell (a story)|Oma erzählt ein Märchen.|Grandma tells a fairy tale.
das Gedicht|poem|Das Gedicht ist kurz.|The poem is short.
spannend|exciting|Der Roman ist spannend.|The novel is exciting.`},
items:``},

{id:'sport',name:'Sport & Freizeit',en:'Sport & leisure',floor:'#58a845',line:'#2c6a22',pat:'turf',
npc:{name:'Trainerin Kim',role:'coach',look:{skin:'#d9a27a',hair:'#111111',shirt:'#1f6fd1',pants:'#111827'},
greet:['Los geht’s! Bewegung macht glücklich!','Let’s go! Exercise makes you happy!'],
topic:'sport, music, hobbies and weekend plans',persona:'an energetic sports coach who also plays guitar in a band',
script:[["Was ist dein Hobby?","What is your hobby?",["Mein Hobby ist Fußball.","Mein Hobby bin ich.","Hobby ist ein Ball rot."]],["Wie oft spielst du?","How often do you play?",["Zweimal pro Woche.","Ich spiele Woche.","Oft bin ich Ball."]],["Spielst du auch ein Instrument?","Do you also play an instrument?",["Ja, ich spiele Gitarre.","Ja, ich bin Gitarre.","Nein, Instrument spielt mich."]]],
list:`das Hobby|hobby|Mein Hobby ist Lesen.|My hobby is reading.
der Sport|sport|Ich mache gern Sport.|I like doing sport.
trainieren|to train|Wir trainieren jeden Tag.|We train every day.
gewinnen|to win|Wir haben gewonnen!|We won!
verlieren|to lose|Ich verliere nie gern.|I never like losing.
das Spiel|game / match|Das Spiel beginnt um drei.|The match starts at three.
die Mannschaft|team|Unsere Mannschaft ist stark.|Our team is strong.
singen|to sing|Sie singt sehr schön.|She sings very beautifully.
tanzen|to dance|Wir tanzen die ganze Nacht.|We dance all night.
malen|to paint|Ich male ein Bild.|I'm painting a picture.
das Wochenende|weekend|Was machst du am Wochenende?|What are you doing at the weekend?
die Freizeit|free time|In meiner Freizeit lese ich.|In my free time I read.
der Spaß|fun|Das macht Spaß!|That's fun!
stark|strong|Er ist sehr stark.|He is very strong.
fit|fit|Ich will fit bleiben.|I want to stay fit.`},
items:`⚽|der|Fußball|Fußbälle|football
🏀|der|Basketball|Basketbälle|basketball
⚾|der|Baseball|Baseballs|baseball
🎾|der|Tennisball|Tennisbälle|tennis ball
🏐|der|Volleyball|Volleybälle|volleyball
🏓|das|Tischtennis|-|table tennis|Wir spielen Tischtennis.|We're playing table tennis.
🏸|der|Federball|Federbälle|shuttlecock
🥅|das|Tor|Tore|goal
⛳|die|Fahne|Fahnen|flag
🏒|der|Schläger|Schläger|stick / racket
🥊|der|Boxhandschuh|Boxhandschuhe|boxing glove
🛹|das|Skateboard|Skateboards|skateboard
⛸️|der|Schlittschuh|Schlittschuhe|ice skate
🎿|der|Ski|Skier|ski
🛷|der|Schlitten|Schlitten|sledge
🏆|der|Pokal|Pokale|trophy
🥇|die|Medaille|Medaillen|medal
🎯|die|Zielscheibe|Zielscheiben|target
🎳|die|Bowlingkugel|Bowlingkugeln|bowling ball
🎲|der|Würfel|Würfel|dice
🧩|das|Puzzle|Puzzles|puzzle
♟️|die|Schachfigur|Schachfiguren|chess piece
🎮|die|Spielkonsole|Spielkonsolen|games console
🃏|die|Spielkarte|Spielkarten|playing card
🎸|die|Gitarre|Gitarren|guitar
🎹|das|Klavier|Klaviere|piano
🥁|die|Trommel|Trommeln|drum
🎺|die|Trompete|Trompeten|trumpet
🎻|die|Geige|Geigen|violin
🎤|das|Mikrofon|Mikrofone|microphone
🎧|der|Kopfhörer|Kopfhörer|headphones
🎵|die|Note|Noten|musical note
🎬|der|Film|Filme|film
🎟️|die|Eintrittskarte|Eintrittskarten|admission ticket
🎭|das|Theater|Theater|theatre
🎣|die|Angel|Angeln|fishing rod`},

{id:'farm',name:'Bauernhof & Zoo',en:'Farm & zoo',floor:'#d9c06a',line:'#8a6d22',pat:'straw',
npc:{name:'Bauer Franz',role:'farmer',look:{skin:'#e2a982',hair:'#c9752e',shirt:'#3f8a3a',pants:'#2f4a7a'},
greet:['Moin! Die Tiere haben Hunger.','Hi! The animals are hungry.'],
topic:'animals, nature, the countryside and what animals do',persona:'a cheerful farmer with a big laugh who knows every animal by name',
script:[["Magst du Tiere?","Do you like animals?",["Ja, ich mag Hunde und Katzen.","Ja, ich bin ein Tier.","Nein, Tiere mögen mich Kuh."]],["Hast du ein Haustier?","Do you have a pet?",["Ja, ich habe eine Katze.","Ja, ich habe Haus.","Nein, ich bin Haustier."]],["Wie heißt sie?","What is her name?",["Sie heißt Luna.","Sie ist heißt.","Ich heiße Katze."]]],
list:`das Tier|animal|Das Tier ist groß.|The animal is big.
das Haustier|pet|Hast du ein Haustier?|Do you have a pet?
füttern|to feed|Ich füttere die Hühner.|I'm feeding the chickens.
der Bauernhof|farm|Der Bauernhof ist alt.|The farm is old.
der Zoo|zoo|Wir gehen in den Zoo.|We're going to the zoo.
wild|wild|Der Löwe ist ein wildes Tier.|The lion is a wild animal.
gefährlich|dangerous|Das Krokodil ist gefährlich.|The crocodile is dangerous.
süß (niedlich)|cute|Das Küken ist so niedlich!|The chick is so cute!
fliegen|to fly|Der Vogel fliegt.|The bird flies.
springen|to jump|Das Pferd springt.|The horse jumps.`},
items:`🐶|der|Hund|Hunde|dog
🐱|die|Katze|Katzen|cat
🐭|die|Maus|Mäuse|mouse
🐹|der|Hamster|Hamster|hamster
🐰|das|Kaninchen|Kaninchen|rabbit
🦊|der|Fuchs|Füchse|fox
🐻|der|Bär|Bären|bear
🐼|der|Panda|Pandas|panda
🐨|der|Koala|Koalas|koala
🐯|der|Tiger|Tiger|tiger
🦁|der|Löwe|Löwen|lion
🐮|die|Kuh|Kühe|cow
🐷|das|Schwein|Schweine|pig
🐵|der|Affe|Affen|monkey
🐔|das|Huhn|Hühner|chicken
🐣|das|Küken|Küken|chick
🐴|das|Pferd|Pferde|horse
🦄|das|Einhorn|Einhörner|unicorn
🐑|das|Schaf|Schafe|sheep
🐐|die|Ziege|Ziegen|goat
🐫|das|Kamel|Kamele|camel
🦒|die|Giraffe|Giraffen|giraffe
🐘|der|Elefant|Elefanten|elephant
🦏|das|Nashorn|Nashörner|rhino
🦛|das|Nilpferd|Nilpferde|hippo
🐊|das|Krokodil|Krokodile|crocodile
🐢|die|Schildkröte|Schildkröten|tortoise
🐍|die|Schlange|Schlangen|snake
🦎|die|Eidechse|Eidechsen|lizard
🐧|der|Pinguin|Pinguine|penguin
🦉|die|Eule|Eulen|owl
🦅|der|Adler|Adler|eagle
🦜|der|Papagei|Papageien|parrot
🦢|der|Schwan|Schwäne|swan
🐬|der|Delfin|Delfine|dolphin
🐳|der|Wal|Wale|whale
🦈|der|Hai|Haie|shark
🐙|der|Tintenfisch|Tintenfische|octopus
🦀|die|Krabbe|Krabben|crab
🐺|der|Wolf|Wölfe|wolf
🦌|der|Hirsch|Hirsche|deer
🦇|die|Fledermaus|Fledermäuse|bat
🐀|die|Ratte|Ratten|rat
🦓|das|Zebra|Zebras|zebra
🦘|das|Känguru|Kängurus|kangaroo
🌾|das|Getreide|-|grain|Das Getreide ist gelb.|The grain is yellow.`},

{id:'town',name:'Stadt & Werkstatt',en:'Town & workshop',floor:'#c4bdb0',line:'#5d564b',pat:'cobble',
npc:{name:'Polizist Ben',role:'police officer',look:{skin:'#8d5a3b',hair:'#1a1a1a',shirt:'#24448f',pants:'#1a2238'},
greet:['Hallo! Brauchen Sie Hilfe? Ich kenne jede Straße.','Hello! Do you need help? I know every street.'],
topic:'the town, directions, buildings, jobs and fixing things',persona:'a helpful police officer who gives very clear directions',
script:[["Kann ich Ihnen helfen?","Can I help you?",["Ja, wo ist das Museum?","Ja, ich bin Museum.","Nein, das Museum hilft."]],["Gehen Sie geradeaus und dann links.","Go straight ahead and then left.",["Geradeaus und links. Danke!","Links ist mein Name.","Ich gehe Museum heute rechts nein."]],["Ist es weit?","Is it far?",["Nein, nur fünf Minuten zu Fuß.","Ja, ich bin weit.","Fünf Minuten ist Fuß."]]],
list:`die Straße|street|Die Straße ist lang.|The street is long.
der Platz|square / place|Wir treffen uns am Platz.|We'll meet at the square.
die Ecke|corner|Das Café ist an der Ecke.|The café is on the corner.
die Arbeit|work|Ich gehe zur Arbeit.|I'm going to work.
der Beruf|job / profession|Was ist dein Beruf?|What is your job?
reparieren|to repair|Ich repariere das Fahrrad.|I'm repairing the bike.
bauen|to build|Sie bauen ein Haus.|They are building a house.
kaputt|broken|Das Auto ist kaputt.|The car is broken.
nah|near|Die Bank ist ganz nah.|The bank is very close.
fern|far|Das Museum ist nicht fern.|The museum isn't far.
besuchen|to visit|Ich besuche das Museum.|I'm visiting the museum.
treffen|to meet|Wir treffen uns um drei.|We're meeting at three.
die Adresse|address|Wie ist die Adresse?|What's the address?
zu Fuß|on foot|Ich gehe zu Fuß.|I'm walking.`},
items:`🏢|das|Bürogebäude|Bürogebäude|office building
🏦|die|Bank|Banken|bank
🏨|das|Hotel|Hotels|hotel
🏪|der|Laden|Läden|shop
🏛️|das|Museum|Museen|museum
⛪|die|Kirche|Kirchen|church
🏰|die|Burg|Burgen|castle
🏟️|das|Stadion|Stadien|stadium
🏭|die|Fabrik|Fabriken|factory
🗼|der|Turm|Türme|tower
🌉|die|Brücke|Brücken|bridge
🎡|das|Riesenrad|Riesenräder|big wheel
🎠|das|Karussell|Karussells|merry-go-round
🗽|die|Statue|Statuen|statue
🏙️|die|Stadt|Städte|city
🏘️|das|Dorf|Dörfer|village
🏠|das|Haus|Häuser|house
👮|der|Polizist|Polizisten|police officer
🛠️|das|Werkzeug|Werkzeuge|tool
🔨|der|Hammer|Hämmer|hammer
🪛|der|Schraubenzieher|Schraubenzieher|screwdriver
🔧|der|Schraubenschlüssel|Schraubenschlüssel|spanner
🪚|die|Säge|Sägen|saw
🪓|die|Axt|Äxte|axe
🔩|die|Schraube|Schrauben|screw
⛓️|die|Kette|Ketten|chain
🧱|der|Ziegelstein|Ziegelsteine|brick
⚙️|das|Zahnrad|Zahnräder|cog
🪝|der|Haken|Haken|hook
🔦|die|Taschenlampe|Taschenlampen|torch
🧰|der|Werkzeugkasten|Werkzeugkästen|toolbox`}
];
