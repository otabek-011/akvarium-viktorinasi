import {extraVocabulary, extraGrammar} from './extraQuestions'
const vocabulary = [
 ['🍎','Apple','Olma'], ['🍐','Pear','Nok'], ['🍌','Banana','Banan'], ['🍇','Grapes','Uzum'],
 ['🍉','Watermelon','Tarvuz'], ['🍓','Strawberry','Qulupnay'], ['🍒','Cherries','Gilos'], ['🍍','Pineapple','Ananas'],
 ['🍋','Lemon','Limon'], ['🍑','Peach','Shaftoli'], ['🥕','Carrot','Sabzi'], ['🥔','Potato','Kartoshka'],
 ['🍅','Tomato','Pomidor'], ['🥒','Cucumber','Bodring'], ['🌽','Corn','Makkajo‘xori'], ['🥦','Broccoli','Brokkoli'],
 ['🍞','Bread','Non'], ['🧀','Cheese','Pishloq'], ['🥚','Egg','Tuxum'], ['🥛','Milk','Sut'],
 ['🐈','Cat','Mushuk'], ['🐕','Dog','It'], ['🐇','Rabbit','Quyon'], ['🐁','Mouse','Sichqon'],
 ['🐎','Horse','Ot'], ['🐄','Cow','Sigir'], ['🐑','Sheep','Qo‘y'], ['🐐','Goat','Echki'],
 ['🦆','Duck','O‘rdak'], ['🐔','Chicken','Tovuq'], ['🦉','Owl','Boyo‘g‘li'], ['🐸','Frog','Qurbaqa'],
 ['🐢','Turtle','Toshbaqa'], ['🐍','Snake','Ilon'], ['🐘','Elephant','Fil'], ['🦒','Giraffe','Jirafa'],
 ['🐅','Tiger','Yo‘lbars'], ['🦁','Lion','Arslon'], ['🐒','Monkey','Maymun'], ['🐝','Bee','Asalari'],
 ['🚗','Car','Mashina'], ['🚌','Bus','Avtobus'], ['🚆','Train','Poyezd'], ['🚲','Bicycle','Velosiped'],
 ['✈️','Airplane','Samolyot'], ['🚁','Helicopter','Vertolyot'], ['🚑','Ambulance','Tez yordam mashinasi'], ['🚕','Taxi','Taksi'],
 ['📕','Book','Kitob'], ['✏️','Pencil','Qalam'], ['✂️','Scissors','Qaychi'], ['📏','Ruler','Chizg‘ich'],
 ['🎒','Backpack','Ryukzak'], ['🔑','Key','Kalit'], ['🕯️','Candle','Sham'], ['⏰','Alarm clock','Budilnik'],
 ['🧢','Cap','Kepka'], ['🧤','Gloves','Qo‘lqop'], ['🧣','Scarf','Sharf'], ['🧦','Socks','Paypoq'],
 ['👟','Sneaker','Krossovka'], ['👗','Dress','Ko‘ylak'], ['👖','Jeans','Jinsi shim'], ['🕶️','Sunglasses','Quyosh ko‘zoynagi'],
 ['☀️','Sun','Quyosh'], ['🌙','Moon','Oy'], ['⭐','Star','Yulduz'], ['☁️','Cloud','Bulut'],
 ['🌈','Rainbow','Kamalak'], ['❄️','Snowflake','Qor parchasi'], ['🌵','Cactus','Kaktus'], ['🌻','Sunflower','Kungaboqar'],
]

vocabulary.push(...extraVocabulary)
const grammarGroups = [
 {options:['am','is','are','be'], examples:[
 ['I ___ happy.',0], ['She ___ my sister.',1], ['They ___ in the classroom.',2],
 ['He ___ twelve years old.',1], ['We ___ ready for lunch.',2], ['I ___ from Uzbekistan.',0],
 ['You ___ early today.',2], ['The book ___ on the desk.',1], ['My parents ___ at home.',2],
 ['It ___ cold outside.',1], ['I ___ good at maths.',0], ['The pencils ___ in my bag.',2],
 ]},
 {options:['has','have','having','haves'], examples:[
 ['She ___ a red bag.',0], ['I ___ two brothers.',1], ['They ___ a new teacher.',1],
 ['My cat ___ green eyes.',0], ['We ___ English on Monday.',1], ['He ___ a blue bicycle.',0],
 ['You ___ a nice notebook.',1], ['My sister ___ a piano.',0], ['The dog ___ a long tail.',0],
 ['My friends ___ a football.',1], ['Our school ___ a library.',0], ['I ___ a question.',1],
 ]},
 {options:['do','does','doing','done'], examples:[
 ['___ you like apples?',0], ['___ she play tennis?',1], ['___ they walk to school?',0],
 ['___ your brother read comics?',1], ['___ we need a pencil?',0], ['___ the bus stop here?',1],
 ['___ you speak English?',0], ['___ he live nearby?',1], ['___ your parents work here?',0],
 ['___ your sister sing?',1], ['___ they study on Saturdays?',0], ['___ this pen work?',1],
 ]},
 {options:['was','were','is','am'], examples:[
 ['I ___ at the library yesterday.',0], ['They ___ in class yesterday.',1], ['We ___ tired last night.',1],
 ['The shop ___ closed yesterday.',0], ['You ___ late yesterday.',1], ['She ___ ill last week.',0],
 ['It ___ sunny last Sunday.',0], ['The chairs ___ outside yesterday.',1], ['He ___ at the park yesterday.',0],
 ['My friends ___ happy after the match yesterday.',1], ['I ___ hungry before lunch yesterday.',0], ['The streets ___ empty last night.',1],
 ]},
 {options:['a','an','some','many'], examples:[
 ['That is ___ apple.',1], ['That is ___ pencil.',0], ['This is ___ orange.',1],
 ['This is ___ banana.',0], ['It is ___ elephant.',1], ['That is ___ yellow bus.',0],
 ['This is ___ old photo.',1], ['That is ___ small box.',0], ['It is ___ interesting story.',1],
 ['That is ___ useful map.',0], ['This is ___ umbrella.',1], ['That is ___ blue notebook.',0],
 ]},
 {options:['in','on','at','to'], examples:[
 ['Our lesson starts ___ nine o’clock.',2], ['We go swimming ___ Fridays.',1], ['My birthday is ___ March.',0],
 ['She walks ___ school every day.',3], ['I wake up ___ seven o’clock.',2], ['Apples grow ___ trees.',1],
 ['It often snows ___ winter.',0], ['We are going ___ the library.',3], ['The train leaves ___ noon.',2],
 ['We have a test ___ Monday.',1], ['There are twelve months ___ a year.',0], ['Please listen ___ the teacher.',3],
 ]},
] as const

export type Question = {prompt:string; correct:string; choices:string[]}

function vocabularyQuestions(column:0|1|2): Question[]{
 return vocabulary.map((entry,index)=>{
   const choices=[0,1,2,3].map(offset=>vocabulary[(index-index%4)+offset][column])
   return {prompt:entry[column===0?1:column-1],correct:entry[column],choices}
 })
}

function missingLetterQuestions():Question[]{
 return vocabulary.map(([picture,word])=>{
   const correct=word[0].toUpperCase()
   const alternatives=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].filter(letter=>letter!==correct)
   return {
     prompt:picture+'  _'+word.slice(1).toLowerCase(),
     correct,
     choices:[correct,...shuffle(alternatives).slice(0,3)],
   }
 })
}

export const banks: Question[][] = [
 vocabularyQuestions(1),
 vocabularyQuestions(2),
 [...extraGrammar, ...grammarGroups.flatMap(({options,examples})=>examples.map(([prompt,answer])=>({
   prompt,correct:options[answer],choices:[...options],
 })))],
 vocabularyQuestions(0),
 missingLetterQuestions(),
]

function shuffle<T>(items:readonly T[]):T[]{
 const result=[...items]
 for(let index=result.length-1;index>0;index--){
   const other=Math.floor(Math.random()*(index+1))
   ;[result[index],result[other]]=[result[other],result[index]]
 }
 return result
}

export const ROUND_SIZE = 10

const queues = new Map<number,number[]>()

export function nextRound(lesson:number):Question[]{
 const bank=banks[lesson]
 const key='english-club-v4-queue-'+lesson
 let queue=queues.get(lesson)
 if(!queue){
   try{
     const saved:unknown=JSON.parse(localStorage.getItem(key) ?? 'null')
     if(Array.isArray(saved)&&new Set(saved).size===saved.length&&saved.every(i=>Number.isInteger(i)&&i>=0&&i<bank.length))queue=saved
   }catch{}
 }
 if(!queue?.length)queue=shuffle(bank.map((_,index)=>index))
 const round=queue.slice(0,ROUND_SIZE)
 const remaining=queue.slice(ROUND_SIZE)
 queues.set(lesson,remaining)
 try{localStorage.setItem(key,JSON.stringify(remaining))}catch{}
 return round.map(index=>({...bank[index],choices:shuffle(bank[index].choices)}))
}

