(function () {
var X = window.DLIB(); var Q = X.Q, match = X.match, order = X.order, type = X.type, D = X.D;
function R(t, s) { return X.ru(t, s); }
var gap = function () { return R(X.gap.apply(X, arguments), 'Вставьте слова в предложения.'); };
var tf = function () { return R(X.tf.apply(X, arguments), 'Верно (T), неверно (F) или в тексте об этом не сказано (NG)?'); };
var mcq = function () { return R(X.mcq.apply(X, arguments), 'Выберите правильный вариант.'); };
var quest = function (p, m) { return X.quest(p, m, 'Откройте источник и найдите один новый факт. Напишите его своими словами.'); };
var write = function (p, m, c, mo, ru) { return X.write(p, m, c, mo, ru || 'Напишите 2–3 простых предложения.'); };
D({
  tag: 'Runway', title: 'Four cities, one season', kicker: 'Who decides what you will wear next year?', ru: 'Четыре города задают моду на весь год.',
  text: [
    'Four cities are very important in fashion: New York, London, Milan and Paris. Twice a year, designers show their new **collections** on the **runway**. **Buyers** from shops come to the shows. They choose clothes for the next **season**.',
    'New York Fashion Week started in 1943. A show lasts about ten minutes, but it takes many months to prepare. Famous people sit in the **front row**.'
  ],
  tasks: [
    gap(['collections', 'runway', 'buyers', 'front row', 'season'], [
      'Models walk on the ___.',
      'Designers show their new ___ twice a year.',
      'Shop ___ choose clothes for their shops.',
      'Famous guests sit in the ___.',
      'Spring and summer is a fashion ___.'
    ], ['runway', 'collections', 'buyers', 'front row', 'season']),
    tf([['There are four important fashion cities in the text.', 'T'], ['New York Fashion Week started in 1990.', 'F'], ['A fashion show is about ten minutes long.', 'T'], ['Most shows are in the morning.', 'NG']]),
    mcq([
      Q('Designers ___ new clothes twice a year.', ['show', 'shows', 'showing'], 0),
      Q('A show ___ ten minutes.', ['last', 'lasts', 'lasting'], 1),
      Q('Famous people ___ in the front row.', ['sits', 'sit', 'sitting'], 1)
    ], 'Grammar: present simple'),
    quest('Open the page. Find one fact about fashion weeks.', 6),
    write('Which city would you like to visit for a fashion week? Why?', 20, ['I named a city.', 'I gave a reason.'], 'I would like to visit Paris. It is beautiful and the shows are famous.', 'Какой город вы бы выбрали и почему? Напишите 2 предложения.')
  ]
});

D({
  tag: 'Icon', title: 'The little black dress', kicker: 'How black became chic.', ru: 'Как чёрное платье стало символом стиля.',
  text: [
    'In 1926 the magazine Vogue showed a simple black dress by Coco Chanel. Before that, black was the colour of **mourning**. People wore it when someone died. Chanel made it a fashion colour.',
    'The dress was simple and comfortable. It was made of soft **jersey**. Women added pearls, hats and other **accessories** and wore it for many occasions.'
  ],
  tasks: [
    gap(['mourning', 'jersey', 'accessories', 'simple', 'comfortable'], [
      'Before 1926, people wore black for ___.',
      'The dress was made of soft ___.',
      'Pearls and hats are ___.',
      'The dress was ___, with no decoration.',
      'Soft clothes are ___ to wear.'
    ], ['mourning', 'jersey', 'accessories', 'simple', 'comfortable']),
    tf([['Vogue showed the dress in 1926.', 'T'], ['People wore black only at parties before 1926.', 'F'], ['The dress was comfortable.', 'T'], ['Chanel was born in Paris.', 'NG']]),
    mcq([
      Q('Vogue ___ the dress in 1926.', ['shows', 'showed', 'show'], 1),
      Q('Black ___ the colour of mourning.', ['was', 'is was', 'were'], 0),
      Q('Women ___ pearls and hats.', ['adds', 'added', 'adding'], 1)
    ], 'Grammar: past simple'),
    quest('Open the article. Find one more fact about the dress.', 6),
    write('What colour do you wear most? Why?', 20, ['I named a colour.', 'I gave a reason.'], 'I wear black most. It is simple and goes with everything.')
  ]
});

D({
  tag: 'Denim', title: 'Jeans for miners', kicker: 'Rivets changed everything.', ru: 'Джинсы начались как рабочие штаны для шахтёров.',
  text: [
    'In 1871 a tailor called Jacob Davis made strong trousers for miners. The pockets often tore, so he added metal **rivets**. He did not have money for a **patent**, so he asked Levi Strauss for help.',
    'They got the patent in 1873. Later, the design got a **lot number**: 501. These jeans have not changed much in 150 years.'
  ],
  tasks: [
    gap(['rivets', 'patent', 'lot number', 'miners', 'tailor'], [
      'Metal ___ stop pockets from tearing.',
      'A ___ gives you the right to make a new thing.',
      'The famous number 501 was a ___.',
      'The trousers were first for ___.',
      'Jacob Davis was a ___; he made clothes.'
    ], ['rivets', 'patent', 'lot number', 'miners', 'tailor']),
    tf([['Davis added rivets because pockets tore.', 'T'], ['They got the patent in 1900.', 'F'], ['The 501 has not changed much.', 'T'], ['Levi Strauss was born in Nevada.', 'NG']]),
    mcq([
      Q('Davis ___ trousers for miners.', ['made', 'make', 'makes'], 0),
      Q('The pockets often ___.', ['tore', 'tear', 'tearing'], 0),
      Q('He ___ have money for a patent.', ['did not', 'not', 'does not'], 0)
    ], 'Grammar: past simple'),
    quest('Open the article. Find one fact about the first jeans.', 6),
    write('Do you like jeans? When do you wear them?', 20, ['I answered the question.', 'I wrote a reason.'], 'Yes, I like jeans. I wear them to school and with friends. They are comfortable.')
  ]
});

D({
  tag: 'Couture', title: 'The New Look', kicker: 'Big skirts after a hard war.', ru: 'Пышные юбки после войны: коллекция Диора 1947 года.',
  text: [
    'In 1947 Christian Dior showed his first collection in Paris. After the war, clothes were plain and short. Dior\'s dresses were different: they had a **cinched** waist and long, full skirts.',
    'A magazine editor **christened** the style the "New Look". Some people were angry because cloth was still **rationed**. But many women loved the style, and famous people **adopted** it.'
  ],
  tasks: [
    gap(['cinched', 'christened', 'rationed', 'adopted', 'plain'], [
      'The dress had a ___ waist, very tight.',
      'An editor ___ the style the "New Look".',
      'After the war, cloth was ___.',
      'Famous women ___ the style.',
      'War clothes were ___ and short.'
    ], ['cinched', 'christened', 'rationed', 'adopted', 'plain']),
    tf([['Dior showed his first collection in 1947.', 'T'], ['The skirts in the New Look were short.', 'F'], ['Some people were angry about the amount of cloth.', 'T'], ['Dior made a dress for the Queen.', 'NG']]),
    order(['Dior showed a new collection in Paris.', 'The skirts were long and full.', 'Many women loved the style.']),
    quest('Open the article. Find one more fact about Dior.', 6),
    write('Do you like long or short skirts? Why?', 20, ['I chose long or short.', 'I gave a reason.'], 'I like long skirts. They are elegant and warm.')
  ]
});

D({
  tag: 'Sixties', title: 'The miniskirt', kicker: 'Who invented it?', ru: 'Кто придумал мини-юбку? Мэри Куант не одна.',
  text: [
    'Many people say Mary Quant invented the miniskirt in the 1960s. She is **credited with** it, but it is **disputed**. Skirts became shorter slowly: the **hemlines** went up year by year.',
    'Quant had a shop in London. Her customers wanted shorter skirts. She helped to **popularise** the style, and it got the name "mini" from a small car.'
  ],
  tasks: [
    gap(['credited with', 'disputed', 'hemlines', 'popularise', 'customers'], [
      'Mary Quant is ___ the miniskirt.',
      'Who invented it is still ___.',
      'The ___ went up slowly.',
      'She helped to ___ the style.',
      'Her ___ asked for shorter skirts.'
    ], ['credited with', 'disputed', 'hemlines', 'popularise', 'customers']),
    tf([['Mary Quant had a shop in London.', 'T'], ['The skirt is named after a small car.', 'T'], ['Everybody agrees she invented it.', 'F'], ['She sold a million skirts.', 'NG']]),
    mcq([
      Q('Her customers ___ shorter skirts.', ['wanted', 'wants', 'want'], 0),
      Q('The skirt ___ named after a car.', ['is', 'are', 'am'], 0),
      Q('Skirts ___ shorter in the sixties.', ['become', 'became', 'becomes'], 1)
    ], 'Grammar: past simple and be'),
    quest('Open the page. Find one fact about the miniskirt.', 6),
    write('Describe your favourite skirt or trousers.', 20, ['I described one thing.', 'I used a colour.'], 'My favourite trousers are blue and wide. They are very comfortable.')
  ]
});

D({
  tag: 'Museum', title: 'Fashion\'s biggest night', kicker: 'The Met Gala.', ru: 'Бал в музее моды в Нью-Йорке.',
  text: [
    'The Costume Institute is a part of the Metropolitan Museum of Art in New York. It is a **curatorial** department with over 33,000 objects. Every year it opens a new **exhibition** in May.',
    'The Met Gala is a big party for the exhibition. It takes place on the first Monday in May. The money from the party pays for new **acquisitions**: things the museum buys for its collection.'
  ],
  tasks: [
    gap(['curatorial', 'exhibition', 'acquisitions', 'party', 'objects'], [
      'The Costume Institute is a ___ department.',
      'A new ___ opens every May.',
      'The money buys new ___.',
      'The Met Gala is a big ___.',
      'The museum has over 33,000 ___.'
    ], ['curatorial', 'exhibition', 'acquisitions', 'party', 'objects']),
    tf([['The Costume Institute is in New York.', 'T'], ['The Met Gala is in January.', 'F'], ['The party helps to pay for new things for the museum.', 'T'], ['Tickets cost a million dollars.', 'NG']]),
    mcq([
      Q('The party is ___ May.', ['in', 'on', 'at'], 0),
      Q('It is ___ the first Monday.', ['in', 'on', 'at'], 1),
      Q('The museum ___ new things.', ['buy', 'buys', 'buying'], 1)
    ], 'Grammar: in / on and present simple'),
    quest('Open the page. Find one fact about the Costume Institute.', 6),
    write('Do you like museums? What would you like to see?', 20, ['I answered the question.', 'I named something to see.'], 'Yes, I like museums. I would like to see old dresses.')
  ]
});

D({
  tag: 'Sneakers', title: 'From court to street', kicker: 'The Air Jordan story.', ru: 'Как баскетбольные кроссовки стали модой.',
  text: [
    'In 1984 the basketball player Michael Jordan joined Nike. In 1985 the Air Jordan 1 went on sale. These were **athlete-endorsed** shoes, with the name of a sports star. Their **popularity** grew very fast.',
    'Soon people started to collect **rare** pairs. For many fans, sneakers became **status symbols**: they show that you are important.'
  ],
  tasks: [
    gap(['athlete-endorsed', 'popularity', 'rare', 'status symbols', 'collect'], [
      'Shoes with a sports star\'s name are ___.',
      'The shoe\'s ___ grew fast.',
      'A ___ pair is hard to find.',
      'Expensive sneakers are ___ for some people.',
      'Some fans ___ old shoes.'
    ], ['athlete-endorsed', 'popularity', 'rare', 'status symbols', 'collect']),
    tf([['Michael Jordan joined Nike in 1984.', 'T'], ['The Air Jordan 1 went on sale in 1990.', 'F'], ['People started to collect rare pairs.', 'T'], ['Jordan designed the shoe himself.', 'NG']]),
    order(['Michael Jordan joined Nike in 1984.', 'The shoe went on sale in 1985.', 'Fans started to collect rare pairs.']),
    quest('Open the article. Find one more fact about sneakers.', 6),
    write('Do you wear sneakers? Which pair is your favourite?', 20, ['I answered the question.', 'I described the pair.'], 'Yes, I do. My favourite pair is white with a blue line.')
  ]
});

D({
  tag: 'Waste', title: 'Cheap clothes', kicker: 'Why is a T-shirt so cheap?', ru: 'Почему одежда стала такой дешёвой.',
  text: [
    'Clothes are cheaper today than in the past. Many companies **outsource** their production to other countries, where it costs less. People buy a lot and wear things only a few times.',
    'In Europe, millions of tonnes of clothes go in the bin every year. Some people now buy **second-hand** clothes. Others **mend** a torn shirt and wear it again.'
  ],
  tasks: [
    gap(['outsource', 'second-hand', 'mend', 'cheaper', 'bin'], [
      'Many companies ___ their production to other countries.',
      'I buy ___ clothes, so they are not new.',
      'I can ___ a small hole in my shirt.',
      'Clothes are ___ than before.',
      'A lot of old clothes go in the ___.'
    ], ['outsource', 'second-hand', 'mend', 'cheaper', 'bin']),
    tf([['Clothes are cheaper today.', 'T'], ['People wear fast fashion for many years.', 'F'], ['Some people buy second-hand clothes.', 'T'], ['Most people in Europe mend their clothes.', 'NG']]),
    mcq([
      Q('Clothes are ___ than in the past.', ['cheap', 'cheaper', 'more cheap'], 1),
      Q('This T-shirt is ___ the jeans.', ['cheaper than', 'cheap than', 'more cheaper'], 0),
      Q('Second-hand clothes are ___ new clothes.', ['cheaper than', 'cheap', 'the cheapest'], 0)
    ], 'Grammar: comparatives'),
    quest('Open the page. Find one number about fast fashion.', 6),
    write('Do you buy second-hand clothes? Why or why not?', 20, ['I answered yes or no.', 'I gave a reason.'], 'Sometimes. They are cheap and often very nice.')
  ]
});
D({
  tag: 'Factory', title: 'Rana Plaza', kicker: 'A day that changed fashion.', ru: 'Катастрофа 2013 года в Бангладеш и вопрос: кто шьёт нашу одежду?',
  text: [
    'On 24 April 2013, a building called Rana Plaza **collapsed** in Bangladesh. Clothing factories worked inside. More than 1,100 people died and many were hurt. The day before, workers saw **cracks** in the walls.',
    'After this accident, many people asked: who makes our clothes? Brands must be more **accountable**. They must know their **supply chains**.'
  ],
  tasks: [
    gap(['collapsed', 'cracks', 'accountable', 'supply chains', 'hurt'], [
      'The building ___ and many people died.',
      'Workers saw ___ in the walls.',
      'Brands must be ___ for their factories.',
      'Long ___ hide who makes our clothes.',
      'Many workers were ___.'
    ], ['collapsed', 'cracks', 'accountable', 'supply chains', 'hurt']),
    tf([['Rana Plaza was in Bangladesh.', 'T'], ['The accident was in 2020.', 'F'], ['Workers saw cracks before the accident.', 'T'], ['All brands paid money at once.', 'NG']]),
    mcq([
      Q('The building ___ in 2013.', ['collapsed', 'collapse', 'collapses'], 0),
      Q('More than 1,100 people ___.', ['die', 'died', 'dies'], 1),
      Q('Workers ___ cracks in the walls.', ['saw', 'see', 'sees'], 0)
    ], 'Grammar: past simple'),
    quest('Open the article. Find one change after 2013.', 6),
    write('Do you look at the label in your clothes? Why or why not?', 20, ['I answered the question.', 'I gave a reason.'], 'Yes, I do. I want to know where my clothes are made.')
  ]
});

D({
  tag: 'Activism', title: 'Who made my clothes?', kicker: 'One question for brands.', ru: 'Движение Fashion Revolution и один вопрос к брендам.',
  text: [
    'After Rana Plaza, two women started a **movement** called Fashion Revolution. Every April, people take a photo of the **label** in their clothes and ask a brand: "Who made my clothes?"',
    'The movement also checks 100 big companies. It looks at **traceability**: can the company follow a product back to its factory? The aim is to know where our clothes come from.'
  ],
  tasks: [
    gap(['movement', 'label', 'traceability', 'ask', 'factory'], [
      'Fashion Revolution is a ___ of many people.',
      'You can read the brand on the ___.',
      '___ means you can follow a product to its factory.',
      'People ___ brands: "Who made my clothes?"',
      'Clothes are made in a ___.'
    ], ['movement', 'label', 'traceability', 'ask', 'factory']),
    tf([['The movement started after Rana Plaza.', 'T'], ['It happens every December.', 'F'], ['The movement checks 100 big companies.', 'T'], ['All brands answer quickly.', 'NG']]),
    order(['Who made my clothes?', 'Where is this shirt from?', 'Can you tell me about your factory?']),
    quest('Open the page. Find one thing people do in Fashion Revolution Week.', 6),
    write('Write a short question to a brand about one of your things.', 20, ['I wrote a polite question.', 'I named the thing.'], 'Hello! Who made my grey sweater? Where is your factory? Thank you.', 'Напишите вежливый вопрос бренду про вашу вещь.')
  ]
});

D({
  tag: 'Material', title: 'Leather from mushrooms', kicker: 'A bag that was grown.', ru: 'Кожа из грибов: возможный материал будущего.',
  text: [
    '**Mycelium** is the root of a mushroom. It grows on sawdust and makes a thick layer. People can make it look like leather. This material is **cruelty-free** because no animals are hurt.',
    'A famous brand showed a bag from this material in 2021. But it is a **luxury** material now: it is very expensive. If it gets cheaper, more people will buy it.'
  ],
  tasks: [
    gap(['mycelium', 'cruelty-free', 'luxury', 'sawdust', 'layer'], [
      '___ is the root of a mushroom.',
      'This material is ___: no animals are hurt.',
      'A ___ thing is expensive and special.',
      'The mushroom grows on ___.',
      'It makes a thick ___.'
    ], ['mycelium', 'cruelty-free', 'luxury', 'sawdust', 'layer']),
    tf([['Mycelium can look like leather.', 'T'], ['The material is very cheap now.', 'F'], ['A famous brand showed a bag in 2021.', 'T'], ['It is used in all shoes today.', 'NG']]),
    mcq([
      Q('If it gets cheaper, more people ___ it.', ['will buy', 'bought', 'buying'], 0),
      Q('If I ___ money, I will buy a bag.', ['have', 'will have', 'had'], 0),
      Q('If it rains, I ___ a coat.', ['wear', 'will wear', 'wore'], 1)
    ], 'Grammar: if + present, will'),
    quest('Open the article. Find one reason why mushroom leather is good.', 6),
    write('Would you buy a bag from mushrooms? Why or why not?', 20, ['I answered yes or no.', 'I used the word if or because.'], 'Yes, I would, if it is not expensive. No animals are hurt.')
  ]
});

D({
  tag: 'Slow', title: 'Fewer clothes', kicker: 'Could you give up fast fashion?', ru: 'Как покупать меньше одежды и не терять стиль.',
  text: [
    'You can buy fewer new clothes. Buy **second-hand** or **vintage** things. **Swap** clothes with your friends. Wear **hand-me-downs** from your brother or sister.',
    'You can also **pledge** not to buy new clothes for a month. Use your old things and mend them. Do not **throw away** a shirt after two days!'
  ],
  tasks: [
    gap(['vintage', 'swap', 'hand-me-downs', 'pledge', 'throw away'], [
      'A ___ jacket is old, but good quality.',
      'I ___ clothes with my friend every spring.',
      'I wear my sister\'s ___.',
      'I ___ not to buy clothes this month.',
      'Do not ___ clothes after two days!'
    ], ['vintage', 'swap', 'hand-me-downs', 'pledge', 'throw away']),
    tf([['You can swap clothes with friends.', 'T'], ['Fewer clothes means no style.', 'F'], ['You can wear hand-me-downs.', 'T'], ['The writer has not bought clothes for a year.', 'NG']]),
    match([['swap', 'give one thing and get another'], ['vintage', 'old but good'], ['pledge', 'a serious promise'], ['mend', 'fix a hole']]),
    quest('Open the page. Find one more idea to buy fewer clothes.', 6),
    write('Make a pledge! What will you not buy this month?', 20, ['I wrote what I will not buy.', 'I used will.'], 'I will not buy new shoes this month. I will wear my old shoes.', 'Дайте обещание: что вы не будете покупать в этом месяце?')
  ]
});

D({
  tag: 'Tokyo', title: 'Harajuku', kicker: 'The street as a stage.', ru: 'Токийский район и стиль «каваий».',
  text: [
    'Harajuku is a **district** in Tokyo. It is famous for the **kawaii** style. Kawaii means "cute" in Japanese. Young people go to Takeshita Street on Sundays and show their outfits.',
    'A photographer called Shoichi Aoki began to **document** the street style in a magazine. In Harajuku there is not one look: it mixes many **aesthetics**.'
  ],
  tasks: [
    gap(['district', 'kawaii', 'document', 'aesthetics', 'outfits'], [
      'Harajuku is a ___ of Tokyo.',
      '___ means "cute" in Japanese.',
      'The photographer began to ___ the street style.',
      'Harajuku mixes many ___, or ideas of beauty.',
      'Young people show their ___ there.'
    ], ['district', 'kawaii', 'document', 'aesthetics', 'outfits']),
    tf([['Harajuku is in Tokyo.', 'T'], ['Kawaii means "big".', 'F'], ['Young people show outfits on Takeshita Street.', 'T'], ['Harajuku has no shops now.', 'NG']]),
    mcq([
      Q('Harajuku is a place ___ young people meet.', ['where', 'who', 'what'], 0),
      Q('Aoki is a man ___ made a magazine.', ['who', 'where', 'which'], 0),
      Q('It is a magazine ___ shows street style.', ['which', 'who', 'where'], 0)
    ], 'Grammar: where, who, which'),
    quest('Open the page. Find one fact about Harajuku.', 6),
    write('Where do young people meet in your town?', 20, ['I named a place.', 'I used where.'], 'Young people meet in the park near the station, where there is a café.')
  ]
});

D({
  tag: 'Punk', title: 'The shop on King\'s Road', kicker: 'Punk starts in a small shop.', ru: 'Вивьен Вествуд и рождение панк-моды.',
  text: [
    'Vivienne Westwood and Malcolm McLaren had a shop on King\'s Road in London. It changed its name four times. McLaren managed a band, the Sex Pistols, and they wore Westwood\'s clothes.',
    'Punk T-shirts had angry **slogans**, torn parts and safety pins. Westwood wanted to **provoke** people and to ignore the **conventions** of fashion.'
  ],
  tasks: [
    gap(['slogans', 'provoke', 'conventions', 'band', 'torn'], [
      'Punk T-shirts had angry ___.',
      'Westwood wanted to ___ people.',
      'Punks ignored the ___ of fashion.',
      'The Sex Pistols were a ___.',
      'Punk T-shirts were ___ with holes.'
    ], ['slogans', 'provoke', 'conventions', 'band', 'torn']),
    tf([['The shop was in London.', 'T'], ['The shop never changed its name.', 'F'], ['The Sex Pistols wore Westwood\'s clothes.', 'T'], ['Westwood was born in Paris.', 'NG']]),
    order(['The shop was on King\'s Road.', 'The band wore Westwood\'s clothes.', 'Punk clothes had angry slogans.']),
    quest('Open the page. Find one more fact about Vivienne Westwood.', 6),
    write('Do you like clothes with words on them? Why or why not?', 20, ['I answered the question.', 'I gave a reason.'], 'Yes, I do. A T-shirt with a message is fun.')
  ]
});

D({
  tag: 'Luxury', title: 'The Birkin bag', kicker: 'A bag with a waiting list.', ru: 'Самая известная сумка и её история.',
  text: [
    'Hermès made the Birkin bag in 1984. It is **named after** the actress Jane Birkin. The story says she met the head of Hermès by chance on a plane. He drew a soft, **roomy** bag for her.',
    'Today it is a famous **status symbol**. People say there is a long **waiting list**, but Hermès says this is a **myth**. When something is hard to get, we often want it more.'
  ],
  tasks: [
    gap(['named after', 'roomy', 'status symbol', 'waiting list', 'myth'], [
      'The Birkin bag is ___ Jane Birkin.',
      'A ___ bag has a lot of space.',
      'An expensive bag is a ___.',
      'People say there is a long ___.',
      'A ___ is a story that is not true.'
    ], ['named after', 'roomy', 'status symbol', 'waiting list', 'myth']),
    tf([['The bag was made in 1984.', 'T'], ['Jane Birkin was the head of Hermès.', 'F'], ['People say there is a waiting list.', 'T'], ['Jane Birkin had a hundred bags.', 'NG']]),
    mcq([
      Q('The bag ___ named after an actress.', ['is', 'are', 'be'], 0),
      Q('Hermès ___ the bag in 1984.', ['made', 'make', 'makes'], 0),
      Q('He ___ a soft bag for her.', ['drew', 'draw', 'draws'], 0)
    ], 'Grammar: past simple'),
    quest('Open the page. Find one more fact about the Birkin bag.', 6),
    write('Is a bag worth a lot of money? What do you think?', 20, ['I gave my opinion.', 'I gave a reason.'], 'I do not think so. A bag is just a bag. I prefer to travel.')
  ]
});

D({
  tag: 'Colour', title: 'Colour of the year', kicker: 'Who chooses the colour?', ru: 'Цвет года Pantone и слова для цвета.',
  text: [
    'Every year the company Pantone chooses a Colour of the Year. For 2025 it was Mocha Mousse, a warm brown. The colour is a **cue** for designers and shops. Colours **reflect** the mood of a time.',
    'A **hue** is the colour itself, like blue. A **shade** is a darker blue, and a **tint** is a lighter blue. A **muted** colour is soft, not bright.'
  ],
  tasks: [
    gap(['cue', 'reflect', 'hue', 'shade', 'muted'], [
      'The colour of the year is a ___ for designers.',
      'Colours ___ the mood of a time.',
      'Blue is a ___.',
      'Navy is a dark ___ of blue.',
      'A soft, not bright colour is ___.'
    ], ['cue', 'reflect', 'hue', 'shade', 'muted']),
    tf([['Mocha Mousse was the colour of 2025.', 'T'], ['It is a bright pink.', 'F'], ['A muted colour is soft.', 'T'], ['People vote for the colour online.', 'NG']]),
    match([['hue', 'the colour itself'], ['shade', 'a darker colour'], ['tint', 'a lighter colour'], ['muted', 'soft, not bright']]),
    quest('Open the page. Find one fact about the Colour of the Year.', 6),
    write('What colours do you wear most?', 20, ['I named two colours.', 'I gave a reason.'], 'I wear dark blue and grey most. I like muted colours.')
  ]
});
D({
  tag: 'Dress code', title: 'What to wear', kicker: 'Smart casual? Black tie?', ru: 'Дресс-код: что надеть на какое событие.',
  text: [
    'A **dress code** tells guests what to wear. **Black tie** is formal: a dinner jacket or an evening dress. **Business casual** means a shirt and tidy trousers, but no suit. **Smart casual** is more relaxed: clean jeans are fine.',
    'People make **snap judgements** in seconds. A **scruffy** person may look careless. A person in a suit at a beach party may feel **out of place**.'
  ],
  tasks: [
    gap(['dress code', 'black tie', 'business casual', 'smart casual', 'scruffy'], [
      'The invitation has a ___: please wear something elegant.',
      'Dinner jacket and evening dress: ___.',
      'Shirt and tidy trousers, no suit: ___.',
      'Clean jeans are fine for ___.',
      'Old, dirty clothes look ___.'
    ], ['dress code', 'black tie', 'business casual', 'smart casual', 'scruffy']),
    tf([['A dress code tells you what to wear.', 'T'], ['You must wear a suit for business casual.', 'F'], ['People form opinions very quickly.', 'T'], ['Most people like black tie.', 'NG']]),
    mcq([
      Q('You ___ wear a suit to a beach party.', ['should not', 'not should', 'do not should'], 0),
      Q('You ___ wear clean shoes to an interview.', ['should', 'shoulds', 'to should'], 0),
      Q('___ wear old shoes to a wedding.', ['Do not', 'Not', 'Does not'], 0)
    ], 'Grammar: should / should not'),
    quest('Open the page. Find one more dress code.', 6),
    write('Give advice: what should a friend wear to a smart casual party?', 20, ['I used should.', 'I named clothes.'], 'You should wear clean jeans and a nice shirt. You should not wear old shoes.', 'Дайте совет другу: что надеть на вечеринку в стиле smart casual?')
  ]
});

D({
  tag: 'Gender', title: 'Clothes for everyone', kicker: 'Heels, dresses and a famous cover.', ru: 'Одежда без гендера: от каблуков Людовика XIV до обложки Vogue.',
  text: [
    'Men wore high **heels** in the seventeenth century. King Louis XIV was famous for his red heels. In 2020 the singer Harry Styles was on the **cover** of Vogue in a dress and a jacket.',
    'Today there are **gender-neutral** clothes for everyone. Many young people choose clothes for **comfort** and **personality**, not for rules.'
  ],
  tasks: [
    gap(['cover', 'gender-neutral', 'comfort', 'personality', 'heels'], [
      'Harry Styles was on the ___ of Vogue.',
      '___ clothes are for men and women.',
      'Many people choose clothes for ___.',
      'Clothes can show your ___.',
      'Men wore high ___ in the past.'
    ], ['cover', 'gender-neutral', 'comfort', 'personality', 'heels']),
    tf([['Men wore high heels in the seventeenth century.', 'T'], ['Harry Styles was on the cover in 1980.', 'F'], ['There are gender-neutral clothes today.', 'T'], ['Harry Styles designed the dress.', 'NG']]),
    mcq([
      Q('Men ___ to wear high heels.', ['used', 'use', 'uses'], 0),
      Q('Harry Styles ___ a dress.', ['wore', 'wear', 'wears'], 0),
      Q('Young people ___ clothes for comfort.', ['choose', 'chooses', 'chosen'], 0)
    ], 'Grammar: used to and past simple'),
    quest('Open the article. Find one reaction to the cover.', 6),
    write('Are there clothes only for men or only for women? What do you think?', 20, ['I gave my opinion.', 'I gave a reason.'], 'I do not think so. Everybody can wear what they like.')
  ]
});

D({
  tag: 'Hype', title: 'The Thursday drop', kicker: 'Why people queue for a T-shirt.', ru: 'Supreme: ограниченные коллекции и ажиотаж.',
  text: [
    'James Jebbia started Supreme in 1994 with one shop in New York. The brand sells a small **drop** of new things, usually on Thursday. When they are gone, they are gone.',
    'This makes a lot of **hype**. People queue for hours. Then **resellers** sell the same things online for more money. Supreme also made a **collaboration** with Louis Vuitton.'
  ],
  tasks: [
    gap(['drop', 'hype', 'resellers', 'collaboration', 'queue'], [
      'A new ___ comes out on Thursday.',
      'There is a lot of ___ around the new shoes.',
      '___ sell things again for more money.',
      'A ___ is a product two brands make together.',
      'People ___ for hours in front of the shop.'
    ], ['drop', 'hype', 'resellers', 'collaboration', 'queue']),
    tf([['Supreme started in 1994.', 'T'], ['The first shop was in London.', 'F'], ['Things appear online for more money.', 'T'], ['Louis Vuitton bought Supreme in 1994.', 'NG']]),
    order(['The new T-shirts come out on Thursday.', 'People queue for hours.', 'Then resellers sell them online.']),
    quest('Open the page. Find one more fact about Supreme.', 6),
    write('Would you queue for a T-shirt? Why or why not?', 20, ['I answered yes or no.', 'I gave a reason.'], 'No, I would not. I do not like queues.')
  ]
});

D({
  tag: 'Genius', title: 'From Savile Row to the museum', kicker: 'Alexander McQueen.', ru: 'Александр Маккуин: от ателье портного до музейных выставок.',
  text: [
    'Alexander McQueen began as an **apprentice** on Savile Row, a street of London tailors. His **tailoring** skills helped him all his life. He was head designer at Givenchy in Paris from 1996 to 2001.',
    'After his death, museums in New York and London showed a big **retrospective** of his work. His shows were full of **drama**, like theatre.'
  ],
  tasks: [
    gap(['apprentice', 'tailoring', 'retrospective', 'drama', 'designer'], [
      'McQueen began as an ___ on Savile Row.',
      'His ___ skills helped him.',
      'A ___ shows all the work of an artist.',
      'His shows had a lot of ___.',
      'He was a famous ___.'
    ], ['apprentice', 'tailoring', 'retrospective', 'drama', 'designer']),
    tf([['McQueen began on Savile Row.', 'T'], ['He worked at Givenchy until 1990.', 'F'], ['Museums showed his work after his death.', 'T'], ['He designed shoes for the museum.', 'NG']]),
    mcq([
      Q('He ___ at Givenchy from 1996 to 2001.', ['worked', 'work', 'works'], 0),
      Q('He ___ on Savile Row for two years.', ['worked', 'works', 'working'], 0),
      Q('McQueen ___ in 2010.', ['died', 'dies', 'die'], 0)
    ], 'Grammar: past simple'),
    quest('Open the page. Find one more fact about McQueen.', 6),
    write('What can a tailor teach a designer?', 20, ['I gave an idea.', 'I wrote a full sentence.'], 'A tailor can teach a designer how clothes fit the body.')
  ]
});

D({
  tag: 'Wardrobe', title: 'Ten things', kicker: 'The capsule wardrobe.', ru: 'Капсульный гардероб: меньше вещей, больше стиля.',
  text: [
    'A **capsule wardrobe** is a small group of clothes that all go together. In 1985 the designer Donna Karan made the idea famous with seven work pieces. The pieces were **interchangeable**: you could change them in many ways.',
    'A woman can have about ten things: trousers, a skirt, a jacket, a coat, a sweater, shoes and bags. Each piece is **versatile**. This saves time and money.'
  ],
  tasks: [
    gap(['capsule wardrobe', 'interchangeable', 'versatile', 'saves', 'jacket'], [
      'A ___ has only a few clothes that go together.',
      'The pieces were ___: you could swap them.',
      'A white shirt is ___: you can wear it anywhere.',
      'A small wardrobe ___ time and money.',
      'A ___ is a good piece for a cold day.'
    ], ['capsule wardrobe', 'interchangeable', 'versatile', 'saves', 'jacket']),
    tf([['Donna Karan made the idea famous in 1985.', 'T'], ['A capsule wardrobe needs a hundred things.', 'F'], ['A capsule wardrobe saves time.', 'T'], ['Donna Karan wore only black.', 'NG']]),
    mcq([
      Q('I have ___ clothes, so it is easy to choose.', ['a few', 'a little', 'much'], 0),
      Q('How ___ shoes do you have?', ['many', 'much', 'a lot'], 0),
      Q('There is ___ space in my wardrobe.', ['a lot of', 'many', 'a few'], 0)
    ], 'Grammar: a few, many, a lot of'),
    quest('Open the page. Find one more fact about the capsule wardrobe.', 6),
    write('Which three clothes are in your capsule wardrobe?', 20, ['I named three clothes.', 'I wrote full sentences.'], 'I have jeans, a white shirt and a grey sweater. They go together.')
  ]
});

D({
  tag: 'Trend', title: 'Old trends come back', kicker: 'Y2K and the twenty-year rule.', ru: 'Почему старая мода возвращается.',
  text: [
    'Some people say trends come back every twenty years. The fashion of the late 1990s and early 2000s is called **Y2K**. It is **revived** now. People wear a bright jacket to be **on-trend**.',
    'Social media makes the cycle faster. A **micro-trend** can start on Monday and finish at the weekend.'
  ],
  tasks: [
    gap(['Y2K', 'revived', 'on-trend', 'micro-trend', 'social media'], [
      'The style of the late 1990s is called ___.',
      'An old style that comes back is ___.',
      'People wear a bright jacket to be ___.',
      'A ___ can finish in a week.',
      '___ makes trends faster.'
    ], ['Y2K', 'revived', 'on-trend', 'micro-trend', 'social media']),
    tf([['Some people say trends return every twenty years.', 'T'], ['Social media makes trends slower.', 'F'], ['A micro-trend can be very short.', 'T'], ['Y2K started in 1970.', 'NG']]),
    mcq([
      Q('Trends come back, ___ they are not the same.', ['but', 'because', 'so'], 0),
      Q('I like the jacket, ___ it is warm.', ['because', 'but', 'or'], 0),
      Q('It is cold, ___ I wear a coat.', ['so', 'but', 'because'], 0)
    ], 'Grammar: but, because, so'),
    quest('Open the page. Find one more old trend that came back.', 6),
    write('Which old trend do you like? Why?', 20, ['I named a trend.', 'I used because.'], 'I like big sunglasses from the 1970s because they are fun.')
  ]
});

D({
  tag: 'Cover', title: 'A cover that made history', kicker: 'August 1974.', ru: 'Первая афроамериканская модель на обложке американского Vogue.',
  text: [
    'In August 1974 Beverly Johnson was the first Black model on the cover of American Vogue. It was a **turning point**. After that, big brands used Black models more **regularly**.',
    'But **critics** still ask: who is on magazine covers? Who makes the decisions in the old **fashion houses**? Brands now talk about **diversity**, but real change takes time.'
  ],
  tasks: [
    gap(['turning point', 'regularly', 'critics', 'fashion houses', 'diversity'], [
      'The cover was a ___ for fashion.',
      'After 1974, brands used Black models more ___.',
      '___ are people who give opinions about things.',
      'Dior and Chanel are old ___.',
      '___ means many different kinds of people.'
    ], ['turning point', 'regularly', 'critics', 'fashion houses', 'diversity']),
    tf([['Beverly Johnson was on the cover in 1974.', 'T'], ['Change in fashion was fast and easy.', 'F'], ['Critics ask who makes decisions.', 'T'], ['Beverly Johnson was born in Paris.', 'NG']]),
    mcq([
      Q('She ___ the first Black model on the cover.', ['was', 'is', 'were'], 0),
      Q('It ___ a turning point.', ['was', 'were', 'be'], 0),
      Q('Brands ___ about diversity today.', ['talk', 'talks', 'talked'], 0)
    ], 'Grammar: was / were and present simple'),
    quest('Open the page. Find one more fact about Beverly Johnson.', 6),
    write('Who should be on a magazine cover?', 20, ['I gave my opinion.', 'I wrote a full sentence.'], 'Many different people should be on covers: young and old.')
  ]
});

D({
  tag: 'Editor', title: 'Your issue', kicker: 'You are the editor now.', ru: 'Финальная дверь: вы редактор журнала.', src: null,
  text: [
    'You started on the runway and learned about icons, factories, new materials and trends. Now you are the editor. You choose what goes in the magazine.',
    'What is **timeless**? What is **on-trend**? What is only **hype**? Use your own taste to write the first page of your magazine.'
  ],
  tasks: [
    gap(['timeless', 'on-trend', 'hype', 'editor'], [
      'A trench coat is ___: it never goes out of style.',
      'A style that is popular now is ___.',
      'Excitement that does not last is ___.',
      'The person who decides what goes in a magazine is the ___.'
    ], ['timeless', 'on-trend', 'hype', 'editor']),
    mcq([
      Q('I ___ to wear the same coat for ten years.', ['want', 'wants', 'wanting'], 0),
      Q('Our magazine ___ about fashion.', ['is', 'are', 'be'], 0)
    ], 'Grammar: review'),
    write('You are the editor. Write the first page of your magazine: say what it is about and name two things inside.', 40, ['I said what the magazine is about.', 'I named two things.', 'I used two words from the doors.'], 'Welcome to our magazine! It is about simple style. Inside you can read about jeans and a small wardrobe. I hope you like it.', 'Вы редактор. Напишите первую страницу журнала: о чём он и две темы внутри.'),
    write('Say thank you or tell us what door you liked best.', 15, ['I wrote at least one sentence.'], 'Thank you! I liked the door about jeans best.', 'Скажите спасибо или напишите, какая дверь вам понравилась больше всего.')
  ]
});

(function(){ var TY={"1": [["new clothes that a designer shows each season", "collections"], ["the long stage where models walk", "runway"], ["people who choose what a shop will sell", "buyers"]], "2": [["a time of sadness after someone dies", "mourning"], ["a soft, stretchy cloth", "jersey"], ["small extra things like hats, bags and jewellery", "accessories"]], "3": [["small metal pins in jeans", "rivets"], ["an official paper that says an idea is yours", "patent"]], "4": [["pulled in tight at the waist", "cinched"], ["gave a name to something", "christened"], ["limited, so you can buy only a little", "rationed"]], "5": [["something people do not agree about", "disputed"], ["the bottom edges of skirts and dresses", "hemlines"], ["make something known and liked", "popularise"]], "6": [["about choosing and looking after museum objects", "curatorial"], ["a public show of art or objects", "exhibition"], ["things a museum buys for its collection", "acquisitions"]], "7": [["when many people like something", "popularity"], ["not common; hard to find", "rare"]], "8": [["give work to another company or country", "outsource"], ["fix a hole or a broken thing", "mend"]], "9": [["fell down suddenly", "collapsed"], ["thin lines where something is broken", "cracks"], ["responsible for what you do", "accountable"]], "10": [["a group of people with one aim", "movement"], ["the small tag in clothes with information", "label"], ["being able to follow a product back to where it was made", "traceability"]], "11": [["the root part of a mushroom", "mycelium"], ["something expensive and special", "luxury"]], "12": [["old, but of good quality", "vintage"], ["give one thing and get another", "swap"], ["promise seriously to do something", "pledge"]], "13": [["a part of a city", "district"], ["cute (a Japanese word)", "kawaii"], ["record something with photos or writing", "document"]], "14": [["short, strong phrases on clothes", "slogans"], ["shock or anger people on purpose", "provoke"], ["usual rules of how things are done", "conventions"]], "15": [["with a lot of space", "roomy"], ["a story that is not true", "myth"]], "16": [["show something", "reflect"], ["a darker version of a colour", "shade"], ["a lighter version of a colour", "tint"]], "18": [["the high part at the back of a shoe", "heels"], ["the front page of a magazine", "cover"], ["the feeling of being relaxed", "comfort"]], "19": [["a small release of new products", "drop"], ["a lot of excitement about something", "hype"], ["people who buy and sell again for more money", "resellers"]], "20": [["a young person who learns a job from an expert", "apprentice"], ["the skill of making clothes that fit well", "tailoring"], ["an exhibition of all of an artist's work", "retrospective"]], "21": [["can be swapped with each other", "interchangeable"], ["useful in many ways", "versatile"]], "23": [["people who give opinions about things", "critics"], ["many different kinds of people", "diversity"]], "24": [["never going out of style", "timeless"], ["a lot of excitement about something", "hype"]]}; var T=X.doors;
T.forEach(function(d){ var m=TY[d.n]; if(!m) return;
  var qs=m.map(function(p){return {q:p[0]+' (first letter: '+p[1].charAt(0)+')', a:[p[1]]};});
  var t={t:'type',title:'Type the word',qs:qs,ru:'Напишите слово по значению. Подсказка: первая буква.'};
  var qi=-1; d.tasks.forEach(function(x,i){ if(x.t==='quest') qi=i; });
  d.tasks.splice(qi>-1?qi:d.tasks.length-1,0,t);
  d.tasks.forEach(function(x){ if(x.t==='quest'){ x.prompt="Open the page. Find one number, name or date."; x.ru='Откройте страницу и найдите одно число, имя или дату.'; } });
});})();

(function(){ var MT={"1": [["collections", "new clothes that a designer shows each season"], ["runway", "the long stage where models walk"], ["buyers", "people who choose what a shop will sell"], ["season", "a part of the fashion year, like spring and summer"]], "2": [["mourning", "a time of sadness after someone dies"], ["jersey", "a soft, stretchy cloth"], ["accessories", "small extra things like hats, bags and jewellery"]], "3": [["rivets", "small metal pins in jeans"], ["patent", "an official paper that says an idea is yours"], ["lot number", "the number of one product design"]], "4": [["cinched", "pulled in tight at the waist"], ["christened", "gave a name to something"], ["rationed", "limited, so you can buy only a little"], ["adopted", "started to use or wear something"]], "5": [["disputed", "something people do not agree about"], ["hemlines", "the bottom edges of skirts and dresses"], ["popularise", "make something known and liked"]], "6": [["curatorial", "about choosing and looking after museum objects"], ["exhibition", "a public show of art or objects"], ["acquisitions", "things a museum buys for its collection"]], "7": [["athlete-endorsed", "sold with the name of a sports star"], ["popularity", "when many people like something"], ["rare", "not common; hard to find"], ["status symbols", "things that show you are rich or important"]], "8": [["outsource", "give work to another company or country"], ["second-hand", "owned by someone before you"], ["mend", "fix a hole or a broken thing"]], "9": [["collapsed", "fell down suddenly"], ["cracks", "thin lines where something is broken"], ["accountable", "responsible for what you do"], ["supply chains", "all the steps that make a product and bring it to you"]], "10": [["movement", "a group of people with one aim"], ["label", "the small tag in clothes with information"], ["traceability", "being able to follow a product back to where it was made"]], "11": [["mycelium", "the root part of a mushroom"], ["cruelty-free", "made without hurting animals"], ["luxury", "something expensive and special"]], "12": [["vintage", "old, but of good quality"], ["swap", "give one thing and get another"], ["hand-me-downs", "clothes from older family or friends"], ["pledge", "promise seriously to do something"]], "13": [["district", "a part of a city"], ["kawaii", "cute (a Japanese word)"], ["document", "record something with photos or writing"], ["aesthetics", "ideas about what is beautiful"]], "14": [["slogans", "short, strong phrases on clothes"], ["provoke", "shock or anger people on purpose"], ["conventions", "usual rules of how things are done"]], "15": [["roomy", "with a lot of space"], ["status symbol", "a thing that shows you are rich or important"], ["waiting list", "a list of people who want something not yet available"], ["myth", "a story that is not true"]], "16": [["cue", "a sign that tells you what to do"], ["reflect", "show something"], ["hue", "a colour itself, like blue"], ["shade", "a darker version of a colour"]], "17": [["dress code", "rules about what to wear"], ["black tie", "a formal dress code with a dinner jacket or evening dress"], ["business casual", "smart clothes for work, but not a suit"], ["smart casual", "neat but relaxed clothes"]], "18": [["heels", "the high part at the back of a shoe"], ["cover", "the front page of a magazine"], ["gender-neutral", "for men and women"], ["comfort", "the feeling of being relaxed"]], "19": [["drop", "a small release of new products"], ["hype", "a lot of excitement about something"], ["resellers", "people who buy and sell again for more money"], ["collaboration", "a product made by two brands together"]], "20": [["apprentice", "a young person who learns a job from an expert"], ["tailoring", "the skill of making clothes that fit well"], ["retrospective", "an exhibition of all of an artist's work"], ["drama", "strong feelings and excitement, like theatre"]], "21": [["capsule wardrobe", "a small group of clothes that go together"], ["interchangeable", "can be swapped with each other"], ["versatile", "useful in many ways"]], "22": [["Y2K", "the style of the late 1990s and early 2000s"], ["revived", "brought back again"], ["on-trend", "fashionable now"], ["micro-trend", "a trend that lasts a very short time"]], "23": [["turning point", "a moment when things change"], ["regularly", "often, again and again"], ["critics", "people who give opinions about things"], ["fashion houses", "famous companies that make luxury clothes"]]}, EM={"Runway": "👠", "Icon": "🖤", "Denim": "👖", "Couture": "👗", "Sixties": "🪩", "Museum": "🏛️", "Sneakers": "👟", "Waste": "♻️", "Factory": "🏭", "Activism": "📣", "Material": "🍄", "Slow": "🧵", "Tokyo": "🗼", "Punk": "🎸", "Luxury": "👜", "Colour": "🎨", "Dress code": "🤵", "Gender": "⚧️", "Hype": "🔥", "Genius": "✂️", "Wardrobe": "🧥", "Trend": "📈", "Cover": "📰", "Editor": "✍️"};
X.doors.forEach(function(d){ d.emoji=EM[d.tag]||'';
  var m=MT[d.n]; if(!m) return;
  var t={t:'match',title:'Match the word and the meaning',pairs:m,ru:'Соедините слово и его значение.'};
  var qi=-1; d.tasks.forEach(function(x,i){ if(x.t==='quest') qi=i; });
  d.tasks.splice(qi>-1?qi:d.tasks.length-1,0,t);
});})();

window.DROP = window.DROP || {};
window.DROP.A2 = { rate: 0.95, doors: X.doors };
})();
