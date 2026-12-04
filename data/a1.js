(function () {
var X = window.DLIB(); var Q = X.Q, match = X.match, order = X.order, type = X.type, D = X.D;
function R(t, s) { return X.ru(t, s); }
var gap = function () { return R(X.gap.apply(X, arguments), 'Вставьте слова в предложения.'); };
var tf = function () { return R(X.tf.apply(X, arguments), 'Верно (T), неверно (F) или в тексте об этом не сказано (NG)?'); };
var mcq = function () { return R(X.mcq.apply(X, arguments), 'Выберите правильный вариант.'); };
var quest = function (p, m) { return X.quest(p, 4, 'Откройте источник и найдите один новый факт. Напишите его своими словами.'); };
var write = function (p, m, c, mo, ru) { return X.write(p, m, c, mo, ru || 'Напишите 1–2 очень простых предложения.'); };
D({
  tag: 'Runway', title: 'Four fashion cities', kicker: 'Where fashion starts.', ru: 'Четыре города моды.',
  text: ['There are four big fashion cities: New York, London, Milan and Paris. Designers show their **collections** on a **runway**. **Models** walk and people watch.', 'Famous people sit in the **front row**.'],
  tasks: [
    gap(['collections', 'runway', 'models', 'front row'], ['Designers show new ___.', 'Models walk on the ___.', '___ wear the clothes.', 'Famous people sit in the ___.'], ['collections', 'runway', 'models', 'front row']),
    tf([['There are four big fashion cities.', 'T'], ['Models sit in the front row.', 'F'], ['Paris is a fashion city.', 'T'], ['Milan is bigger than Paris.', 'NG']]),
    mcq([Q('There ___ four cities.', ['is', 'are', 'am'], 1), Q('Models ___ on the runway.', ['walk', 'walks', 'walking'], 0), Q('Paris ___ a fashion city.', ['is', 'are', 'am'], 0)], 'Grammar: is / are'),
    quest('Open the page. Find one fact.', 4),
    write('Which city do you like? Write one sentence.', 8, ['I wrote a city.'], 'I like Paris.', 'Какой город вам нравится? Одно предложение.')
  ]
});
D({
  tag: 'Icon', title: 'The little black dress', kicker: 'Simple and beautiful.', ru: 'Маленькое чёрное платье.',
  text: ['Coco Chanel made a simple black dress in 1926. Before that, people wore black for **mourning**. Chanel made black a fashion colour.', 'The dress is simple and **comfortable**. Women wear it with pearls and a hat.'],
  tasks: [
    gap(['mourning', 'comfortable', 'simple', 'dress'], ['Before 1926, black was for ___.', 'The dress is ___ to wear.', 'It is not difficult. It is ___.', 'A ___ is a piece of clothing for women.'], ['mourning', 'comfortable', 'simple', 'dress']),
    tf([['Chanel made the dress in 1926.', 'T'], ['The dress is red.', 'F'], ['Women wear it with pearls.', 'T'], ['Chanel had a sister.', 'NG']]),
    mcq([Q('Chanel ___ a black dress.', ['made', 'make', 'makes'], 0), Q('The dress ___ simple.', ['is', 'are', 'am'], 0), Q('Women ___ it with pearls.', ['wear', 'wears', 'wearing'], 0)], 'Grammar: past and present'),
    quest('Open the page. Find one fact about Chanel.', 4),
    write('What colour do you like? Write one sentence.', 8, ['I wrote a colour.'], 'I like black.', 'Какой цвет вам нравится? Одно предложение.')
  ]
});
D({
  tag: 'Denim', title: 'Jeans', kicker: 'Strong trousers for work.', ru: 'Джинсы: прочные штаны для работы.',
  text: ['In 1871 a man made strong trousers for **miners**. He put metal **rivets** on the pockets. The trousers were blue. Today we call them jeans.', 'Levi Strauss helped him. Many people wear jeans now.'],
  tasks: [
    gap(['miners', 'rivets', 'jeans', 'strong'], ['Miners wore ___ trousers.', 'Metal ___ are on the pockets.', 'Blue trousers are ___.', 'Workers in a mine are ___.'], ['strong', 'rivets', 'jeans', 'miners']),
    tf([['The first jeans were for miners.', 'T'], ['The first jeans were red.', 'F'], ['Many people wear jeans now.', 'T'], ['Levi Strauss lived in London.', 'NG']]),
    mcq([Q('The trousers ___ blue.', ['was', 'were', 'is'], 1), Q('He ___ metal rivets on the pockets.', ['put', 'puts', 'putting'], 0), Q('Many people ___ jeans.', ['wear', 'wears', 'wearing'], 0)], 'Grammar: past and present'),
    quest('Open the page. Find one fact about jeans.', 4),
    write('Do you wear jeans? Write one sentence.', 8, ['I answered.'], 'Yes, I wear jeans every day.', 'Вы носите джинсы? Одно предложение.')
  ]
});
D({
  tag: 'Couture', title: 'The New Look', kicker: 'Big skirts in 1947.', ru: 'Пышные юбки Диора, 1947 год.',
  text: ['In 1947 Christian Dior showed a new style. The dresses had a thin **waist** and a long, big **skirt**. A magazine called it the "New Look".', 'Many women loved it. After the war, people wanted **beautiful** clothes.'],
  tasks: [
    gap(['waist', 'skirt', 'beautiful', 'new'], ['The dress had a thin ___.', 'The ___ was long and big.', 'Women wanted ___ clothes.', 'The "New Look" was a ___ style.'], ['waist', 'skirt', 'beautiful', 'new']),
    tf([['Dior showed the New Look in 1947.', 'T'], ['The skirts were short.', 'F'], ['Many women loved the style.', 'T'], ['Dior was born in London.', 'NG']]),
    mcq([Q('The skirt ___ long.', ['was', 'were', 'am'], 0), Q('Dior ___ a new style.', ['showed', 'show', 'shows'], 0), Q('Women ___ the style.', ['loved', 'love', 'loves'], 0)], 'Grammar: past simple'),
    quest('Open the page. Find one fact about Dior.', 4),
    write('Do you like long skirts? Write one sentence.', 8, ['I answered.'], 'Yes, I like long skirts.', 'Вам нравятся длинные юбки? Одно предложение.')
  ]
});
D({
  tag: 'Sixties', title: 'The miniskirt', kicker: 'Short skirts in the sixties.', ru: 'Мини-юбка шестидесятых.',
  text: ['In the 1960s, skirts became very **short**. People say Mary Quant made the miniskirt. She had a **shop** in London.', 'Her **customers** wanted short skirts. The name comes from a small car, the Mini.'],
  tasks: [
    gap(['short', 'shop', 'customers', 'skirt'], ['A miniskirt is very ___.', 'Mary Quant had a ___ in London.', 'The ___ in her shop wanted short skirts.', 'A ___ is a piece of clothing.'], ['short', 'shop', 'customers', 'skirt']),
    tf([['Mary Quant had a shop in London.', 'T'], ['The name comes from a big car.', 'F'], ['Skirts became short in the sixties.', 'T'], ['Mary Quant had a dog.', 'NG']]),
    mcq([Q('Mary Quant ___ a shop.', ['had', 'have', 'has'], 0), Q('Skirts ___ short.', ['became', 'become', 'becomes'], 0), Q('Customers ___ short skirts.', ['wanted', 'want', 'wants'], 0)], 'Grammar: past simple'),
    quest('Open the page. Find one fact.', 4),
    write('Do you like short skirts? Write one sentence.', 8, ['I answered.'], 'No, I like long skirts.', 'Вам нравятся короткие юбки? Одно предложение.')
  ]
});
D({
  tag: 'Museum', title: 'A museum of clothes', kicker: 'The Met Gala.', ru: 'Музей одежды и бал Met Gala.',
  text: ['In New York there is a big museum. It has a **department** for clothes. Every year there is a new **exhibition** in May.', 'There is also a big **party**, the Met Gala. Famous people go to the party.'],
  tasks: [
    gap(['department', 'exhibition', 'party', 'museum'], ['The museum has a ___ for clothes.', 'A new ___ opens in May.', 'The Met Gala is a big ___.', 'People look at old things in a ___.'], ['department', 'exhibition', 'party', 'museum']),
    tf([['The museum is in New York.', 'T'], ['The exhibition opens in January.', 'F'], ['Famous people go to the party.', 'T'], ['The party is on Friday.', 'NG']]),
    mcq([Q('There ___ a big museum.', ['is', 'are', 'am'], 0), Q('The exhibition opens ___ May.', ['in', 'on', 'at'], 0), Q('Famous people ___ to the party.', ['go', 'goes', 'going'], 0)], 'Grammar: there is, in'),
    quest('Open the page. Find one fact.', 4),
    write('Do you like museums? Write one sentence.', 8, ['I answered.'], 'Yes, I like museums.', 'Вам нравятся музеи? Одно предложение.')
  ]
});
D({
  tag: 'Sneakers', title: 'Sneakers', kicker: 'Shoes from the basketball court.', ru: 'Кроссовки: от баскетбола к моде.',
  text: ['Michael Jordan was a basketball **player**. In 1985 his shoes, the Air Jordan, went on **sale**. They were very popular.', 'Today some people **collect** old shoes. A **rare** pair is very expensive.'],
  tasks: [
    gap(['player', 'sale', 'collect', 'rare'], ['Michael Jordan was a basketball ___.', 'In 1985 the shoes went on ___.', 'Some people ___ old shoes.', 'A ___ pair is hard to find.'], ['player', 'sale', 'collect', 'rare']),
    tf([['Michael Jordan was a basketball player.', 'T'], ['The shoes went on sale in 1995.', 'F'], ['A rare pair is expensive.', 'T'], ['Jordan had a red car.', 'NG']]),
    mcq([Q('Jordan ___ a player.', ['was', 'were', 'is was'], 0), Q('The shoes ___ popular.', ['were', 'was', 'is'], 0), Q('Some people ___ shoes.', ['collect', 'collects', 'collecting'], 0)], 'Grammar: was / were'),
    quest('Open the page. Find one fact.', 4),
    write('Do you like sneakers? Write one sentence.', 8, ['I answered.'], 'Yes, I like white sneakers.', 'Вам нравятся кроссовки? Одно предложение.')
  ]
});
D({
  tag: 'Waste', title: 'Cheap clothes', kicker: 'Too many clothes.', ru: 'Дешёвая одежда и её последствия.',
  text: ['Clothes are **cheap** now. People buy a lot of clothes and wear them only a few times. Many old clothes go in the **bin**.', 'Some people buy **second-hand** clothes. Some people **mend** old clothes.'],
  tasks: [
    gap(['cheap', 'bin', 'second-hand', 'mend'], ['Clothes are ___ now.', 'Many old clothes go in the ___.', 'Some people buy ___ clothes.', 'You can ___ a hole in a shirt.'], ['cheap', 'bin', 'second-hand', 'mend']),
    tf([['Clothes are cheap now.', 'T'], ['People wear clothes for many years.', 'F'], ['Some people buy second-hand clothes.', 'T'], ['Second-hand clothes are always blue.', 'NG']]),
    mcq([Q('Clothes ___ cheap.', ['are', 'is', 'am'], 0), Q('People ___ a lot of clothes.', ['buy', 'buys', 'buying'], 0), Q('Old clothes ___ in the bin.', ['go', 'goes', 'going'], 0)], 'Grammar: present simple'),
    quest('Open the page. Find one number.', 4),
    write('Do you buy second-hand clothes? Write one sentence.', 8, ['I answered.'], 'No, I buy new clothes.', 'Вы покупаете вещи секонд-хенд? Одно предложение.')
  ]
});
D({
  tag: 'Factory', title: 'Who makes our clothes?', kicker: 'A sad day in 2013.', ru: 'Кто шьёт нашу одежду? Бангладеш, 2013.',
  text: ['In 2013 a **building** in Bangladesh fell down. There were clothes **factories** inside. Many **workers** died.', 'After this, people asked: who makes our clothes? Brands must be **responsible**.'],
  tasks: [
    gap(['building', 'factories', 'workers', 'responsible'], ['A big ___ fell down in 2013.', 'Clothes are made in ___.', 'The ___ made clothes for shops.', 'Brands must be ___ for their factories.'], ['building', 'factories', 'workers', 'responsible']),
    tf([['The building was in Bangladesh.', 'T'], ['It fell down in 2020.', 'F'], ['Factories made clothes there.', 'T'], ['The factory was blue.', 'NG']]),
    mcq([Q('A building ___ down.', ['fell', 'fall', 'falls'], 0), Q('Many workers ___.', ['died', 'die', 'dies'], 0), Q('Clothes ___ made in factories.', ['are', 'is', 'am'], 0)], 'Grammar: past simple'),
    quest('Open the page. Find one fact.', 4),
    write('Where are your clothes from? Write one sentence.', 8, ['I answered.'], 'My jeans are from Turkey.', 'Откуда ваша одежда? Одно предложение.')
  ]
});
D({
  tag: 'Activism', title: 'Who made my clothes?', kicker: 'A question for brands.', ru: 'Вопрос брендам: кто сшил мою одежду?',
  text: ['After 2013, people started a **movement**. They look at the **label** in their clothes and ask: "Who made my clothes?"', 'They want to know the **factory**. They want brands to say the truth.'],
  tasks: [
    gap(['movement', 'label', 'factory', 'ask'], ['People started a ___.', 'You can read the brand on the ___.', 'Clothes come from a ___.', 'People ___ brands a question.'], ['movement', 'label', 'factory', 'ask']),
    tf([['People ask: "Who made my clothes?"', 'T'], ['The movement started in 1990.', 'F'], ['People look at the label.', 'T'], ['All brands answer fast.', 'NG']]),
    mcq([Q('People ___ at the label.', ['look', 'looks', 'looking'], 0), Q('They ___ a question.', ['ask', 'asks', 'asking'], 0), Q('The movement ___ after 2013.', ['started', 'start', 'starts'], 0)], 'Grammar: present and past'),
    quest('Open the page. Find one fact.', 4),
    write('Write a question to a brand.', 8, ['I wrote a question.'], 'Who made my T-shirt?', 'Напишите вопрос бренду.')
  ]
});
D({
  tag: 'Material', title: 'Leather from mushrooms', kicker: 'A new material.', ru: 'Кожа из грибов.',
  text: ['Some people make **leather** from mushrooms. The material grows on wood dust. No **animals** are hurt.', 'It is **expensive** now. A famous brand made a bag from it in 2021.'],
  tasks: [
    gap(['leather', 'animals', 'expensive', 'mushrooms'], ['Some people make ___ from mushrooms.', 'No ___ are hurt.', 'The material is ___ now.', 'You can eat ___.'], ['leather', 'animals', 'expensive', 'mushrooms']),
    tf([['Leather can come from mushrooms.', 'T'], ['The material is cheap now.', 'F'], ['A brand made a bag in 2021.', 'T'], ['The bag is green.', 'NG']]),
    mcq([Q('The material ___ expensive.', ['is', 'are', 'am'], 0), Q('No animals ___ hurt.', ['are', 'is', 'am'], 0), Q('A brand ___ a bag.', ['made', 'make', 'makes'], 0)], 'Grammar: is / are, past'),
    quest('Open the page. Find one fact.', 4),
    write('Do you like leather bags? Write one sentence.', 8, ['I answered.'], 'Yes, I like leather bags.', 'Вам нравятся кожаные сумки? Одно предложение.')
  ]
});
D({
  tag: 'Slow', title: 'Buy fewer clothes', kicker: 'Simple ideas.', ru: 'Покупайте меньше одежды.',
  text: ['You can buy fewer clothes. **Swap** clothes with friends. Wear clothes from your brother or sister.', 'Buy **vintage** clothes: they are old, but good. Do not **throw away** old clothes.'],
  tasks: [
    gap(['swap', 'vintage', 'friends', 'old'], ['You can ___ clothes with friends.', 'Old clothes in good condition are ___.', 'I swap clothes with my ___.', 'Do not throw ___ clothes away.'], ['swap', 'vintage', 'friends', 'old']),
    tf([['You can swap clothes with friends.', 'T'], ['You must buy new clothes every week.', 'F'], ['Vintage clothes are old.', 'T'], ['Swapping is only for children.', 'NG']]),
    mcq([Q('You ___ swap clothes.', ['can', 'cans', 'to'], 0), Q('Do ___ throw clothes away.', ['not', 'no', 'does'], 0), Q('Vintage clothes ___ old.', ['are', 'is', 'am'], 0)], 'Grammar: can, do not'),
    quest('Open the page. Find one idea.', 4),
    write('Do you swap clothes with friends? Write one sentence.', 8, ['I answered.'], 'Yes, I swap clothes with my sister.', 'Вы меняетесь вещами с друзьями? Одно предложение.')
  ]
});
D({
  tag: 'Tokyo', title: 'Harajuku', kicker: 'A street in Tokyo.', ru: 'Харадзюку: улица стиля в Токио.',
  text: ['Harajuku is a **place** in Tokyo. Young people go there on Sundays. They wear colourful **outfits**.', '**Kawaii** is a Japanese word. It means "cute".'],
  tasks: [
    gap(['place', 'outfits', 'kawaii', 'colourful'], ['Harajuku is a ___ in Tokyo.', 'Young people wear colourful ___.', '___ means "cute".', 'Red, pink and yellow are ___ colours.'], ['place', 'outfits', 'kawaii', 'colourful']),
    tf([['Harajuku is in Tokyo.', 'T'], ['Kawaii means "big".', 'F'], ['Young people go there on Sundays.', 'T'], ['Harajuku has a river.', 'NG']]),
    mcq([Q('Harajuku ___ in Tokyo.', ['is', 'are', 'am'], 0), Q('Young people ___ there on Sundays.', ['go', 'goes', 'going'], 0), Q('Kawaii ___ cute.', ['means', 'mean', 'meaning'], 0)], 'Grammar: present simple'),
    quest('Open the page. Find one fact.', 4),
    write('Do you like colourful clothes? Write one sentence.', 8, ['I answered.'], 'Yes, I like colourful clothes.', 'Вам нравится яркая одежда? Одно предложение.')
  ]
});
D({
  tag: 'Punk', title: 'Punk fashion', kicker: 'A shop in London.', ru: 'Панк-мода: магазин в Лондоне.',
  text: ['Vivienne Westwood had a **shop** in London. A **band**, the Sex Pistols, wore her clothes.', 'Punk T-shirts had **angry** words, holes and safety pins. Punks liked **different** clothes.'],
  tasks: [
    gap(['shop', 'band', 'angry', 'different'], ['Westwood had a ___ in London.', 'The Sex Pistols were a ___.', 'Punk T-shirts had ___ words.', 'Punk clothes were ___ from normal clothes.'], ['shop', 'band', 'angry', 'different']),
    tf([['The shop was in London.', 'T'], ['Punk T-shirts had no holes.', 'F'], ['The band wore her clothes.', 'T'], ['Westwood was a singer.', 'NG']]),
    mcq([Q('Westwood ___ a shop.', ['had', 'have', 'has'], 0), Q('The band ___ her clothes.', ['wore', 'wear', 'wears'], 0), Q('The T-shirts ___ holes.', ['had', 'have', 'has'], 0)], 'Grammar: past simple'),
    quest('Open the page. Find one fact.', 4),
    write('Do you like punk clothes? Write one sentence.', 8, ['I answered.'], 'No, I do not like punk clothes.', 'Вам нравится панк-одежда? Одно предложение.')
  ]
});
D({
  tag: 'Luxury', title: 'The Birkin bag', kicker: 'A famous bag.', ru: 'Знаменитая сумка Birkin.',
  text: ['The Birkin is a famous **bag**. Hermès made it in 1984. It has the name of an actress, Jane Birkin.', 'The bag is very **expensive**. Many people want one. It is a **status symbol**.'],
  tasks: [
    gap(['bag', 'expensive', 'status symbol', 'actress'], ['The Birkin is a famous ___.', 'It costs a lot of money. It is ___.', 'A ___ shows you are rich.', 'Jane Birkin was an ___.'], ['bag', 'expensive', 'status symbol', 'actress']),
    tf([['Hermès made the bag in 1984.', 'T'], ['The bag is cheap.', 'F'], ['Many people want one.', 'T'], ['Jane Birkin had five bags.', 'NG']]),
    mcq([Q('The bag ___ expensive.', ['is', 'are', 'am'], 0), Q('Hermès ___ the bag.', ['made', 'make', 'makes'], 0), Q('Many people ___ one.', ['want', 'wants', 'wanting'], 0)], 'Grammar: present and past'),
    quest('Open the page. Find one fact.', 4),
    write('Do you like expensive bags? Write one sentence.', 8, ['I answered.'], 'No, I like cheap bags.', 'Вам нравятся дорогие сумки? Одно предложение.')
  ]
});
D({
  tag: 'Colour', title: 'Colour of the year', kicker: 'Brown for 2025.', ru: 'Цвет года.',
  text: ['Every year a company chooses a **colour** of the year. For 2025 it was Mocha Mousse. It is a warm **brown**.', 'Some colours are **dark**, some are **light**, some are **bright**.'],
  tasks: [
    gap(['colour', 'brown', 'dark', 'bright'], ['Red is a ___.', 'Mocha Mousse is a warm ___.', 'Navy is a ___ blue.', 'Yellow is a ___ colour.'], ['colour', 'brown', 'dark', 'bright']),
    tf([['A company chooses a colour every year.', 'T'], ['Mocha Mousse is pink.', 'F'], ['Some colours are bright.', 'T'], ['Brown is the best colour.', 'NG']]),
    mcq([Q('Mocha Mousse ___ brown.', ['is', 'are', 'am'], 0), Q('A company ___ a colour.', ['chooses', 'choose', 'choosing'], 0), Q('Navy is ___.', ['dark', 'darks', 'darkly'], 0)], 'Grammar: is, present simple'),
    quest('Open the page. Find one fact.', 4),
    write('What colour do you like? Write one sentence.', 8, ['I wrote a colour.'], 'I like green.', 'Какой цвет вам нравится? Одно предложение.')
  ]
});
D({
  tag: 'Dress code', title: 'What to wear', kicker: 'Clothes for events.', ru: 'Что надеть на какое событие.',
  text: ['A **dress code** says what to wear. For a wedding, people wear a **suit** or a nice dress. For the beach, people wear **shorts** and a T-shirt.', 'Wear the right clothes. Do not look **scruffy**.'],
  tasks: [
    gap(['dress code', 'suit', 'shorts', 'scruffy'], ['A ___ says what to wear.', 'Men often wear a ___ to a wedding.', 'At the beach, I wear ___.', 'Old and dirty clothes look ___.'], ['dress code', 'suit', 'shorts', 'scruffy']),
    tf([['A dress code says what to wear.', 'T'], ['People wear suits to the beach.', 'F'], ['People wear shorts at the beach.', 'T'], ['Everybody likes suits.', 'NG']]),
    mcq([Q('You ___ wear shorts to a wedding.', ['should not', 'should', 'are'], 0), Q('At the beach, I ___ shorts.', ['wear', 'wears', 'wearing'], 0), Q('Wear ___ clothes.', ['clean', 'cleans', 'cleanly'], 0)], 'Grammar: should not, wear'),
    quest('Open the page. Find one dress code.', 4),
    write('What do you wear to a party? Write one sentence.', 8, ['I wrote clothes.'], 'I wear a dress and nice shoes.', 'Что вы носите на вечеринку? Одно предложение.')
  ]
});
D({
  tag: 'Gender', title: 'Clothes for everyone', kicker: 'Men and women.', ru: 'Одежда для всех.',
  text: ['In the past, men wore high **heels**. In 2020 a man, Harry Styles, was on the **cover** of Vogue in a dress.', 'Now there are **gender-neutral** clothes. They are for men and women.'],
  tasks: [
    gap(['heels', 'cover', 'gender-neutral', 'dress'], ['Men wore high ___ in the past.', 'Harry Styles was on the ___ of Vogue.', '___ clothes are for men and women.', 'He wore a ___.'], ['heels', 'cover', 'gender-neutral', 'dress']),
    tf([['Men wore high heels in the past.', 'T'], ['Harry Styles was on the cover in 1950.', 'F'], ['There are clothes for men and women.', 'T'], ['Harry Styles has a dog.', 'NG']]),
    mcq([Q('Harry Styles ___ a dress.', ['wore', 'wear', 'wears'], 0), Q('Men ___ high heels in the past.', ['wore', 'wear', 'wears'], 0), Q('The clothes ___ for everyone.', ['are', 'is', 'am'], 0)], 'Grammar: wore, are'),
    quest('Open the page. Find one fact.', 4),
    write('Can men wear dresses? Write one sentence.', 8, ['I answered.'], 'Yes, everybody can wear dresses.', 'Могут ли мужчины носить платья? Одно предложение.')
  ]
});
D({
  tag: 'Hype', title: 'The Thursday drop', kicker: 'A queue for a T-shirt.', ru: 'Дроп по четвергам: очередь за футболкой.',
  text: ['Supreme is a clothing brand from New York. Every Thursday there is a new **drop**. People **queue** for hours.', 'Then some people sell the clothes online for more money. This is **hype**.'],
  tasks: [
    gap(['drop', 'queue', 'hype', 'online'], ['A new ___ is on Thursday.', 'People ___ for hours.', 'A lot of excitement is ___.', 'You can buy things ___ on the internet.'], ['drop', 'queue', 'hype', 'online']),
    tf([['Supreme is from New York.', 'T'], ['The drop is on Monday.', 'F'], ['People queue for hours.', 'T'], ['Supreme sells shoes only.', 'NG']]),
    mcq([Q('There ___ a new drop on Thursday.', ['is', 'are', 'am'], 0), Q('People ___ for hours.', ['queue', 'queues', 'queuing'], 0), Q('They sell clothes ___.', ['online', 'on line is', 'onlines'], 0)], 'Grammar: is, present simple'),
    quest('Open the page. Find one fact.', 4),
    write('Do you queue for things? Write one sentence.', 8, ['I answered.'], 'No, I do not like queues.', 'Вы стоите в очередях за вещами? Одно предложение.')
  ]
});
D({
  tag: 'Genius', title: 'Alexander McQueen', kicker: 'A designer from London.', ru: 'Александр Маккуин, дизайнер из Лондона.',
  text: ['Alexander McQueen was a **designer** from London. He began as an **apprentice** with a tailor. A tailor makes **suits**.', 'His fashion shows were like theatre. After his death, museums showed his clothes.'],
  tasks: [
    gap(['designer', 'apprentice', 'suits', 'tailor'], ['McQueen was a famous ___.', 'A young person who learns a job is an ___.', 'A tailor makes ___.', 'A ___ makes clothes that fit well.'], ['designer', 'apprentice', 'suits', 'tailor']),
    tf([['McQueen was from London.', 'T'], ['He was a doctor.', 'F'], ['Museums showed his clothes.', 'T'], ['McQueen had three children.', 'NG']]),
    mcq([Q('McQueen ___ from London.', ['was', 'were', 'is'], 0), Q('He ___ as an apprentice.', ['began', 'begin', 'begins'], 0), Q('His shows ___ like theatre.', ['were', 'was', 'is'], 0)], 'Grammar: was / were'),
    quest('Open the page. Find one fact.', 4),
    write('Do you like theatre? Write one sentence.', 8, ['I answered.'], 'Yes, I like theatre.', 'Вам нравится театр? Одно предложение.')
  ]
});
D({
  tag: 'Wardrobe', title: 'A small wardrobe', kicker: 'Ten things.', ru: 'Маленький гардероб: десять вещей.',
  text: ['A **capsule wardrobe** has only a few clothes. They all go together. You can have trousers, a skirt, a **jacket**, a coat and a sweater.', 'You can wear the clothes in many ways. A white shirt is **versatile**.'],
  tasks: [
    gap(['capsule wardrobe', 'jacket', 'versatile', 'sweater'], ['A ___ has only a few clothes.', 'A ___ is a short coat.', 'A white shirt is ___.', 'A ___ is warm and soft.'], ['capsule wardrobe', 'jacket', 'versatile', 'sweater']),
    tf([['A capsule wardrobe has a few clothes.', 'T'], ['It has a hundred clothes.', 'F'], ['The clothes go together.', 'T'], ['A capsule wardrobe is expensive.', 'NG']]),
    mcq([Q('A capsule wardrobe ___ a few clothes.', ['has', 'have', 'having'], 0), Q('I have ___ shoes.', ['two', 'a two', 'much'], 0), Q('The clothes go ___.', ['together', 'togethers', 'with'], 0)], 'Grammar: has, have'),
    quest('Open the page. Find one fact.', 4),
    write('What clothes do you have? Write one sentence.', 8, ['I wrote clothes.'], 'I have jeans and a sweater.', 'Какая одежда у вас есть? Одно предложение.')
  ]
});
D({
  tag: 'Trend', title: 'Old trends come back', kicker: 'Fashion goes round.', ru: 'Старая мода возвращается.',
  text: ['Old **trends** come back after about twenty years. Today people wear clothes from the 1990s and 2000s. This style is called **Y2K**.', 'On social media a **micro-trend** can finish in one week.'],
  tasks: [
    gap(['trends', 'Y2K', 'micro-trend', 'week'], ['Old ___ come back.', 'The style of the 1990s is ___.', 'A ___ is very short.', 'Seven days is a ___.'], ['trends', 'Y2K', 'micro-trend', 'week']),
    tf([['Old trends come back.', 'T'], ['A micro-trend is very long.', 'F'], ['People wear clothes from the 1990s.', 'T'], ['Y2K is a colour.', 'NG']]),
    mcq([Q('Old trends ___ back.', ['come', 'comes', 'coming'], 0), Q('People ___ clothes from the 1990s.', ['wear', 'wears', 'wearing'], 0), Q('A micro-trend ___ short.', ['is', 'are', 'am'], 0)], 'Grammar: present simple'),
    quest('Open the page. Find one fact.', 4),
    write('Which old trend do you like? Write one sentence.', 8, ['I answered.'], 'I like big sunglasses.', 'Какая старая мода вам нравится? Одно предложение.')
  ]
});
D({
  tag: 'Cover', title: 'A famous cover', kicker: 'August 1974.', ru: 'Знаменитая обложка 1974 года.',
  text: ['In 1974 Beverly Johnson was on the **cover** of American Vogue. She was the first Black **model** on the cover.', 'Today fashion has more **diversity**, but the change is slow.'],
  tasks: [
    gap(['cover', 'model', 'diversity', 'slow'], ['Beverly Johnson was on the ___ of Vogue.', 'A ___ wears clothes for photos.', 'Many different people means ___.', 'Not fast is ___.'], ['cover', 'model', 'diversity', 'slow']),
    tf([['Beverly Johnson was on the cover in 1974.', 'T'], ['She was a singer.', 'F'], ['The change is slow.', 'T'], ['She lives in Paris.', 'NG']]),
    mcq([Q('She ___ on the cover.', ['was', 'were', 'is'], 0), Q('She ___ the first Black model.', ['was', 'were', 'am'], 0), Q('Change ___ slow.', ['is', 'are', 'am'], 0)], 'Grammar: was, is'),
    quest('Open the page. Find one fact.', 4),
    write('Who do you like on magazine covers? Write one sentence.', 8, ['I answered.'], 'I like singers on covers.', 'Кого вы любите видеть на обложках? Одно предложение.')
  ]
});
D({
  tag: 'Editor', title: 'Your magazine', kicker: 'You are the editor.', ru: 'Финал: вы редактор журнала.', src: null,
  text: ['You are the editor now. Choose three things for your magazine. What is **timeless**? What is **on-trend**?', 'Write a short first page.'],
  tasks: [
    gap(['timeless', 'on-trend', 'editor', 'magazine'], ['A thing that never goes out of style is ___.', 'A thing that is popular now is ___.', 'The ___ chooses what goes in a magazine.', 'You read a ___ with photos and stories.'], ['timeless', 'on-trend', 'editor', 'magazine']),
    mcq([Q('I ___ the editor.', ['am', 'is', 'are'], 0), Q('The magazine ___ about fashion.', ['is', 'are', 'am'], 0)], 'Grammar: am, is'),
    write('Write the first page of your magazine. Say what it is about and name two things inside.', 20, ['I wrote what the magazine is about.', 'I named two things.'], 'Welcome! This magazine is about jeans. Inside you can read about colours and shoes.', 'Напишите первую страницу журнала: о чём он и две темы внутри.'),
    write('Say thank you. Write one sentence.', 5, ['I wrote a sentence.'], 'Thank you! I like the doors.', 'Скажите спасибо. Одно предложение.')
  ]
});

(function(){ var TY={"1": [["new clothes that a designer shows", "collections"], ["the long stage where models walk", "runway"], ["people who wear clothes for shows and photos", "models"]], "2": [["a sad time after a person dies", "mourning"], ["nice to wear; not tight", "comfortable"]], "3": [["people who work in a mine", "miners"], ["small metal pins", "rivets"]], "4": [["the thin part in the middle of your body", "waist"], ["clothing for women, from the waist down", "skirt"], ["very nice to look at", "beautiful"]], "5": [["not long", "short"], ["a place where you buy things", "shop"], ["people who buy things in a shop", "customers"]], "6": [["a part of a big place", "department"], ["a show of art or objects", "exhibition"], ["an event with food and music", "party"]], "7": [["a person who plays a sport", "player"], ["the time when you can buy something", "sale"], ["keep many things of one kind", "collect"]], "8": [["not expensive", "cheap"], ["fix a hole", "mend"]], "9": [["a house or a big place with walls", "building"], ["places where people make things", "factories"], ["people who do a job", "workers"]], "10": [["a group of people with one aim", "movement"], ["the small tag in clothes", "label"], ["a place where people make things", "factory"]], "11": [["a strong material from animals", "leather"], ["dogs, cats, horses and so on", "animals"], ["costs a lot of money", "expensive"]], "12": [["give one thing and get another", "swap"], ["old, but good", "vintage"]], "13": [["a part of a city or a country", "place"], ["clothes that you wear together", "outfits"], ["cute (Japanese)", "kawaii"]], "14": [["a place where you buy things", "shop"], ["a group of musicians", "band"], ["very cross", "angry"]], "16": [["red, blue, green and so on", "colour"], ["the colour of chocolate", "brown"], ["not light", "dark"]], "17": [["a jacket and trousers of the same cloth", "suit"], ["short trousers for hot days", "shorts"], ["untidy", "scruffy"]], "18": [["the high part at the back of a shoe", "heels"], ["the front page of a magazine", "cover"]], "19": [["a small release of new things", "drop"], ["wait in a line", "queue"], ["a lot of excitement", "hype"]], "20": [["a person who makes new clothes", "designer"], ["a young person who learns a job", "apprentice"], ["jackets and trousers of the same cloth", "suits"]], "21": [["a short coat", "jacket"], ["good in many ways", "versatile"]], "23": [["the front page of a magazine", "cover"], ["a person who wears clothes for photos", "model"], ["many different kinds of people", "diversity"]]}; var T=X.doors;
T.forEach(function(d){ var m=TY[d.n]; if(!m) return;
  var qs=m.map(function(p){return {q:p[0]+' (first letter: '+p[1].charAt(0)+')', a:[p[1]]};});
  var t={t:'type',title:'Type the word',qs:qs,ru:'Напишите слово по значению. Подсказка: первая буква.'};
  var qi=-1; d.tasks.forEach(function(x,i){ if(x.t==='quest') qi=i; });
  d.tasks.splice(qi>-1?qi:d.tasks.length-1,0,t);
  d.tasks.forEach(function(x){ if(x.t==='quest'){ x.prompt="Open the page. Find one number or one name."; x.ru='Откройте страницу и найдите одно число или одно имя.'; } });
});})();

(function(){ var MT={"1": [["collections", "new clothes that a designer shows"], ["runway", "the long stage where models walk"], ["models", "people who wear clothes for shows and photos"], ["front row", "the first seats at a show"]], "4": [["waist", "the thin part in the middle of your body"], ["skirt", "clothing for women, from the waist down"], ["beautiful", "very nice to look at"]], "5": [["short", "not long"], ["shop", "a place where you buy things"], ["customers", "people who buy things in a shop"]], "6": [["department", "a part of a big place"], ["exhibition", "a show of art or objects"], ["party", "an event with food and music"]], "7": [["player", "a person who plays a sport"], ["sale", "the time when you can buy something"], ["collect", "keep many things of one kind"], ["rare", "not common; hard to find"]], "8": [["cheap", "not expensive"], ["bin", "a box for rubbish"], ["second-hand", "not new; owned before"], ["mend", "fix a hole"]], "9": [["building", "a house or a big place with walls"], ["factories", "places where people make things"], ["workers", "people who do a job"], ["responsible", "ready to say \"this is my job\""]], "10": [["movement", "a group of people with one aim"], ["label", "the small tag in clothes"], ["factory", "a place where people make things"]], "11": [["leather", "a strong material from animals"], ["animals", "dogs, cats, horses and so on"], ["expensive", "costs a lot of money"]], "13": [["place", "a part of a city or a country"], ["outfits", "clothes that you wear together"], ["kawaii", "cute (Japanese)"]], "14": [["band", "a group of musicians"], ["angry", "very cross"], ["different", "not the same"]], "16": [["colour", "red, blue, green and so on"], ["brown", "the colour of chocolate"], ["dark", "not light"], ["light", "not dark"]], "17": [["dress code", "rules about what to wear"], ["suit", "a jacket and trousers of the same cloth"], ["shorts", "short trousers for hot days"], ["scruffy", "untidy"]], "18": [["heels", "the high part at the back of a shoe"], ["cover", "the front page of a magazine"], ["gender-neutral", "for men and women"]], "19": [["drop", "a small release of new things"], ["queue", "wait in a line"], ["hype", "a lot of excitement"]], "20": [["designer", "a person who makes new clothes"], ["apprentice", "a young person who learns a job"], ["suits", "jackets and trousers of the same cloth"]], "21": [["capsule wardrobe", "a small group of clothes that go together"], ["jacket", "a short coat"], ["versatile", "good in many ways"]], "22": [["trends", "styles that are popular now"], ["Y2K", "the style of the 1990s and 2000s"], ["micro-trend", "a trend that is very short"]]}, EM={"Runway": "👠", "Icon": "🖤", "Denim": "👖", "Couture": "👗", "Sixties": "🪩", "Museum": "🏛️", "Sneakers": "👟", "Waste": "♻️", "Factory": "🏭", "Activism": "📣", "Material": "🍄", "Slow": "🧵", "Tokyo": "🗼", "Punk": "🎸", "Luxury": "👜", "Colour": "🎨", "Dress code": "🤵", "Gender": "⚧️", "Hype": "🔥", "Genius": "✂️", "Wardrobe": "🧥", "Trend": "📈", "Cover": "📰", "Editor": "✍️"};
X.doors.forEach(function(d){ d.emoji=EM[d.tag]||'';
  var m=MT[d.n]; if(!m) return;
  var t={t:'match',title:'Match the word and the meaning',pairs:m,ru:'Соедините слово и его значение.'};
  var qi=-1; d.tasks.forEach(function(x,i){ if(x.t==='quest') qi=i; });
  d.tasks.splice(qi>-1?qi:d.tasks.length-1,0,t);
});})();

window.DROP = window.DROP || {};
window.DROP.A1 = { rate: 0.95, doors: X.doors };
})();
