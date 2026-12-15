// One question per line:  difficulty | question | RIGHT answer | wrong | wrong
// Difficulty is 1 (easy), 2 (medium) or 3 (hard). Answers get shuffled in the game.
// Lines starting with # are ignored. Broken lines are skipped and listed in the Test panel.
window.QUESTIONS = `
# --- easy ---
1 | Which planet is known as the Red Planet? | Mars | Venus | Jupiter
1 | How many legs does a spider have? | 8 | 6 | 10
1 | What do bees make? | Honey | Milk | Silk
1 | How many days are in a leap year? | 366 | 365 | 364
1 | What is frozen water called? | Ice | Steam | Fog
1 | Which animal is the tallest? | Giraffe | Elephant | Camel
1 | How many sides does a triangle have? | 3 | 4 | 5
1 | What colour do blue and yellow make? | Green | Purple | Orange
1 | Which is the largest ocean? | Pacific | Atlantic | Indian
1 | What is a baby cat called? | Kitten | Puppy | Cub
1 | How many minutes are in an hour? | 60 | 100 | 30
1 | Which fruit do raisins come from? | Grapes | Plums | Cherries
1 | What do caterpillars turn into? | Butterflies | Beetles | Spiders
1 | What is 9 x 3? | 27 | 24 | 29
1 | What do cows drink? | Water | Milk | Juice
1 | Which season is the coldest? | Winter | Spring | Autumn
1 | How many wheels does a bicycle have? | 2 | 3 | 4
1 | What shape is a ball? | Sphere | Cube | Cone
1 | What is 7 + 8? | 15 | 14 | 16
1 | Which animal says "moo"? | Cow | Sheep | Duck
1 | How many months are in a year? | 12 | 10 | 11
1 | What colour is a ripe banana? | Yellow | Blue | Purple
1 | Which bird cannot fly? | Penguin | Eagle | Swallow
1 | What do you use to cut paper? | Scissors | Spoon | Brush
1 | How many arms does an octopus have? | 8 | 6 | 10
1 | Which is the biggest? | Whale | Horse | Wolf
1 | What is 10 x 10? | 100 | 110 | 20
1 | Where do fish breathe from? | Gills | Fins | Scales
1 | What melts in the sun? | Ice cream | Stone | Glass
1 | Which is a vegetable? | Carrot | Apple | Pear
1 | How many letters are in the English alphabet? | 26 | 24 | 28
1 | What does a clock measure? | Time | Weight | Heat
1 | Which planet do we live on? | Earth | Mars | Venus
1 | What is half of 50? | 25 | 20 | 30
1 | What colour is grass? | Green | Red | Blue
1 | What is 5 + 6? | 11 | 10 | 12
1 | Which animal barks? | Dog | Cat | Goat
1 | How many fingers are on one hand? | 5 | 4 | 6
1 | What do you wear on your feet? | Shoes | Gloves | Hats
1 | Which day comes after Monday? | Tuesday | Sunday | Thursday
1 | What is 20 - 8? | 12 | 11 | 14
1 | Which animal has a trunk? | Elephant | Zebra | Lion
1 | What is a baby dog called? | Puppy | Kitten | Calf
1 | How many days are in a week? | 7 | 5 | 8
1 | What do you call a home for birds? | Nest | Web | Den
1 | Which animal gives us wool? | Sheep | Pig | Horse
1 | What is 6 x 2? | 12 | 8 | 14
1 | Which month comes first? | January | March | December
1 | What colour do red and white make? | Pink | Orange | Brown
1 | How many sides does a square have? | 4 | 3 | 5
1 | What is the opposite of hot? | Cold | Wet | Loud
1 | Which animal hops and has a pouch? | Kangaroo | Rabbit | Frog
1 | What falls from clouds? | Rain | Sand | Leaves
1 | What is 100 - 1? | 99 | 98 | 101
1 | Which meal comes first in the day? | Breakfast | Lunch | Dinner
1 | What do you use to unlock a door? | Key | Fork | Pen
1 | Which is the smallest? | Mouse | Dog | Cow
1 | What is bread mostly made from? | Flour | Cheese | Sugar
1 | How many eyes do most people have? | 2 | 3 | 1
1 | Which animal is black and white striped? | Zebra | Tiger | Deer
1 | What is 4 x 5? | 20 | 25 | 16
1 | What is the opposite of up? | Down | Left | Over
1 | Which of these can you drink? | Juice | Paper | Wood
1 | What colour is an emerald? | Green | Red | Blue
1 | How many wheels does a car usually have? | 4 | 3 | 6
1 | What is a young sheep called? | Lamb | Foal | Chick
1 | Which fruit is yellow and sour? | Lemon | Plum | Cherry
1 | What is 50 + 50? | 100 | 90 | 110
1 | Which sense uses your nose? | Smell | Taste | Hearing
1 | Which animal is the king of the jungle? | Lion | Bear | Wolf
1 | What season comes after spring? | Summer | Winter | Autumn
1 | What do pandas mostly eat? | Bamboo | Fish | Honey
1 | How many zeros are in one thousand? | 3 | 2 | 4
1 | What tells you the date? | Calendar | Ruler | Compass
1 | What is 3 x 3? | 9 | 6 | 12
1 | Which vehicle flies? | Plane | Train | Bus
1 | Which is a musical instrument? | Guitar | Hammer | Ladder
1 | What do we call a frozen river of ice? | Glacier | Volcano | Canyon
1 | What is 18 / 2? | 9 | 8 | 6
1 | Which animal lives in a shell? | Snail | Hamster | Owl
1 | What colour is a ripe tomato? | Red | Blue | Grey
1 | How many hours are in a day? | 24 | 12 | 20
1 | Which bird is known for hooting? | Owl | Parrot | Chicken
1 | What comes out of a volcano? | Lava | Snow | Milk
1 | Which is the hottest? | The Sun | An oven | A candle
1 | What is a baby horse called? | Foal | Lamb | Cub
1 | Which sport uses a bat and a ball? | Baseball | Swimming | Judo
1 | What is 8 + 9? | 17 | 16 | 18
1 | What do you call a person who flies planes? | Pilot | Sailor | Baker
1 | What is double 15? | 30 | 25 | 35
1 | How many seconds are in a minute? | 60 | 100 | 30
1 | Which month is usually the shortest? | February | April | June
1 | What do you use to see far away stars? | Telescope | Microscope | Mirror
1 | Which animal is the slowest? | Sloth | Horse | Dog
1 | Which is a reptile? | Lizard | Frog | Bat
1 | What is 7 x 2? | 14 | 12 | 16
1 | What is the opposite of empty? | Full | Small | Open
1 | Which food do mice famously love? | Cheese | Chilli | Lettuce
1 | How many legs does an ant have? | 6 | 8 | 4
1 | Which shape has no corners? | Circle | Square | Triangle
# --- medium ---
2 | What is the largest planet in our solar system? | Jupiter | Saturn | Neptune
2 | What is the capital of Australia? | Canberra | Sydney | Melbourne
2 | Who painted the Mona Lisa? | Da Vinci | Picasso | Van Gogh
2 | Which metal is liquid at room temperature? | Mercury | Lead | Tin
2 | How many players does a football team field? | 11 | 10 | 9
2 | What is the fastest land animal? | Cheetah | Lion | Horse
2 | Which gas do plants take in? | Carbon dioxide | Oxygen | Helium
2 | How many strings does a violin have? | 4 | 5 | 6
2 | What is the chemical symbol for gold? | Au | Ag | Go
2 | Which country gifted the Statue of Liberty? | France | Spain | Italy
2 | What is the hardest natural material? | Diamond | Iron | Quartz
2 | How many squares are on a chessboard? | 64 | 81 | 49
2 | Which country invented sushi? | Japan | Brazil | Norway
2 | What is the smallest prime number? | 2 | 1 | 3
2 | How many bones does an adult human have? | 206 | 106 | 306
2 | Who wrote Romeo and Juliet? | Shakespeare | Dickens | Tolkien
2 | Which desert covers much of North Africa? | Sahara | Gobi | Atacama
2 | What is the capital of Japan? | Tokyo | Kyoto | Osaka
2 | How many continents are there? | 7 | 5 | 9
2 | Which organ pumps blood? | Heart | Liver | Lung
2 | What is the capital of Egypt? | Cairo | Tunis | Rabat
2 | Which planet has the brightest rings? | Saturn | Mars | Venus
2 | How many sides does a hexagon have? | 6 | 7 | 8
2 | What is the boiling point of water in Celsius? | 100 | 90 | 120
2 | Which instrument has 88 keys? | Piano | Organ | Accordion
2 | Which animal is a marsupial? | Kangaroo | Otter | Badger
2 | What is 12 x 12? | 144 | 124 | 148
2 | Which ocean lies east of Africa? | Indian | Atlantic | Arctic
2 | Who painted The Starry Night? | Van Gogh | Monet | Dali
2 | What is the capital of Brazil? | Brasilia | Rio | Sao Paulo
2 | Which vitamin does sunlight help make? | D | C | B12
2 | What do you call a group of lions? | Pride | Pack | Herd
2 | Which is the longest bone in the body? | Femur | Tibia | Humerus
2 | What gas makes balloons float? | Helium | Oxygen | Neon
2 | How many degrees are in a right angle? | 90 | 45 | 180
2 | Which country has the maple leaf flag? | Canada | Denmark | Austria
2 | What is the main ingredient of hummus? | Chickpeas | Lentils | Rice
2 | What is the largest mammal? | Blue whale | Elephant | Orca
2 | Which sport uses a shuttlecock? | Badminton | Tennis | Squash
2 | What is the Roman numeral for 50? | L | C | D
2 | What is the capital of France? | Paris | Lyon | Nice
2 | What is the capital of Germany? | Berlin | Munich | Hamburg
2 | What is the capital of Spain? | Madrid | Seville | Barcelona
2 | What is the capital of Greece? | Athens | Sparta | Corfu
2 | What is the capital of Portugal? | Lisbon | Porto | Faro
2 | What is the capital of Norway? | Oslo | Bergen | Stockholm
2 | Which country has the most people of these? | India | Brazil | Russia
2 | Which country is shaped like a boot? | Italy | Greece | Cuba
2 | Which is the largest country by area? | Russia | Canada | China
2 | On which continent is Egypt? | Africa | Asia | Europe
2 | Which river flows through London? | Thames | Seine | Danube
2 | Which river flows through Paris? | Seine | Rhine | Thames
2 | What is the highest mountain above sea level? | Everest | K2 | Kilimanjaro
2 | What is 15 x 4? | 60 | 45 | 75
2 | What is 81 / 9? | 9 | 8 | 7
2 | What is 25% of 200? | 50 | 25 | 75
2 | What is 13 + 28? | 41 | 39 | 43
2 | What is 7 x 8? | 56 | 54 | 63
2 | What is 3 squared plus 1? | 10 | 7 | 12
2 | How many sides does an octagon have? | 8 | 6 | 10
2 | How many sides does a pentagon have? | 5 | 6 | 7
2 | What is the chemical symbol for oxygen? | O | Ox | Om
2 | What is H2O? | Water | Salt | Hydrogen
2 | Which gas do humans need to breathe? | Oxygen | Helium | Methane
2 | What force pulls things to the ground? | Gravity | Friction | Magnetism
2 | Which part of a plant takes in water? | Roots | Petals | Seeds
2 | What do you call an animal that eats only plants? | Herbivore | Carnivore | Omnivore
2 | How many chambers does a human heart have? | 4 | 2 | 3
2 | Which is the largest organ of the body? | Skin | Liver | Brain
2 | What is the closest star to Earth? | The Sun | Sirius | Polaris
2 | Which planet is farthest from the Sun? | Neptune | Uranus | Saturn
2 | Who was the first person on the Moon? | Neil Armstrong | Yuri Gagarin | Buzz Aldrin
2 | Who wrote the Harry Potter books? | J.K. Rowling | Roald Dahl | C.S. Lewis
2 | Who painted the Sistine Chapel ceiling? | Michelangelo | Raphael | Da Vinci
2 | Which fictional detective lived on Baker Street? | Sherlock Holmes | Poirot | Batman
2 | Which ship hit an iceberg in 1912? | Titanic | Mayflower | Bismarck
2 | Which empire built the Colosseum? | Roman | Greek | Ottoman
2 | Who was the Greek king of the gods? | Zeus | Hades | Apollo
2 | Which people built Machu Picchu? | Inca | Aztec | Maya
2 | Where are the pyramids of Giza? | Egypt | Mexico | Peru
2 | Which country is home to the Taj Mahal? | India | Iran | Nepal
2 | Which country is famous for tulips and windmills? | Netherlands | Poland | Ireland
2 | Which country do kangaroos come from? | Australia | Kenya | Chile
2 | Which country invented pizza? | Italy | France | Turkey
2 | Which language is spoken most in Brazil? | Portuguese | Spanish | French
2 | What is the currency of Japan? | Yen | Won | Yuan
2 | What is the currency of the United Kingdom? | Pound | Euro | Dollar
2 | How many rings are on the Olympic flag? | 5 | 4 | 6
2 | How many points is a basketball free throw worth? | 1 | 2 | 3
2 | In which sport can you score a home run? | Baseball | Hockey | Rugby
2 | Which sport is played at Wimbledon? | Tennis | Golf | Cricket
2 | How many players are on a basketball court per team? | 5 | 6 | 7
2 | Which chess piece moves only diagonally? | Bishop | Rook | Knight
2 | What is sushi usually wrapped in? | Seaweed | Cabbage | Paper
2 | Which nut is used to make marzipan? | Almond | Peanut | Walnut
2 | What is guacamole made from? | Avocado | Peas | Cucumber
2 | Which spice is the most expensive? | Saffron | Pepper | Paprika
2 | Which is the only mammal that can truly fly? | Bat | Flying squirrel | Colugo
2 | What is a group of wolves called? | Pack | Pride | School
2 | Which animal sleeps hanging upside down? | Bat | Koala | Badger
2 | What is a male deer called? | Stag | Boar | Ram
2 | Which bird is the largest? | Ostrich | Eagle | Swan
2 | How many wings does a bee have? | 4 | 2 | 6
2 | What is the Roman numeral for 10? | X | V | L
2 | How many years are in a century? | 100 | 10 | 1000
2 | How many years are in a decade? | 10 | 12 | 20
2 | Which colour is at the top of a rainbow? | Red | Violet | Green
2 | What does a thermometer measure? | Temperature | Pressure | Speed
2 | What does www stand for? | World Wide Web | World Web Work | Wide Web World
2 | Which company makes the iPhone? | Apple | Samsung | Nokia
2 | How many cards are in a standard deck? | 52 | 48 | 54
2 | What is the freezing point of water in Celsius? | 0 | 10 | -10
2 | Which ocean is between Europe and America? | Atlantic | Pacific | Indian
2 | Which metal is attracted to magnets? | Iron | Copper | Gold
2 | What is the main language of Austria? | German | Austrian | Dutch
# --- hard ---
3 | What is the capital of Canada? | Ottawa | Toronto | Vancouver
3 | How many hearts does an octopus have? | 3 | 1 | 2
3 | In what year did the Titanic sink? | 1912 | 1905 | 1921
3 | Which element has the symbol K? | Potassium | Krypton | Calcium
3 | What is the smallest country in the world? | Vatican City | Monaco | Malta
3 | What is the square root of 196? | 14 | 13 | 16
3 | Which planet has the shortest day? | Jupiter | Mercury | Earth
3 | What is the currency of Switzerland? | Franc | Euro | Krone
3 | In which year did humans first walk on the Moon? | 1969 | 1965 | 1972
3 | What is the largest internal human organ? | Liver | Lung | Stomach
3 | What is the capital of New Zealand? | Wellington | Auckland | Hamilton
3 | How many teeth does an adult human usually have? | 32 | 28 | 36
3 | In which year did the Berlin Wall fall? | 1989 | 1985 | 1991
3 | What is the chemical symbol for iron? | Fe | Ir | In
3 | What is the capital of Turkey? | Ankara | Istanbul | Izmir
3 | Which planet is closest to the Sun? | Mercury | Venus | Mars
3 | What is 17 x 6? | 102 | 96 | 112
3 | Who developed the theory of relativity? | Einstein | Newton | Bohr
3 | What is the most abundant gas in our air? | Nitrogen | Oxygen | Argon
3 | How many moons does Mars have? | 2 | 1 | 4
3 | Which sea is the saltiest of these? | Dead Sea | Baltic Sea | North Sea
3 | Who wrote The Odyssey? | Homer | Plato | Virgil
3 | What is the capital of Morocco? | Rabat | Casablanca | Marrakesh
3 | Which blood cells fight infection? | White | Red | Platelets
3 | In which year did World War I begin? | 1914 | 1912 | 1918
3 | What is the largest desert of these? | Antarctica | Sahara | Gobi
3 | What is the capital of Switzerland? | Bern | Zurich | Geneva
3 | What is the capital of South Korea? | Seoul | Busan | Incheon
3 | What is the capital of Argentina? | Buenos Aires | Cordoba | Rosario
3 | What is the capital of Kenya? | Nairobi | Mombasa | Kampala
3 | What is the capital of Vietnam? | Hanoi | Da Nang | Hue
3 | What is the capital of Poland? | Warsaw | Krakow | Gdansk
3 | What is the capital of Iceland? | Reykjavik | Oslo | Helsinki
3 | What is 19 x 5? | 95 | 85 | 105
3 | What is 2 to the power of 8? | 256 | 128 | 512
3 | What is 15 squared? | 225 | 215 | 250
3 | What is 144 / 6? | 24 | 22 | 26
3 | What is the next prime after 13? | 17 | 15 | 19
3 | What do the angles of a triangle add up to? | 180 | 90 | 360
3 | Which element has the symbol Na? | Sodium | Nitrogen | Nickel
3 | What is the chemical symbol for silver? | Ag | Si | Sv
3 | Which element has the atomic number 1? | Hydrogen | Helium | Oxygen
3 | What is table salt made of? | Sodium and chlorine | Iron and oxygen | Carbon and sulphur
3 | What is the powerhouse of the cell? | Mitochondrion | Nucleus | Ribosome
3 | How many pairs of chromosomes do humans have? | 23 | 21 | 46
3 | Which blood type is the universal donor? | O negative | AB positive | A positive
3 | Where is the smallest bone in the human body? | Ear | Toe | Nose
3 | Who proposed evolution by natural selection? | Darwin | Mendel | Pasteur
3 | Who discovered penicillin? | Fleming | Curie | Salk
3 | Who wrote 1984? | George Orwell | Aldous Huxley | H.G. Wells
3 | Who wrote Don Quixote? | Cervantes | Borges | Dante
3 | Who wrote War and Peace? | Tolstoy | Chekhov | Dostoevsky
3 | Who composed The Four Seasons? | Vivaldi | Mozart | Bach
3 | Who composed Fur Elise? | Beethoven | Chopin | Liszt
3 | Who painted Guernica? | Picasso | Dali | Goya
3 | Who painted The Scream? | Munch | Klimt | Monet
3 | In which year did World War II end? | 1945 | 1943 | 1950
3 | In which year did Columbus first reach America? | 1492 | 1520 | 1453
3 | In which year did the French Revolution begin? | 1789 | 1815 | 1689
3 | Who was the first emperor of Rome? | Augustus | Nero | Julius Caesar
3 | Which city was buried by Vesuvius in AD 79? | Pompeii | Carthage | Troy
3 | Constantinople is now called what? | Istanbul | Athens | Ankara
3 | Which is the deepest ocean trench? | Mariana | Tonga | Java
3 | Which is the largest lake by area? | Caspian Sea | Lake Superior | Lake Victoria
3 | Which strait separates Spain and Morocco? | Gibraltar | Bosphorus | Hormuz
3 | Which country has the most time zones? | France | Russia | USA
3 | Which planet spins on its side? | Uranus | Mars | Saturn
3 | What is the largest moon of Saturn? | Titan | Europa | Io
3 | Which planet is the hottest? | Venus | Mercury | Mars
3 | What is the study of earthquakes called? | Seismology | Geology | Meteorology
3 | What is the study of fungi called? | Mycology | Botany | Zoology
3 | What is the currency of Poland? | Zloty | Euro | Koruna
3 | What is the currency of India? | Rupee | Baht | Rial
3 | How long is a marathon in kilometres, about? | 42 | 36 | 50
3 | Which country won the first football World Cup? | Uruguay | Brazil | Italy
3 | Which Greek hero killed Medusa? | Perseus | Achilles | Odysseus
3 | What is the Norse god of thunder called? | Thor | Odin | Loki
3 | Which wonder stood in Babylon? | Hanging Gardens | Lighthouse | Colossus
3 | What is the hardest substance in the human body? | Tooth enamel | Bone | Nails
3 | Which animal has the longest pregnancy of these? | Elephant | Whale | Horse
1 | Which animal has a hump? | Camel | Goat | Donkey
1 | What do spiders spin? | Webs | Nests | Wool
1 | Which of these is a fruit? | Mango | Potato | Onion
2 | What is the capital of Italy? | Rome | Milan | Naples
3 | What is the capital of Finland? | Helsinki | Tampere | Turku
`;
