// Spanish course: villages, village-1 conversations, story, diary, writing task and sentence patterns.
window.VILLAGES=[{name:'Villaluna',kind:'Pueblo inicial',en:'Starter village',grass:'#5fae4a',scen:'home'},{name:'Campoverde',kind:'Aldea agrícola',en:'Farm hamlet',grass:'#6cb24a',scen:'farm'},{name:'Mercadal',kind:'Ciudad mercado',en:'Market town',grass:'#5aa648',scen:'cafe'},{name:'Puenteclaro',kind:'Pueblo del río',en:'River village',grass:'#4fa356',scen:'market'},{name:'Peñablanca',kind:'Pueblo de montaña',en:'Mountain village',grass:'#6a9e58',scen:'doctor'},{name:'Puerto Gaviota',kind:'Ciudad portuaria',en:'Harbour town',grass:'#7ab35a',scen:'station'},{name:'Montelibro',kind:'Ciudad universitaria',en:'University town',grass:'#58a44c',scen:'library'},{name:'Aguaclara',kind:'Pueblo termal',en:'Spa town',grass:'#62b267',scen:'fashion'},{name:'Torrealta',kind:'Casco antiguo',en:'Old town',grass:'#5d9c4a',scen:'town'},{name:'Ciudad Nueva',kind:'Gran ciudad',en:'The big city',grass:'#6f9a5c',scen:'sport'}];
window.CUM=[100,300,600,1000,1500,2100,2800,3500,4200,5000];
window.ZONES=[{id:'home',npc:{name:'Abuela Rosa',role:'your neighbour',look:{skin:'#f1c9a5',hair:'#e8e8e8',shirt:'#8e5aa8',pants:'#4a3d5c'},
 greet:['¡Hola! ¿Cómo estás? ¡Mi casa es tu casa!','Hello! How are you? My house is your house!'],topic:'family, home and introducing yourself',persona:'a warm, chatty grandmother who loves asking about family',
 script:[['¡Hola! ¿Quién eres?','Hello! Who are you?',['Hola, soy Alex.','Soy una mesa.','El café es mi casa.']],['¿Cómo estás hoy?','How are you today?',['Muy bien, gracias. ¿Y tú?','Estoy un libro.','Es mi perro.']],['¿Quieres un café?','Do you want a coffee?',['Sí, por favor. Me gusta mucho el café.','Sí, soy un café.','No, vivo mañana.']]]}}];
window.CONVO=`
@yo
¡Hola! Soy Ana. ¿Eres Leo?|Hello! I'm Ana. Are you Leo?|No, no soy Leo.|No, I'm not Leo.
¿Bien?|All well?|Sí, bien, gracias. ¿Y tú?|Yes, fine, thanks. And you?
Yo soy Ana. ¿Y tú? ¿Eres Marta?|I am Ana. And you? Are you Marta?|Sí, soy Marta.|Yes, I'm Marta.
¿Tú eres Leo?|Are you Leo?|Sí, yo soy Leo. ¡Hola!|Yes, I am Leo. Hello!
@el, la
¿Qué es?|What is it?|Es un perro.|It is a dog.
¿Quién es este hombre?|Who is this man?|Es mi padre.|He is my father.
¿Es tu coche?|Is it your car?|No, no es mi coche.|No, it isn't my car.
¿Es un perro?|Is it a dog?|No, no es un perro. ¡Es un bebé!|No, it's not a dog. It's a baby!
@ella
¡Hola! ¿Estás bien?|Hello! Are you well?|Sí, estoy muy bien, gracias.|Yes, I'm very well, thanks.
¿Tienes un perro?|Do you have a dog?|Sí, tengo un perro. Es muy bueno.|Yes, I have a dog. He is very good.
¿Quién es ella? ¿Es tu madre?|Who is she? Is she your mother?|Sí, ella es mi madre.|Yes, she is my mother.
¿Ustedes son amigos?|Are you all friends?|Sí, somos amigos.|Yes, we are friends.
@mucho
¿Quieres café?|Do you want coffee?|No, gracias. Quiero agua.|No, thanks. I want water.
¿Qué haces?|What are you doing?|Hago café. ¿Quieres?|I'm making coffee. Do you want some?
¿Te gusta el perro?|Do you like the dog?|Sí, me gusta mucho.|Yes, I like him a lot.
¿Puedes venir?|Can you come?|No, no puedo.|No, I can't.
@ver
¿Cómo es el café?|How is the coffee?|Es muy bueno, gracias.|It's very good, thanks.
¿Dónde está mi teléfono?|Where is my phone?|Está aquí.|It's here.
¿Hablas español?|Do you speak Spanish?|Sí, pero no mucho.|Yes, but not much.
¿Por qué no vienes hoy?|Why aren't you coming today?|Hoy no puedo.|I can't today.
@ya
¿Con quién vas a la escuela?|Who do you go to school with?|Voy con mi amigo.|I go with my friend.
¿Para quién es el libro?|Who is the book for?|Es para mi padre.|It's for my father.
¿Quieres algo?|Do you want something?|No, gracias. No necesito nada.|No, thank you. I don't need anything.
¿De quién es el perro?|Whose dog is it?|No sé. ¡Es muy bueno!|I don't know. He's very good!
@comer
¿Dónde vives?|Where do you live?|Vivo aquí, en esta casa.|I live here, in this house.
¿Qué dices?|What are you saying?|Digo que la comida es muy buena.|I'm saying that the food is very good.
¿Vienes mañana?|Are you coming tomorrow?|Sí, vengo si puedo.|Yes, I'll come if I can.
¿Por qué siempre comes aquí?|Why do you always eat here?|Porque me gusta la comida.|Because I like the food.
@otro
¿Quieres otro café?|Do you want another coffee?|Ahora no, gracias. Luego sí.|Not now, thanks. Later, yes.
¿Quién es Ana?|Who is Ana?|Es mi amiga. Y este es su perro.|She's my friend. And this is her dog.
Hoy no hay café.|There's no coffee today.|Entonces quiero agua, por favor.|Then I want water, please.
¿Nunca comes aquí?|Do you never eat here?|No, siempre como en casa.|No, I always eat at home.
`;
window.CUSE={'el, la':['el coche','el bebé','el perro','el padre'],ella:['el perro','la madre','el amigo'],mucho:['el agua','el perro','el café'],ver:['el teléfono','el café'],ya:['la escuela','el libro','el amigo'],comer:['la casa','la comida']};
window.DIARY=[[['Hoy estoy en Villaluna.','Today I am in Villaluna.'],['Aquí hay una escuela, un perro muy bueno y mucho café.','Here there is a school, a very good dog and a lot of coffee.'],['Ya tengo amigos aquí. ¡Hablo español con ellos!','I already have friends here. I speak Spanish with them!'],['Me gusta mucho, pero mañana quiero ver más.','I like it a lot, but tomorrow I want to see more.']]];
window.STORIES=[{t:'Leo y su perro',lines:[['Este es Leo.','This is Leo.'],['Leo vive en una casa con su perro.','Leo lives in a house with his dog.'],['El perro es muy bueno, pero siempre quiere comer.','The dog is very good, but he always wants to eat.'],['Hoy Leo y el perro van a la escuela.','Today Leo and the dog are going to school.'],['Ahí hay un niño con comida en la mano.','There, there is a boy with food in his hand.'],['El perro ve la comida y… ¡ya no hay comida!','The dog sees the food and… there is no more food!'],['Entonces Leo dice: «¡No! ¡Vamos a casa!»','Then Leo says: “No! Let’s go home!”'],['Pero el niño dice: «Me gusta tu perro. ¿Puede venir mañana?»','But the boy says: “I like your dog. Can he come tomorrow?”']],
 q:[['¿Con quién vive Leo?','Who does Leo live with?','con su perro','con su madre','con un niño'],['¿Qué quiere siempre el perro?','What does the dog always want?','comer','hablar','un libro'],['¿Qué tiene el niño en la mano?','What does the boy have in his hand?','comida','dinero','un teléfono'],['¿Le gusta el perro al niño?','Does the boy like the dog?','Sí, le gusta.','No, no le gusta.','El niño no ve el perro.']]}];
window.WRITE=[{de:'¿Quién eres? ¿Qué tienes? ¿Qué te gusta?',en:'Introduce yourself: who are you, what do you have, what do you like?',min:6,model:'Hola, soy Leo. Tengo un perro y un gato. Me gusta mucho el café.'}];
window.OPENQ={};
window.PATTERNS=[[
 {t:'Soy … / Estoy …',en:'ser = who or what, estar = where or how',s:[['Soy Leo.','I am Leo.'],['Ella es mi madre.','She is my mother.'],['Estoy aquí.','I am here.'],['Estoy muy bien.','I am very well.'],['Mi padre está en la casa.','My father is in the house.']]},
 {t:'Tengo … / No tengo …',en:'tener: I have, I don’t have, I have to',s:[['Tengo un coche.','I have a car.'],['¿Tienes un perro?','Do you have a dog?'],['No tengo dinero.','I have no money.'],['Tenemos una casa.','We have a house.'],['Tengo que ir ahora.','I have to go now.']]},
 {t:'Me gusta … / Quiero …',en:'saying what you like and want',s:[['Me gusta el café.','I like coffee.'],['No me gusta la comida.','I don’t like the food.'],['Quiero agua, por favor.','I want water, please.'],['¿Qué quieres comer?','What do you want to eat?'],['¿Dónde está mi teléfono?','Where is my phone?']]}]];
