// Each stop: [place, lon, lat, when, form, meaning, story, doubt]
// "doubt" marks a link that is guessed or disputed. Dates are approximate.
const WORDS = [
{ w:"salary", hook:"Was anyone really paid in salt?", src:"salary", stops:[
 ["Rome",12.5,41.9,"ancient Rome","sal","salt","It starts with plain salt. From it comes salarius, “to do with salt”."],
 ["Rome",12.5,41.9,"1st century","salarium","a regular payment","Salarium came to mean pay. How salt turned into money, nobody knows. The popular tale says soldiers were paid in salt. No ancient source says so.","Why a “salt” word meant pay is unexplained."],
 ["Normandy",0.1,49.2,"after 1066","salarie","wages","French speakers carry it north, and across the Channel."],
 ["London",-0.1,51.5,"1300s","salary","fixed pay","English takes it in. The salt is long forgotten."]]},
{ w:"muscle", hook:"There is an animal hiding in your arm.", src:"muscle", stops:[
 ["Rome",12.5,41.9,"ancient Rome","mus","mouse","An ordinary mouse."],
 ["Rome",12.5,41.9,"ancient Rome","musculus","little mouse; muscle","A flexing muscle looked like a small mouse moving under the skin."],
 ["Paris",2.35,48.85,"Middle Ages","muscle","muscle","French trims it down."],
 ["London",-0.1,51.5,"late 1300s","muscle","muscle","English gets the word, mouse and all. Mussel, the shellfish, is its twin."]]},
{ w:"nightmare", hook:"No horses were involved.", src:"nightmare", stops:[
 ["Northern Germany",9.5,54,"early Germanic","mara","a night spirit","A goblin was said to sit on sleepers and press the breath out of them.","The older Germanic form is reconstructed, not written down."],
 ["England",-1.3,52,"Old English","mære","goblin, incubus","The same creature, in English. It is not the word for a female horse."],
 ["London",-0.1,51.5,"about 1300","nightmare","the smothering spirit","“Night” is added: the visitor itself, not the dream."],
 ["London",-0.1,51.5,"1800s","nightmare","a very bad dream","The goblin leaves. The feeling keeps its name."]]},
{ w:"window", hook:"A hole for the wind to look through.", src:"window", stops:[
 ["Norway",6,61,"Viking Age","vindauga","“wind eye”","An opening in the roof or wall with no glass: smoke out, wind in."],
 ["York",-1.1,53.96,"about 1200","windoge","window","Norse settlers’ word moves into English and pushes out the native eyethurl, “eye hole”."],
 ["London",-0.1,51.5,"today","window","window","Glass arrived. The wind stayed in the name."]]},
{ w:"clue", hook:"It began as a ball of string.", src:"clue", stops:[
 ["England",-1.3,52,"Old English","cliwen","a ball of thread","Just yarn, wound into a ball."],
 ["Crete",25.16,35.3,"the old myth","clew","the thread through the maze","In the Greek story, Theseus unwinds a ball of thread to find his way out of the labyrinth. English readers called it a clew. The story travelled; the word was English already."],
 ["London",-0.1,51.5,"1600s","clue","a thing that guides you","Spelled clue, it becomes anything that leads you through a puzzle."],
 ["London",-0.1,51.5,"today","clue","evidence; a hint","Detectives take it over, and the string is gone."]]},
{ w:"nice", hook:"This used to be an insult.", src:"nice", stops:[
 ["Rome",12.5,41.9,"ancient Rome","nescius","ignorant","Ne (not) + scire (to know)."],
 ["Paris",2.35,48.85,"1100s","nice","silly, simple","In Old French it means foolish."],
 ["London",-0.1,51.5,"about 1300","nice","foolish","It lands in English still rude."],
 ["London",-0.1,51.5,"1500s","nice","fussy, precise","It drifts towards “particular”. We still say “a nice distinction”."],
 ["London",-0.1,51.5,"1700s","nice","pleasant","And ends up a mild compliment."]]},
{ w:"coffee", hook:"One cup, five languages.", src:"coffee", stops:[
 ["Yemen",43.3,13.4,"1400s","qahwa","the drink","Arabic gives the drink its name. Qahwa is an older word once used for wine.","The older “wine” sense is solid; why it moved to coffee is guesswork."],
 ["Istanbul",29,41,"1500s","kahve","coffee","Ottoman coffee houses make it famous."],
 ["Venice",12.33,45.44,"about 1600","caffè","coffee","Traders bring the beans and the word to Italy."],
 ["Amsterdam",4.9,52.37,"about 1600","koffie","coffee","The Dutch reshape it."],
 ["London",-0.1,51.5,"about 1600","coffee","coffee","English takes the Dutch form."]]},
{ w:"check", hook:"Every time you say it, you name a king.", src:"check", stops:[
 ["Persepolis",52.9,29.93,"500s BC","xšāyaθiya","king","The Old Persian word for a ruler."],
 ["Ctesiphon",44.6,33.1,"about 600","shāh","king; the chess warning","Persians play chess and call out “shāh!” when the king is attacked."],
 ["Baghdad",44.4,33.3,"800s","shāh","check","Arabic players keep the Persian cry."],
 ["Rome",12.5,41.9,"about 1000","scaccus","a chess piece; check","Chess reaches Europe, and Latin writes it its own way."],
 ["Paris",2.35,48.85,"1100s","eschec","check, a setback","From the same family: échecs, French for chess."],
 ["London",-0.1,51.5,"1300s on","check","stop; verify","From “your king is in danger” to stopping, then testing, bank cheques and check marks."]]},
{ w:"ketchup", hook:"It had no tomatoes for a very long time.", src:"ketchup", stops:[
 ["Fujian",118.1,24.5,"before 1600s","kê-tsiap","a fish sauce","Hokkien speakers name a salty brine of preserved fish.","The Hokkien origin is probable, not proven."],
 ["Melaka",102.25,2.2,"1600s","kecap","a dark sauce","Traders carry sauces and words around the Malay world. Today kecap means soy sauce.","The exact path through Malay is unclear."],
 ["London",-0.1,51.5,"late 1600s","catchup","an imported sauce","British sailors bring it home. Cooks copy it with mushrooms, oysters, walnuts, anchovies."],
 ["London",-0.1,51.5,"1800s","ketchup","tomato sauce","Tomato versions take over, until “ketchup” on its own means the red one."]]},
{ w:"algorithm", hook:"A man’s home town, inside your phone.", src:"algorithm", stops:[
 ["Khwarazm",60.4,41.4,"about 780","Khwārizm","a region of Central Asia","The home country of a scholar’s family."],
 ["Baghdad",44.4,33.3,"about 825","al-Khwārizmī","“the man from Khwarazm”","The mathematician writes on arithmetic with the Indian numerals."],
 ["Toledo",-4,39.86,"1100s","algorismus","arithmetic with 0 to 9","His name, turned into Latin, comes to mean his method."],
 ["Paris",2.35,48.85,"1200s","algorisme","calculation","French passes it on."],
 ["London",-0.1,51.5,"1600s on","algorithm","a step-by-step method","The Greek word arithmos, “number”, bends the spelling."]]},
{ w:"assassin", hook:"An insult that became a job title.", src:"assassin", stops:[
 ["Alamut",50.6,36.4,"about 1100","ḥashīshī","“hashish user”, a slur","Enemies of the Nizari Ismailis used the word to mean riff-raff. The tale of drugged killers is legend.","Another theory derives it from asās, “foundation”."],
 ["Masyaf, Syria",36.34,35.06,"1100s","ḥashīshiyya","the sect, to its foes","Crusaders meet the Syrian branch and pick up the name."],
 ["Venice",12.33,45.44,"1200s–1300s","assassino","a hired killer","In Italy and France the sect fades out of the word and the killing stays."],
 ["London",-0.1,51.5,"1500s","assassin","a political killer","English borrows it from French or Italian.","Which of the two English took it from is not settled."]]},
{ w:"quarantine", hook:"Count to forty.", src:"quarantine", stops:[
 ["Rome",12.5,41.9,"ancient Rome","quadraginta","forty","Just the number."],
 ["Dubrovnik",18.1,42.65,"1377","trentino","thirty days","The first known rule to isolate arrivals from plague areas asked for thirty days, not forty."],
 ["Venice",12.33,45.44,"1400s","quarantena","forty days apart","Ships wait forty days before anyone lands."],
 ["London",-0.1,51.5,"1600s","quarantine","isolation","The count drops away. A quarantine can be any length."]]},
{ w:"tea", hook:"How you say it shows how it reached you.", src:"tea", stops:[
 ["Fujian",118.1,24.5,"before 1600","tê","tea","In the Min speech of the south-east coast the drink is tê. Elsewhere in China it is chá, which gave chai."],
 ["Java",106.8,-6.2,"1600s","thee","tea","Dutch East India Company ships pick the word up along the sea route."],
 ["Amsterdam",4.9,52.37,"1600s","thee","tea","The Dutch bring leaf and word to Europe."],
 ["London",-0.1,51.5,"1650s","tee, tea","tea","English takes it, at first saying it like “tay”."]]},
{ w:"robot", hook:"It was born on a stage.", src:"robot", stops:[
 ["Bohemia",15.5,49.8,"for centuries","robota","forced labour","In Czech, the work a serf owed a lord."],
 ["Prague",14.42,50.08,"1920","robot","an artificial worker","Karel Čapek’s play R.U.R. needs a name for its made workers. He credited his brother Josef with it."],
 ["London",-0.1,51.5,"1920s","robot","a machine that works","The play is staged in English, and the word stays."]]},
{ w:"shampoo", hook:"It was a massage before it was soap.", src:"shampoo", stops:[
 ["Northern India",80.9,26.8,"1700s","chāmpo","press! knead!","A form of the Hindi verb chāmpnā, to knead."],
 ["Calcutta",88.36,22.57,"1760s","shampoo","to massage","British residents borrow it for a head and body massage."],
 ["Brighton",-0.14,50.82,"1810s","shampooing","a steam bath and massage","Sake Dean Mahomed opens baths offering it, and it becomes fashionable."],
 ["London",-0.1,51.5,"1800s","shampoo","hair washing; the soap","The sense slides from the rubbing to the washing, then to the bottle."]]},
{ w:"tulip", hook:"A flower wearing a turban.", src:"tulip", stops:[
 ["Persia",51.7,32.65,"medieval","dulband","turban","A length of cloth wound round the head."],
 ["Istanbul",29,41,"1500s","tülbent","turban; muslin","Europeans hear the word used about the flower, whose shape is like a turban.","How the flower got the name, perhaps by an interpreter’s comparison, is a reconstruction."],
 ["Paris",2.35,48.85,"1500s","tulipan","tulip","French takes it for the flower alone."],
 ["London",-0.1,51.5,"1570s","tulip","tulip","English trims it. Turban comes from the same source."]]},
{ w:"whisky", hook:"You are ordering water.", src:"whisky", stops:[
 ["Rome",12.5,41.9,"Middle Ages","aqua vitae","water of life","A Latin name for distilled spirit."],
 ["Scottish Highlands",-4.8,57.1,"1400s on","uisge beatha","water of life","Gaelic translates it word for word."],
 ["London",-0.1,51.5,"1500s","usquebaugh","the Gaelic spirit","English has a go at spelling it."],
 ["London",-0.1,51.5,"1700s","whisky","whisky","Only the first half survives, the part that meant water."]]},
{ w:"sabotage", hook:"About those shoes in the machinery…", src:"sabotage", stops:[
 ["Paris",2.35,48.85,"1200s on","sabot","a wooden shoe","The clog of working people."],
 ["Paris",2.35,48.85,"1800s","saboter","to clatter; to botch","To walk noisily in clogs, and so to do work clumsily."],
 ["Paris",2.35,48.85,"about 1900","sabotage","deliberate bad work","Labour activists use it for slowing or spoiling work. The tale of clogs thrown into machines has no good evidence.","The shoe-throwing story is very likely a later invention."],
 ["London",-0.1,51.5,"1910","sabotage","wilful damage","English borrows it from the French strikes."]]},
{ w:"sugar", hook:"The word travelled with the crop.", src:"sugar", stops:[
 ["Northern India",80.9,26.8,"ancient India","śarkarā","grit; ground sugar","A word for gravel does for the gritty sweet stuff made from cane."],
 ["Persia",51.7,32.65,"about 600","shakar","sugar","Cane and its name move west."],
 ["Baghdad",44.4,33.3,"800s","sukkar","sugar","Arabic takes it, and Arab growers carry the crop around the Mediterranean."],
 ["Sicily",13.36,38.12,"Middle Ages","zucchero","sugar","Italian gets it from Arabic."],
 ["Paris",2.35,48.85,"1100s","sucre","sugar","French has its own shape for it."],
 ["London",-0.1,51.5,"about 1300","sugre","sugar","English takes the French word. The “sh” sound came later, the spelling stayed."]]},
{ w:"candy", hook:"A lump of sugar with a long passport.", src:"candy", stops:[
 ["Northern India",80.9,26.8,"ancient India","khaṇḍa","a piece; lump sugar","From a verb meaning to break into pieces.","A Dravidian origin has also been proposed."],
 ["Persia",51.7,32.65,"about 600","kand","lump sugar","Persian borrows it."],
 ["Baghdad",44.4,33.3,"800s","qandī","of rock sugar","Arabic speaks of sukkar qandī, candied sugar."],
 ["Paris",2.35,48.85,"1200s","sucre candi","candied sugar","French keeps both halves."],
 ["London",-0.1,51.5,"1300s","sugre candy","crystallised sugar","English later drops the sugar and keeps the candy."]]},
{ w:"orange", hook:"It lost an n on the way.", src:"orange", stops:[
 ["Southern India",78.1,9.9,"ancient India","nāraṅga","orange tree","Sanskrit has the word, probably from a Dravidian language of the south.","The exact Dravidian source is not known."],
 ["Persia",51.7,32.65,"medieval","nārang","bitter orange","The fruit and its name head west."],
 ["Baghdad",44.4,33.3,"medieval","nāranj","bitter orange","Arabic passes it to the Mediterranean."],
 ["Sicily",13.36,38.12,"Middle Ages","arancia","orange","Italian loses the first n: “una narancia” sounds just like “un’arancia”."],
 ["Paris",2.35,48.85,"1200s","pome orenge","orange fruit","French reshapes it, perhaps nudged by the town of Orange and by or, gold.","What pulled the vowel to “o” is debated."],
 ["London",-0.1,51.5,"late 1300s","orange","the fruit","The colour is named after the fruit, in the 1500s."]]},
{ w:"magazine", hook:"You are reading a warehouse.", src:"magazine", stops:[
 ["Baghdad",44.4,33.3,"medieval","makhāzin","storehouses","The plural of makhzan, a place where things are laid up."],
 ["Venice",12.33,45.44,"Middle Ages","magazzino","warehouse","Mediterranean trade brings the word to Italy."],
 ["Paris",2.35,48.85,"1400s","magasin","warehouse","French still uses it for a shop."],
 ["London",-0.1,51.5,"1580s","magazine","a store, often of arms","English uses it for stores, especially military ones."],
 ["London",-0.1,51.5,"1731","magazine","a periodical","The Gentleman’s Magazine calls itself a storehouse of reading. The name sticks."]]},
{ w:"zero", hook:"Zero and cipher are the same nothing.", src:"zero", stops:[
 ["Northern India",80.9,26.8,"by the 600s","śūnya","empty; zero","Indian mathematicians treat emptiness as a number."],
 ["Baghdad",44.4,33.3,"800s","ṣifr","empty; zero","Arabic translates the idea with its own word for empty."],
 ["Pisa",10.4,43.72,"1202","zephirum","zero","Fibonacci, who learned the numerals in North Africa, writes it in Latin."],
 ["Venice",12.33,45.44,"1400s","zero","zero","Italian wears zefiro down to zero."],
 ["London",-0.1,51.5,"1598","zero","zero","English borrows it. It already had cipher from the same Arabic word."]]},
{ w:"paradise", hook:"First, it was a wall.", src:"paradise", stops:[
 ["Persepolis",52.9,29.93,"500s BC","paridaida","a walled enclosure","Old Iranian: “around” plus “to build a wall”. It named the great walled parks of Persia.","The Old Iranian form is reconstructed from related languages."],
 ["Athens",23.73,37.98,"about 370 BC","parádeisos","a park","The soldier and writer Xenophon uses it for Persian parks."],
 ["Alexandria",29.9,31.2,"200s BC","parádeisos","the garden of Eden","Greek translators of the Hebrew Bible choose it for Eden’s garden."],
 ["Rome",12.5,41.9,"about 400","paradisus","Eden; heaven","The Latin Bible keeps it."],
 ["London",-0.1,51.5,"Old English on","paradise","heaven; bliss","English has it early, and French paradis reinforces it."]]},
{ w:"pyjamas", hook:"Daywear that went to bed.", src:"pajamas", stops:[
 ["Persia",51.7,32.65,"medieval","pāy-jāma","leg garment","Pā is leg, jāma is clothing."],
 ["Northern India",80.9,26.8,"1700s","pājāma","loose trousers","Hindi and Urdu use it for light drawstring trousers."],
 ["Calcutta",88.36,22.57,"about 1800","pyjamas","loose trousers","The British in India take to wearing them."],
 ["London",-0.1,51.5,"about 1870","pyjamas","sleeping suit","In Britain they become what you wear to bed."]]},
{ w:"tycoon", hook:"A title made up to impress foreigners.", src:"tycoon", stops:[
 ["China",113,34.7,"ancient China","dà jūn","great ruler","The two characters mean great and lord."],
 ["Edo",139.7,35.68,"1850s","taikun","great lord","Japan’s government used it for the shogun in dealings with foreign powers."],
 ["London",-0.1,51.5,"1860s","tycoon","an important person","Western visitors bring it home. In Washington, Lincoln’s secretaries called him the Tycoon."],
 ["London",-0.1,51.5,"1900s","tycoon","a business magnate","It settles on the very rich and powerful."]]},
{ w:"admiral", hook:"A sea lord with no sea in the name.", src:"admiral", stops:[
 ["Baghdad",44.4,33.3,"900s","amīr al-umarāʼ","commander of commanders","A title for the chief of the army. Amīr means commander."],
 ["Sicily",13.36,38.12,"1100s","amiratus","a high officer","The Norman kings of Sicily keep the Arabic title, and in time it goes with command of the fleet.","The often told “commander of the sea” source is doubted."],
 ["Paris",2.35,48.85,"1200s","amiral","commander","Latin and French add the ending, and some forms gain a d, as if from admirari, to admire."],
 ["London",-0.1,51.5,"about 1300","admiral","commander of a fleet","Gervase Alard is the first in England recorded with the rank at sea."]]},
{ w:"tariff", hook:"It only meant telling people.", src:"tariff", stops:[
 ["Baghdad",44.4,33.3,"medieval","taʿrīf","a notification","From a verb for making something known."],
 ["Venice",12.33,45.44,"1300s","tariffa","a table of figures","Italian traders use it for lists of prices and calculations.","Which Italian port borrowed it first is not known."],
 ["London",-0.1,51.5,"1590s","tariff","a table; a list of duties","English takes it for a reckoning table, then the official list of customs charges."],
 ["London",-0.1,51.5,"1700s","tariff","a duty on goods","The list gives its name to the charge."]]}
];
// Alphabetical, so the list stays findable as it grows.
WORDS.sort((a,b)=>a.w.localeCompare(b.w));
