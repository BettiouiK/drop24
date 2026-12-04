(function () {
var Q = function (q, o, a) { return { q: q, o: o, a: a }; };
var gap = function (bank, lines, a, title) { return { t: 'gap', title: title || 'Words in context', bank: bank, lines: lines, a: a }; };
var mcq = function (qs, title) { return { t: 'mcq', title: title || 'Language focus', qs: qs }; };
var tf = function (qs) { return { t: 'tf', title: 'True, false or not given?', qs: qs.map(function (q) { return { q: q[0], a: q[1] }; }) }; };
var match = function (pairs, title) { return { t: 'match', title: title || 'Match', pairs: pairs }; };
var order = function (qs, title) { return { t: 'order', title: title || 'Build the sentence', qs: qs }; };
var type = function (qs, title) { return { t: 'type', title: title || 'Type the word', qs: qs.map(function (q) { return { q: q[0], a: q[1] }; }) }; };
var quest = function (prompt) { return { t: 'quest', title: 'Go to the original', prompt: prompt, min: 8, ph: 'One new fact, in your own words…' }; };
var write = function (prompt, min, check, model) { return { t: 'write', title: 'Your turn', prompt: prompt, min: min, check: check, model: model }; };
var S = function (type, name, url) { return { type: type, name: name, url: url }; };
var doors = [];
var D = function (o) { o.n = doors.length + 1; doors.push(o); };

D({
  tag: 'Runway', title: 'Four cities, one season', kicker: 'Who decides what you will wear next year?',
  text: [
    'Four cities set the rhythm of the fashion year: New York, London, Milan and Paris. Twice a year, designers show their **collections** on the **runway**. Spring and summer looks appear in the autumn, and autumn and winter looks in the spring, so that **buyers** and journalists can decide what the shops will sell months later.',
    'New York Fashion Week began on 19 July 1943. With Paris cut off by the Second World War, American buyers needed somewhere else to see new clothes. A show often lasts only about ten minutes, yet it can take many months to prepare, and who sits in the **front row** is almost as important as what walks down the runway.'
  ],
  src: S('Encyclopedia', 'Wikipedia: Fashion week', 'https://en.wikipedia.org/wiki/Fashion_week'),
  tasks: [
    gap(['runway', 'collection', 'buyers', 'front row', 'preview', 'season', 'trend'], [
      'Models walk down the ___ to show the new clothes.',
      'A ___ is a group of garments that a designer shows together.',
      'Shop ___ attend fashion weeks to choose what to sell.',
      'Celebrity guests sit in the ___ and get photographed.',
      'A show is a ___ of clothes you can only buy months later.'
    ], ['runway', 'collection', 'buyers', 'front row', 'preview']),
    tf([
      ['The four main fashion weeks take place in New York, London, Milan and Paris.', 'T'],
      ['New York Fashion Week started during the Second World War.', 'T'],
      ['In 1943, American buyers needed an alternative to Paris.', 'T'],
      ['Most shows take place in the evening.', 'NG']
    ]),
    order(['Spring collections are usually shown in the previous autumn.', 'The show took months to prepare, yet it lasted only ten minutes.', 'Whoever sits in the front row gets photographed.']),
    quest('Open the page. Find one fact about fashion weeks that is not in our text.'),
    write('Which of the four cities would you visit for a fashion week, and why? Use at least two words from this door.', 40,
      ['I used at least two words from the door.', 'I gave a reason with **because**, **since** or **as**.'],
      'I would choose London. It is the city where young designers can still surprise people, and the shows are often less formal than in Paris. Since I love street style, I would walk around the venues and watch what the guests wear. As a buyer, I would also look for small brands before they become famous.')
  ]
});

D({
  tag: 'Icon', title: 'The dress that stayed quiet', kicker: 'How black stopped meaning sadness and started meaning chic.',
  text: [
    'In October 1926, American Vogue showed a plain black dress by Coco Chanel and called it "Chanel\'s Ford", comparing it to the cheap, popular Model T car. Until then, plain black clothing had mostly been linked with **mourning** and with servants, not with high fashion.',
    'Chanel used soft **jersey** and **cuts** borrowed from menswear, and she ran her own Paris showroom as an independent businesswoman. Black suited the mood after the First World War and the Spanish flu, and she dressed it up with **accessories** such as fake pearls, a fabric camellia or a cloche hat. Unlike Henry Ford, though, Chanel did not sell one identical model: her house showed several different dresses.'
  ],
  src: S('Smithsonian Magazine', 'Why Coco Chanel created the little black dress', 'https://www.smithsonianmag.com/smart-news/why-coco-chanel-created-lbd-180965024/'),
  tasks: [
    gap(['mourning', 'jersey', 'cuts', 'accessories', 'timeless', 'understated'], [
      'For a long time, black was the colour of ___, not of fashion.',
      'Chanel liked ___, a soft fabric that moves easily.',
      'She borrowed ___ from men\'s clothes to make dresses simple.',
      'Pearls and hats are ___ that change the look of a dress.',
      'An ___ outfit is elegant without trying to impress.'
    ], ['mourning', 'jersey', 'cuts', 'accessories', 'understated']),
    tf([
      ['Vogue compared the dress to a car.', 'T'],
      ['Before the 1920s, black was a popular colour for elegant clothes.', 'F'],
      ['Chanel\'s house showed only one identical black dress.', 'F'],
      ['The dress was very cheap to buy.', 'NG']
    ]),
    match([['mourning', 'a period of sadness after someone\'s death'], ['jersey', 'a soft, stretchy fabric'], ['cloche hat', 'a close-fitting, bell-shaped hat'], ['staple', 'something you always need in your wardrobe'], ['independent', 'running your own business']]),
    quest('Open the article. Find one reason why black suited the mood of the 1920s, or one detail about how Chanel styled the dress.'),
    write('Which piece in your wardrobe could you wear anywhere? Describe it and say why it works.', 40,
      ['I described the piece (colour, material, shape).', 'I used one word from this door (e.g. **timeless**, **understated**).'],
      'My piece is a dark grey wool jacket. It is simple, well cut and not too formal, so I can wear it to class, to a restaurant or to a job interview. I like it because it looks understated, but it still makes me feel confident.')
  ]
});

D({
  tag: 'Denim', title: 'Rivets changed everything', kicker: 'Work trousers for miners that conquered the world.',
  text: [
    'In 1871, Jacob Davis, a tailor in Reno, Nevada, made work trousers for miners, but they kept tearing under heavy use. His solution was to add metal **rivets** at the stress points. The trousers became popular with workers, but Davis could not afford the patent.',
    'He turned to Levi Strauss, a German-born merchant with a dry goods store in San Francisco. On 20 May 1873 the two men received the patent. The trousers were first advertised as "waist overalls", because workers often wore them over other clothes. By the 1890s the design was settled and got a **lot number**: 501. Apart from extra pockets and belt loops, it has hardly changed in 150 years.'
  ],
  src: S('Smithsonian Magazine', 'After 150 years, Levi\'s 501 blue jeans are still kicking', 'https://www.smithsonianmag.com/smart-news/levis-jeans-150-years-180982241/'),
  tasks: [
    gap(['rivets', 'patent', 'miners', 'stress points', 'merchant', 'overalls'], [
      'Davis added metal ___ to make the trousers stronger.',
      'He could not pay for the ___ that protected his idea.',
      'Strauss was a ___ who sold goods in San Francisco.',
      'The first customers were ___ who worked underground.',
      'Rivets were placed at the ___, where fabric tears first.'
    ], ['rivets', 'patent', 'merchant', 'miners', 'stress points']),
    mcq([
      Q('Why did Davis need Levi Strauss?', ['He needed a tailor.', 'He needed money for the patent.', 'He needed a store in Reno.'], 1),
      Q('The first jeans were advertised as…', ['"lot 501"', '"blue jeans"', '"waist overalls"'], 2),
      Q('Since the 1890s the design…', ['has changed completely', 'has hardly changed', 'has been replaced'], 1)
    ], 'Check you got it'),
    mcq([
      Q('Miners\' trousers kept ___.', ['tear', 'tearing', 'to tear'], 1),
      Q('The patent ___ to both men on 20 May 1873.', ['was granted', 'has granted', 'granting'], 0),
      Q('Davis suggested that Strauss ___ the money.', ['provides', 'provide', 'providing'], 1)
    ], 'Language focus'),
    quest('Open the article. Find one thing about the 501 or about Davis that is not in our text.'),
    write('Is there a piece of clothing you own that is older than you are? Or one you would like to keep for twenty years? Tell the story.', 40,
      ['I used the past simple for the story.', 'I said why this piece matters to me.'],
      'I still wear my grandfather\'s denim jacket. He bought it in the 1980s, and it has been repaired twice. It does not look new, but that is exactly why I love it: every mark has a story. I would like to keep it for another twenty years.')
  ]
});

D({
  tag: 'Couture', title: 'The New Look', kicker: 'A collection so shocking that governments got involved.',
  text: [
    'Christian Dior opened his couture house on 12 February 1947 and became an overnight sensation. His collection was the opposite of lean, boxy wartime fashion: sloping shoulders, a full bust, a **cinched** waist and long, full skirts. Carmel Snow, the editor of American Harper\'s Bazaar, **christened** it the "New Look" on the spot.',
    'Not everyone was pleased. In Britain, where cloth was still **rationed**, the amount of fabric in a New Look dress caused outrage, and the Board of Trade at first condemned the style. Yet the collection had been shown privately to royals at the French Embassy in London, and the look became hugely popular once Princess Margaret **adopted** it. The New Look was unstoppable.'
  ],
  src: S('Victoria and Albert Museum', 'The golden age of couture', 'https://www.vam.ac.uk/articles/the-golden-age-of-couture'),
  tasks: [
    match([['condemn', 'say that something is very bad'], ['christen', 'give something a name'], ['adopt', 'start to use or wear something'], ['cinched', 'pulled in tightly'], ['rationed', 'limited by the government']], 'Verbs and adjectives'),
    tf([
      ['Dior opened his house in 1947.', 'T'],
      ['The British Board of Trade welcomed the New Look at first.', 'F'],
      ['Princess Margaret helped make the style popular.', 'T'],
      ['Dior\'s collection was the most expensive of the decade.', 'NG']
    ]),
    gap(['sensation', 'wartime', 'outrage', 'unstoppable', 'sloping'], [
      'The collection was an overnight ___.',
      'Dior\'s clothes were the opposite of lean ___ fashion.',
      'The amount of fabric caused ___ in London.',
      'In the end, the trend was ___.',
      'The jackets had soft, ___ shoulders.'
    ], ['sensation', 'wartime', 'outrage', 'unstoppable', 'sloping']),
    quest('Open the V&A page. Find one more detail about fashion in the ten years after 1947.'),
    write('Should a government ever limit how much people can spend on, or use for, clothes? Give your opinion with a reason.', 50,
      ['I gave a clear opinion.', 'I used one linker (**however**, **on the other hand**, **in contrast**).'],
      'In peacetime I think people should decide for themselves. However, in a crisis I can understand limits, because materials and workers are needed for more important things. On the other hand, a rule that tells women how long a skirt may be seems unfair to me.')
  ]
});

D({
  tag: 'Sixties', title: 'The miniskirt myth', kicker: 'Who really invented it? Not who you think.',
  text: [
    'Mary Quant is often **credited with** inventing the miniskirt, the most era-defining look of the 1960s. In fact, the V&A explains, hemlines went up gradually. What Quant did was **popularise** the style. Her Chelsea boutique, Bazaar, was on the King\'s Road, and she said the girls there kept asking for "shorter, shorter".',
    'The skirt was named after the Mini car, not after its length. It caused outrage at first, but a **hemline** that rose with a new generation became a symbol of freedom. When Quant received an OBE in 1966, she wore a miniskirt to collect it. Today, whether she invented it is **disputed**; that she made it famous is not.'
  ],
  src: S('Victoria and Albert Museum', 'The miniskirt myth', 'https://www.vam.ac.uk/articles/the-miniskirt-myth'),
  tasks: [
    gap(['credited', 'popularised', 'hemline', 'disputed', 'boutique'], [
      'Quant is ___ with inventing the miniskirt.',
      'She ___ the style rather than creating it from nothing.',
      'The ___ moved higher year after year.',
      'Her small shop, or ___, was on the King\'s Road.',
      'Historians say the claim is ___.'
    ], ['credited', 'popularised', 'hemline', 'boutique', 'disputed']),
    tf([
      ['The V&A says the miniskirt appeared suddenly in a single year.', 'F'],
      ['The skirt was named after the Mini car.', 'T'],
      ['Quant wore a miniskirt to collect her OBE.', 'T'],
      ['Her boutique also sold shoes.', 'NG']
    ]),
    order(['Quant is often credited with inventing the miniskirt.', 'The claim that she invented it is disputed.', 'Hemlines went up gradually during the early sixties.']),
    quest('Open the V&A article. Find one fact about hemlines or about Quant\'s dresses that is not in our text.'),
    write('Is a trend ever really invented by one person? Give an example from fashion, music or social media.', 50,
      ['I gave an example.', 'I used **credited with** or **popularised** correctly.'],
      'I do not think so. Usually many people try the same idea, and one person is credited with it because they made it famous. For example, a streamer may be credited with a style that teenagers had already been wearing for months.')
  ]
});

D({
  tag: 'Museum', title: 'Fashion\'s biggest night', kicker: 'The Met Gala, and the museum behind it.',
  text: [
    'The Costume Institute began in 1937 as an independent museum, the Museum of Costume Art. It joined the Metropolitan Museum of Art in 1946 and became a **curatorial** department in 1959. Today it holds more than 33,000 objects, covering about seven centuries of clothing and accessories.',
    'The Met Gala, officially the Costume Institute Benefit, takes place on the first Monday in May and marks the opening of the spring **exhibition**. The publicist Eleanor Lambert introduced it in 1948 as a midnight supper. It is still the department\'s main source of money for exhibitions, publications and new **acquisitions**. In May 2014 the redesigned galleries reopened as the Anna Wintour Costume Center.'
  ],
  src: S('The Metropolitan Museum of Art', 'The Costume Institute', 'https://www.metmuseum.org/about-the-met/collection-areas/the-costume-institute'),
  tasks: [
    gap(['curatorial', 'exhibition', 'acquisitions', 'benefit', 'collection', 'fundraiser'], [
      'The Costume Institute became a ___ department in 1959.',
      'The Gala marks the opening of the spring ___.',
      'The money buys new ___ for the museum.',
      'The official name is the Costume Institute ___.',
      'The museum owns a huge ___ of garments.'
    ], ['curatorial', 'exhibition', 'acquisitions', 'benefit', 'collection']),
    mcq([
      Q('When is the Met Gala held?', ['on the last Friday in April', 'on the first Monday in May', 'every December'], 1),
      Q('Who introduced the first event, and how?', ['Anna Wintour, as a parade', 'Eleanor Lambert, as a midnight supper', 'a museum guard, as a party'], 1),
      Q('What does the Gala mainly pay for?', ['the department\'s work', 'free tickets for students', 'new buildings only'], 0)
    ], 'Check you got it'),
    mcq([
      Q('The Costume Institute began ___ 1937.', ['in', 'on', 'at'], 0),
      Q('The Gala is held ___ the first Monday in May.', ['in', 'on', 'at'], 1),
      Q('The first supper was served ___ midnight.', ['in', 'on', 'at'], 2)
    ], 'Language focus: prepositions of time'),
    quest('Open the Met page. Find one fact about the Costume Institute\'s collection or its history that is not in our text.'),
    write('Invent a theme for next year\'s Met exhibition. Give it a title and explain what visitors would see.', 50,
      ['I wrote a title.', 'I explained what visitors would see, using **would**.'],
      'Title: "Clothes That Last". Visitors would see garments that are more than a hundred years old next to jeans and coats that people have repaired many times. There would be a room where you could watch tailors at work. The aim would be to show that the best fashion is the one we keep.')
  ]
});

D({
  tag: 'Sneakers', title: 'From court to catwalk', kicker: 'How a basketball shoe became a status symbol.',
  text: [
    'Most sneakerheads trace their subculture back to the **athlete-endorsed** shoes of the late 1970s and early 1980s. Michael Jordan\'s relationship with Nike began in his rookie season, 1984, and the Air Jordan 1 went on sale in April 1985 for about $65. The bet paid off: as Jordan became one of the greatest players ever, the shoe\'s **popularity** soared.',
    'Tinker Hatfield started at Nike as a corporate architect, designing offices and showrooms. In 1985 he switched to sneakers, and his design for the Air Jordan III convinced Jordan to stay with the brand. Meanwhile, hip-hop artists such as Run-DMC took trainers from the court to the street. Rare pairs became **status symbols**, and a whole culture of collecting and trading grew around them.'
  ],
  src: S('National Geographic', 'How sneaker culture took over the world', 'https://www.nationalgeographic.com/culture/article/sneaker-culture-sneakerheads-air-jordans-history-expression'),
  tasks: [
    type([
      ['(endorse) Athlete ___ deals can be worth millions.', ['endorsement', 'endorsements']],
      ['(collect) Rare pairs interest serious ___.', ['collectors']],
      ['(popular) The shoe\'s ___ grew quickly.', ['popularity']],
      ['(design) Hatfield moved from buildings to shoes and became a famous ___.', ['designer']],
      ['(limit) A ___ edition is made in small numbers.', ['limited']]
    ], 'Word formation'),
    tf([
      ['Jordan started working with Nike in 1984.', 'T'],
      ['Tinker Hatfield began his career designing sneakers.', 'F'],
      ['His Air Jordan III design helped keep Jordan at Nike.', 'T'],
      ['The Air Jordan 1 sold out in one day.', 'NG']
    ]),
    gap(['sneakerhead', 'rookie', 'status symbol', 'subculture', 'brand'], [
      'A ___ collects and trades trainers.',
      'In his ___ season, Jordan was new to the NBA.',
      'A rare pair of shoes can be a ___.',
      'Collecting sneakers is a ___ with its own rules.',
      'Nike is a sports ___.'
    ], ['sneakerhead', 'rookie', 'status symbol', 'subculture', 'brand']),
    quest('Open the article. Find one fact about sneaker collecting or hip-hop that is not in our text.'),
    write('Do shoes say something about a person? Describe the trainers you wear most and what they say about you.', 50,
      ['I described the shoes.', 'I used a word from this door correctly.'],
      'I wear plain white trainers almost every day. They are comfortable and go with everything, so I do not have to think about my outfit. I suppose they say that I like things simple, but the truth is that I just hate shopping for shoes.')
  ]
});

D({
  tag: 'Waste', title: 'Chasing the cheapest needle', kicker: 'Why a T-shirt can cost less than lunch.',
  text: [
    'Fashion journalist Lauren Bravo explained on BBC Radio 4 that clothes are far cheaper today than in our parents\' days. A lot of production was **outsourced** to developing countries, and companies keep chasing "the cheapest needle" in the world. The industry is always looking for a supplier who can make clothes more cheaply than the competition, so prices keep falling.',
    'The British Council estimates that we wear fast-fashion items fewer than five times in total, and keep them for only about 35 days before throwing them away. A news report adds that four million tonnes of clothing end up in the bin in Europe every year, and less than one per cent of it is recycled. No wonder some people have started to buy **second-hand** and to **mend** what they own.'
  ],
  src: S('British Council', 'Fast fashion: student worksheet', 'https://www.teachingenglish.org.uk/sites/teacheng/files/2024-01/Fast_fashion_student_worksheet.pdf'),
  src2: S('BBC Learning English', '6 Minute English: search for "Could you give up fast fashion?"', 'https://www.youtube.com/results?search_query=BBC+6+Minute+English+Could+you+give+up+fast+fashion'),
  tasks: [
    match([['fashion victim', 'someone who follows every new trend'], ['on-trend', 'following the latest fashion'], ['undercut', 'sell at a lower price than a rival'], ['landfill', 'a place where rubbish is buried'], ['disposable', 'made to be thrown away after use']], 'BBC vocabulary'),
    gap(['outsourced', 'cheapest', 'second-hand', 'mend', 'wasteful', 'supplier'], [
      'Much of the production was ___ to other countries.',
      'Companies look for the ___ needle in the world.',
      'Some people only buy ___ clothes now.',
      'Instead of throwing it away, you can ___ a torn shirt.',
      'Wearing a dress once is ___.'
    ], ['outsourced', 'cheapest', 'second-hand', 'mend', 'wasteful']),
    tf([
      ['Lauren Bravo says clothes cost more than they used to.', 'F'],
      ['Fast-fashion items are worn fewer than five times in total, on average.', 'T'],
      ['Most clothing thrown away in Europe is recycled.', 'F'],
      ['Bravo works for a fashion brand.', 'NG']
    ]),
    quest('Listen to or read the BBC 6 Minute English programme (second link). Write one new word or phrase you want to remember, and use it in a sentence.'),
    write('How long do you keep a T-shirt? What would make you wear your clothes for longer?', 50,
      ['I answered both questions.', 'I used one new word from this door.'],
      'I keep a T-shirt until it has holes, which is usually three or four years. I would wear things longer if shops sold better quality, because cheap shirts lose their shape after a few washes. I could also learn to mend, which is probably more useful than buying new things.')
  ]
});

D({
  tag: 'Factory', title: 'Rana Plaza', kicker: 'The day the fashion world looked at its supply chain.',
  text: [
    'On 24 April 2013, an eight-storey building called Rana Plaza collapsed in Savar, near Dhaka in Bangladesh. It housed several garment factories. More than 1,100 people died and around 2,500 were injured, most of them women. It remains the worst industrial accident in the history of the clothing industry.',
    'The day before, a TV channel had shown cracks in the walls, and workers had complained about them, but they were told to go back inside. The disaster showed how little people knew about who made their clothes and under what conditions. It led to the Accord on Fire and Building Safety in Bangladesh, signed by trade unions and global brands, and it started a movement called Fashion Revolution. Many people argue that brands are still not **accountable** enough for their **supply chains**.'
  ],
  src: S('EU Textiles Ecosystem Platform', 'The Rana Plaza collapse: 12 years later', 'https://transition-pathways.europa.eu/textiles/articles/rana-plaza-collapse-12-years-later'),
  tasks: [
    gap(['supply chain', 'accountable', 'collapsed', 'garment', 'safety', 'compensation'], [
      'A ___ factory makes clothes.',
      'The building ___ on 24 April 2013.',
      'The Accord was signed to improve fire and building ___.',
      'Brands should be ___ for what happens in their factories.',
      'A ___ is the whole route from raw material to the shop.'
    ], ['garment', 'collapsed', 'safety', 'accountable', 'supply chain']),
    tf([
      ['Rana Plaza was in Bangladesh.', 'T'],
      ['Nobody had noticed any problem before the collapse.', 'F'],
      ['The disaster led to an agreement on fire and building safety.', 'T'],
      ['All the brands paid compensation within a year.', 'NG']
    ]),
    mcq([
      Q('"It remains the worst industrial accident" means…', ['it was the worst, and still is', 'it was the worst, but is forgotten', 'it may become the worst'], 0),
      Q('Workers were told to go back inside. This is…', ['an active sentence', 'a passive structure (were told)', 'a question'], 1),
      Q('Which sentence is correct?', ['Brands should have checked the factories.', 'Brands should have check the factories.', 'Brands should to check the factories.'], 0)
    ], 'Language focus'),
    quest('Open the EU article. Find one thing that has changed since 2013, or one thing that has not.'),
    write('Who should be responsible for safety in factories: governments, brands or consumers? Give your opinion and one reason.', 50,
      ['I named who is responsible.', 'I gave a reason and used **should** or **ought to**.'],
      'I think brands carry most of the responsibility, because they choose the factory and decide the price. Governments should check the rules, and consumers should ask questions, but a company that earns millions ought to know exactly where its clothes are made.')
  ]
});

D({
  tag: 'Activism', title: 'Who made my clothes?', kicker: 'One question, asked by millions.',
  text: [
    'Fashion Revolution was founded by Carry Somers and Orsola de Castro after Rana Plaza. Every year, around 24 April, it runs Fashion Revolution Week. Consumers are asked to take a picture of the label inside their clothes, tag the brand on social media and ask a simple question: "Who made my clothes?"',
    'The movement also publishes the Fashion Transparency Index, which ranks 100 of the largest fashion companies on their policies, **traceability** and governance. The aim is to open the door and let people look through. As de Castro said, if another disaster like Rana Plaza happened, we would know exactly which brands were producing at the factory.'
  ],
  src: S('Glossy', 'Four years on, Rana Plaza anniversary shows how far the industry still has to go', 'https://www.glossy.co/fashion/four-years-on-rana-plaza-anniversary-shows-how-far-the-industry-still-has-to-go'),
  tasks: [
    gap(['traceability', 'transparency', 'campaign', 'label', 'rank', 'tag'], [
      'Look at the ___ inside your jumper to see where it was made.',
      '___ means being open about how things are done.',
      'The index will ___ 100 big companies.',
      '___ lets you follow a product back to the factory.',
      'Consumers ___ brands on social media.'
    ], ['label', 'transparency', 'rank', 'traceability', 'tag']),
    mcq([
      Q('Which is the correct indirect question?', ['Could you tell me who made this shirt?', 'Could you tell me who did make this shirt?', 'Could you tell me who this shirt made?'], 0),
      Q('"I wonder ___ the workers are paid."', ['how much', 'how much are', 'how much do'], 0),
      Q('"Do you know ___?"', ['where was it made', 'where it was made', 'where did it make'], 1)
    ], 'Language focus: indirect questions'),
    tf([
      ['Fashion Revolution began as a reaction to Rana Plaza.', 'T'],
      ['The Transparency Index ranks 100 of the largest fashion companies.', 'T'],
      ['Fashion Revolution Week takes place in December.', 'F'],
      ['Only small brands take part in the campaign.', 'NG']
    ]),
    quest('Open the Glossy article. Find one thing the report says about brands in that year.'),
    write('Choose a piece of clothing you own. Write three questions you would ask the person who made it.', 40,
      ['I wrote at least three questions.', 'I used polite indirect questions (**I would like to know…**, **Could you tell me…**).'],
      'I would like to know how long it took to sew my jacket. Could you tell me whether you were paid fairly for it? I also wonder if you ever see the shops where it is sold.')
  ]
});

D({
  tag: 'Material', title: 'Leather from mushrooms', kicker: 'What if your next bag was grown, not made?',
  text: [
    'Mycelium is the root structure of a mushroom. Grown on sawdust or farm waste, it forms a thick mat that can be treated to look and feel like leather. The company MycoWorks makes a material called Fine Mycelium, which it grows to order in trays, so it can produce large pieces without seams. Supporters call it carbon-neutral and **cruelty-free**.',
    'In March 2021, Hermès showed a version of its Victoria bag made from this material, and Stella McCartney has also shown clothes made from mycelium. Critics point out a problem, though: for now it is mainly a **luxury** fabric, so it cannot yet replace the cheaper synthetic leathers that most people buy. If prices fell, it **could** change the industry.'
  ],
  src: S('Smithsonian Magazine', 'This mushroom-based leather could be the next sustainable fashion material', 'https://www.smithsonianmag.com/smart-news/this-mushroom-based-leather-could-be-the-next-sustainable-fashion-material-180979170/'),
  tasks: [
    gap(['mycelium', 'sustainable', 'cruelty-free', 'luxury', 'synthetic', 'seams'], [
      'The root structure of a mushroom is called ___.',
      'A ___ material does not harm animals.',
      'For now, mushroom leather is a ___ fabric.',
      '___ leathers are made from plastics.',
      'Large pieces can be made without ___.'
    ], ['mycelium', 'cruelty-free', 'luxury', 'synthetic', 'seams']),
    tf([
      ['MycoWorks grows its material in trays.', 'T'],
      ['Hermès showed a bag made from it in 2021.', 'T'],
      ['Mushroom leather is already cheaper than synthetic leather.', 'F'],
      ['Stella McCartney owns MycoWorks.', 'NG']
    ]),
    mcq([
      Q('If prices fell, mushroom leather ___ change the industry.', ['will', 'would', 'is going to'], 1),
      Q('If the material ___ cheaper, more brands would use it.', ['becomes', 'became', 'will become'], 1),
      Q('If mushroom leather had existed in 1980, we ___ so many plastic bags.', ['wouldn\'t have made', 'won\'t make', 'didn\'t make'], 0)
    ], 'Language focus: conditionals'),
    quest('Open the article. Find one criticism or one advantage of mushroom leather that is not in our text.'),
    write('Would you wear or carry something made from mushrooms? Give your reasons.', 50,
      ['I answered yes or no and gave reasons.', 'I used one conditional sentence (**If … would …**).'],
      'Yes, I would, as long as it looked good and lasted. If the price were reasonable, I would choose it over plastic leather. However, I would want to know exactly how it is made, because some "green" materials are only green in the advert.')
  ]
});

D({
  tag: 'Slow', title: 'Could you give it up?', kicker: 'Fewer clothes, better days.',
  text: [
    'In the BBC programme 6 Minute English, the presenters ask a simple question: could you give up fast fashion? The answer, according to the programme, is that it can mean buying **second-hand** or **vintage** clothes, **making do with** what you already own, and mending items instead of replacing them.',
    'There are other options too. You can **swap** clothes with friends, accept **hand-me-downs** from relatives, or **pledge** not to buy anything new for a month. None of this means giving up style. It means treating clothes as something to look after, not something to **throw away** after two wears. Often the hardest part is not the shopping; it is resisting the next sale.'
  ],
  src: S('BBC Learning English', '6 Minute English: search "Could you give up fast fashion?"', 'https://www.youtube.com/results?search_query=BBC+6+Minute+English+Could+you+give+up+fast+fashion'),
  tasks: [
    gap(['give up', 'make do with', 'throw away', 'wear out', 'hand down', 'run out of'], [
      'Could you ___ fast fashion for a year?',
      'I will ___ my old coat until I really need a new one.',
      'Don\'t ___ a shirt just because a button has come off.',
      'Heavy boots can ___ quickly if you walk a lot.',
      'My mum likes to ___ her jewellery to my sister.'
    ], ['give up', 'make do with', 'throw away', 'wear out', 'hand down']),
    match([['vintage', 'old, but valued for its style and quality'], ['second-hand', 'owned by someone else before'], ['hand-me-down', 'a piece of clothing passed to a younger person'], ['swap', 'exchange one thing for another'], ['pledge', 'promise seriously to do something']]),
    tf([
      ['Giving up fast fashion can include mending clothes.', 'T'],
      ['The programme says you must stop wearing fashionable clothes.', 'F'],
      ['A swap means exchanging clothes with other people.', 'T'],
      ['The presenters buy only second-hand clothes.', 'NG']
    ]),
    quest('Listen to or read the BBC programme (open the link). Write one phrase from it that you would like to use in conversation.'),
    write('Make a 30-day pledge: what will you buy less of, repair or swap? Say how you will do it.', 50,
      ['I made a clear promise (**I will**, **I am going to**).', 'I said how I will do it.'],
      'For the next thirty days I will not buy any new tops. If something tears, I will mend it, and I am going to swap two jackets with my cousin. Every time I want to shop, I will wait for 48 hours to see whether I still want the item.')
  ]
});

D({
  tag: 'Tokyo', title: 'Harajuku: the street as a stage', kicker: 'Where kawaii became a global word.',
  text: [
    'Harajuku is a district of Tokyo and one of Japan\'s leading areas for youth fashion. It is often called the birthplace of the **kawaii**, or "cute", style, and Takeshita Street is the part most visitors know. On Sundays, young people used to gather there to meet friends, show off outfits and be photographed.',
    'In the 1990s the photographer Shoichi Aoki began to **document** the scene in a magazine called FRUiTS, which helped the styles reach the rest of the world. In 2004 the American singer Gwen Stefani brought Harajuku-inspired looks to a mainstream audience. Harajuku fashion has no single look: it mixes many **aesthetics** and challenges the idea that clothes must follow rules.'
  ],
  src: S('Web Japan (Ministry of Foreign Affairs)', 'Harajuku fashion: the birthplace of kawaii', 'https://web-japan.org/trends/11_fashion/fas130819.html'),
  tasks: [
    gap(['district', 'kawaii', 'document', 'aesthetic', 'mainstream', 'subculture'], [
      'Harajuku is a ___ of Tokyo.',
      'The word ___ means "cute".',
      'Aoki began to ___ street style with his camera.',
      'Each look has its own ___, or visual style.',
      'Gwen Stefani brought it to a ___ audience.'
    ], ['district', 'kawaii', 'document', 'aesthetic', 'mainstream']),
    mcq([
      Q('Which sentence is correct?', ['Harajuku, that is in Tokyo, is famous for fashion.', 'Harajuku, which is in Tokyo, is famous for fashion.', 'Harajuku, who is in Tokyo, is famous for fashion.'], 1),
      Q('"The magazine ___ documented the scene was called FRUiTS."', ['who', 'which', 'what'], 1),
      Q('"The photographer ___ photos made Harajuku famous is Shoichi Aoki."', ['whose', 'who', 'which'], 0)
    ], 'Language focus: relative clauses'),
    tf([
      ['Harajuku is described as the birthplace of kawaii.', 'T'],
      ['Aoki started his magazine in the 1970s.', 'F'],
      ['Gwen Stefani used Harajuku style in 2004.', 'T'],
      ['Takeshita Street is closed to visitors.', 'NG']
    ]),
    quest('Open the Web Japan page. Find one description of kawaii style that is not in our text.'),
    write('Describe a street, market or district in your city where people show their style.', 50,
      ['I described the place.', 'I used at least one relative clause (**which**, **where**, **who**).'],
      'There is a small street near the university where students go on Fridays. It has second-hand shops, which sell coats and jeans for very little money. People there dress in all kinds of ways, and nobody looks at you strangely, which is why I like it.')
  ]
});

D({
  tag: 'Punk', title: 'Westwood and the shop on King\'s Road', kicker: 'One address, four names, one revolution.',
  text: [
    'Vivienne Westwood (1941–2022) and Malcolm McLaren ran a boutique on London\'s King\'s Road that changed its name again and again. It opened as Let It Rock in 1971 and in 1972 became Too Fast To Live Too Young To Die. In 1974 it was redesigned and reopened as Sex, and in 1976 it became Seditionaries.',
    'McLaren managed the Sex Pistols, and the band wore Westwood\'s designs, which helped to define the punk look: torn T-shirts, safety pins, **slogans** and bondage trousers. Westwood later became a respected designer and a political voice, but the shop shows how fashion can **provoke** as well as please. It also shows that a look often starts in a small place, with a few people who do not care about **conventions**.'
  ],
  src: S('Encyclopedia', 'Wikipedia: Vivienne Westwood', 'https://en.wikipedia.org/wiki/Vivienne_Westwood'),
  tasks: [
    match([['1971', 'Let It Rock'], ['1972', 'Too Fast To Live Too Young To Die'], ['1974', 'Sex'], ['1976', 'Seditionaries']], 'Which name when?'),
    gap(['slogans', 'provoke', 'conventions', 'boutique', 'redesigned', 'respected'], [
      'Punk T-shirts often carried political ___.',
      'Some designers want to ___ people, not just please them.',
      'Punks ignored the ___ of polite society.',
      'In 1974 the shop was ___ and renamed.',
      'Later, Westwood became a ___ designer.'
    ], ['slogans', 'provoke', 'conventions', 'redesigned', 'respected']),
    tf([
      ['Westwood and McLaren ran a shop on King\'s Road.', 'T'],
      ['The shop kept the same name all its life.', 'F'],
      ['The Sex Pistols wore clothes designed by Westwood.', 'T'],
      ['Westwood invented safety pins.', 'NG']
    ]),
    quest('Open the page. Find one fact about Westwood\'s later career that is not in our text.'),
    write('Can clothes be a form of protest? Give an example you know or imagine one.', 50,
      ['I gave an example.', 'I used a linker such as **for instance** or **in other words**.'],
      'Yes, they can. For instance, a T-shirt with a political slogan tells everyone what you believe before you say a word. In other words, clothing is a quiet way of speaking in public, especially when you cannot speak loudly.')
  ]
});

D({
  tag: 'Luxury', title: 'The bag with a waiting list', kicker: 'A chance meeting, a sketch, a legend.',
  text: [
    'Hermès created the Birkin bag in 1984 and named it after the actress Jane Birkin, who had a chance meeting with Jean-Louis Dumas, then head of Hermès. According to the story, Dumas sketched a soft, roomy bag during the meeting and promised to make it.',
    'Today it is one of the most famous **status symbols** in the world. In 2020 a Birkin 25 started at US$11,400, and some bags have sold for far more. For years the **waiting list** was reputed to last up to six years, although in 2010 Hermès said the list no longer existed. The mystery is part of the appeal: when something is hard to get, people want it more.'
  ],
  src: S('Encyclopedia', 'Wikipedia: Birkin bag', 'https://en.wikipedia.org/wiki/Birkin_bag'),
  tasks: [
    gap(['status symbol', 'waiting list', 'roomy', 'reputed', 'appeal', 'sketched'], [
      'A Birkin is a ___ for many collectors.',
      'People used to join a ___ to buy one.',
      'The bag is soft and ___, so you can carry a lot.',
      'The list was ___ to last six years.',
      'Rarity is part of its ___.'
    ], ['status symbol', 'waiting list', 'roomy', 'reputed', 'appeal']),
    mcq([
      Q('The meeting happened by chance. We can say Dumas…', ['must have planned it', 'can\'t have planned it', 'should have planned it'], 1),
      Q('The waiting list was long. Customers ___ very patient.', ['must have been', 'can\'t have been', 'needn\'t have been'], 0),
      Q('"Hermès said the list no longer existed." The list ___ (be) real.', ['might not have been', 'must be', 'has been'], 0)
    ], 'Language focus: speculation about the past'),
    tf([
      ['The Birkin was created in 1984.', 'T'],
      ['It was designed by Jane Birkin herself.', 'F'],
      ['A Birkin 25 started at US$11,400 in 2020.', 'T'],
      ['The bag is made of mushroom leather.', 'NG']
    ]),
    quest('Open the page. Find one fact about the bag that is not in our text.'),
    write('Why do people want things that are hard to get? Give two reasons and an example.', 50,
      ['I gave two reasons.', 'I gave an example.'],
      'First, a rare thing makes its owner feel special. Second, waiting makes the reward feel bigger. A good example is a sneaker release: because only a few pairs exist, people queue for hours, and the shoe becomes more valuable simply because many wanted it.')
  ]
});

D({
  tag: 'Colour', title: 'Colour of the year', kicker: 'Who decides what colour we all wear?',
  text: [
    'Every year the Pantone Color Institute names a Color of the Year. The choice is made at a closed meeting of representatives from colour-standards groups around the world. Pantone chose Mocha Mousse, a warm brown, for 2025, and for 2026 it picked Cloud Dancer, a soft white.',
    'Does a colour really tell designers what to make? Partly. The announcement gives brands a **cue**, and magazines, shops and packaging often follow. But colours also **reflect** the mood of the time: a calm, quiet shade suggests that people want a break from noise. In design language, a **hue** is the colour itself, a **shade** is a darker version, a **tint** is a lighter one, and a **muted** colour is soft rather than bright.'
  ],
  src: S('Encyclopedia', 'Wikipedia: Pantone', 'https://en.wikipedia.org/wiki/Pantone'),
  tasks: [
    match([['hue', 'the colour itself (red, blue…)'], ['shade', 'a darker version of a colour'], ['tint', 'a lighter version of a colour'], ['muted', 'soft, not bright'], ['vivid', 'very bright and strong']], 'Colour words'),
    gap(['cue', 'reflect', 'announcement', 'closed', 'representatives', 'soft'], [
      'The ___ of the colour of the year is made every year.',
      'A trend can give brands a ___ about what to make.',
      'The meeting is ___ to the public.',
      '___ of several countries take part in it.',
      'Colours often ___ the mood of the time.'
    ], ['announcement', 'cue', 'closed', 'representatives', 'reflect']),
    tf([
      ['The Pantone Color Institute chooses the Color of the Year.', 'T'],
      ['Mocha Mousse was chosen for 2025.', 'T'],
      ['Cloud Dancer is a bright orange.', 'F'],
      ['Everyone in fashion has to use the Color of the Year.', 'NG']
    ]),
    quest('Open the Wikipedia page. Find one other year, and the colour Pantone chose for it.'),
    write('Choose your own colour of the year. Explain what mood it shows and what you would make in this colour.', 50,
      ['I named a colour and described it (hue, shade, tint).', 'I explained the mood.'],
      'My colour is a deep forest green. It is a dark shade of green that feels calm and serious, which is what I want from the next year. I would make coats and notebooks in this colour, because they are things people use every day.')
  ]
});

D({
  tag: 'Dress code', title: 'What to wear to what', kicker: 'The invitation says "smart casual". Now what?',
  text: [
    'A **dress code** tells guests what to wear. At the top is **white tie**, for the most formal evenings: a tailcoat for men and a floor-length gown for women. **Black tie** is a step down, with a dinner jacket or an evening dress. **Business casual** means no suit, but a shirt, tidy trousers or a skirt, and proper shoes. **Smart casual** is looser: clean jeans may be fine, but trainers with holes are not.',
    'Many offices also have a "dress down" day, when staff may wear more relaxed clothes. The reason dress codes matter is that people make **snap judgements**: we form an impression of someone within seconds. A person who looks **scruffy** may seem careless, and someone in a suit at a beach party may feel **out of place**. That is not fair, but it is how most of us react.'
  ],
  src: S('BBC Learning English', '6 Minute English (programme archive)', 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english'),
  tasks: [
    gap(['dress code', 'black tie', 'dress down', 'snap judgements', 'scruffy', 'out of place'], [
      'The invitation includes a ___: formal evening wear.',
      'Offices sometimes let staff ___ on Fridays.',
      'We make ___ about people in a few seconds.',
      'A person with messy, dirty clothes looks ___.',
      'A suit on a beach could make you feel ___.'
    ], ['dress code', 'dress down', 'snap judgements', 'scruffy', 'out of place']),
    match([['white tie', 'the most formal dress code'], ['black tie', 'dinner jacket or evening dress'], ['business casual', 'no suit, but smart shirt and shoes'], ['smart casual', 'clean, neat, but relaxed']], 'Which code?'),
    mcq([
      Q('You are invited to a wedding: "black tie". You should wear…', ['a dinner jacket or evening dress', 'jeans and a clean shirt', 'sports clothes'], 0),
      Q('For a job interview at a bank, you had better…', ['dress smartly', 'wear whatever you want', 'wear a costume'], 0),
      Q('At a barbecue with friends, you ought ___ a suit.', ['to wear', 'wear', 'wearing'], 0)
    ], 'Advice with modal verbs'),
    quest('Open the BBC archive. Find a 6 Minute English programme about clothes or fashion. Write its title and one word you learned from it.'),
    write('A friend asks you what to wear to a job interview at a creative agency. Write your advice in an email.', 50,
      ['I gave at least two pieces of advice.', 'I used **should**, **ought to** or **had better**.'],
      'Hi Max, I think you should wear something smart but not boring. A clean shirt and dark trousers would be fine, and you had better avoid trainers. It is a creative agency, so a bright accessory might help you stand out. Good luck!')
  ]
});

D({
  tag: 'Gender', title: 'Who says clothes have a gender?', kicker: 'Heels, dresses and a famous cover.',
  text: [
    'Many things we call "women\'s fashion" were once worn by men. In seventeenth-century Europe, men wore high heels, wigs and silk, and the French king Louis XIV was famous for his red heels. The idea that skirts, bright colours or fine fabrics belong only to women is surprisingly recent.',
    'In December 2020, Harry Styles became the first man to appear alone on the cover of American Vogue. He wore a Gucci dress with a tuxedo jacket, in a photograph by Tyler Mitchell. Some critics called it brave; others said it was nothing new. What mattered is that a mainstream magazine treated it as normal. Today **gender-neutral** collections are common, and many young people say they choose clothes by **comfort** and **personality**, not by labels on the rack.'
  ],
  src: S('Vogue', 'Harry Styles cover story', 'https://www.vogue.com/article/harry-styles-cover-story'),
  tasks: [
    gap(['gender-neutral', 'mainstream', 'brave', 'recent', 'rack', 'personality'], [
      'A ___ collection is designed for everyone.',
      'A ___ magazine is read by a large general audience.',
      'Some critics called the cover ___.',
      'The idea that only women wear dresses is quite ___.',
      'Clothes hang on a ___ in the shop.'
    ], ['gender-neutral', 'mainstream', 'brave', 'recent', 'rack']),
    mcq([
      Q('Men ___ wear high heels in the 1600s.', ['used to', 'are used to', 'get used to'], 0),
      Q('When I was a child, I ___ wear whatever my brother had worn before me.', ['would', 'am going to', 'have'], 0),
      Q('I\'m not ___ to dressing up every day.', ['use', 'used', 'using'], 1)
    ], 'Language focus: used to / would'),
    tf([
      ['Louis XIV was known for red heels.', 'T'],
      ['Harry Styles appeared on a Vogue cover in 2020.', 'T'],
      ['Every critic loved the cover.', 'F'],
      ['Styles designed the dress himself.', 'NG']
    ]),
    quest('Open the Vogue article (it may ask you to accept cookies). Find one thing Styles says about clothes or about the shoot.'),
    write('Should shops separate "men\'s" and "women\'s" sections? Give your opinion and one counter-argument.', 60,
      ['I gave an opinion.', 'I mentioned the other side (**some people argue that…**).'],
      'I think shops should mix the sections or at least make them less strict. Clothes are easier to choose when they are organised by type, not by gender. Some people argue that separate sections save time, which is true; however, a clear label such as "jackets" would help just as much.')
  ]
});

D({
  tag: 'Hype', title: 'The Thursday drop', kicker: 'Why people queue for a T-shirt.',
  text: [
    'Supreme was founded by James Jebbia in April 1994, with a first shop on Lafayette Street in Lower Manhattan. The brand is credited with popularising the **drop** model: small batches of products released online and in stores, usually on a Thursday, from the current season\'s collection. When the stock is gone, it is gone.',
    'Scarcity creates **hype**: people queue for hours, and the same items appear online at much higher prices. In 2017 Supreme and Louis Vuitton released a **collaboration**, which showed that streetwear had moved from skate shops to luxury. Some experts worry that the system rewards **resellers** more than fans. Others argue that the idea of "limited" is only a clever way to sell more.'
  ],
  src: S('Encyclopedia', 'Wikipedia: Supreme (brand)', 'https://en.wikipedia.org/wiki/Supreme_(brand)'),
  tasks: [
    gap(['drop', 'hype', 'collaboration', 'resellers', 'scarcity', 'batch'], [
      'Fans wait for the weekly ___ of new items.',
      'The ___ around a limited release can be huge.',
      'A brand and a designer can produce a ___.',
      '___ buy products and sell them for more.',
      '___ makes people want things more.'
    ], ['drop', 'hype', 'collaboration', 'resellers', 'scarcity']),
    tf([
      ['Supreme was founded in 1994.', 'T'],
      ['Drops usually happen on Thursdays.', 'T'],
      ['Supreme and Louis Vuitton collaborated in 2017.', 'T'],
      ['All Supreme products are cheap.', 'NG']
    ]),
    mcq([
      Q('"Not only ___ queue for hours, but they also pay more online."', ['do fans', 'fans do', 'fans'], 0),
      Q('Hardly ___ the stock arrive when it sold out.', ['did', 'had', 'was'], 1),
      Q('Rarely ___ a brand control its image so well.', ['does', 'do', 'is'], 0)
    ], 'Language focus: inversion'),
    quest('Open the page. Find one other collaboration or one fact about the brand that is not in our text.'),
    write('Is it fair that resellers charge more than shops? Give your opinion with a reason.', 50,
      ['I gave an opinion.', 'I gave at least one reason.'],
      'I do not think it is fair. Resellers take the products fans really want, and then they make a profit without making anything. On the other hand, they only succeed because people are ready to pay, so brands should also release more stock.')
  ]
});

D({
  tag: 'Genius', title: 'Savile Row to the V&A', kicker: 'A tailor\'s apprentice who changed fashion.',
  text: [
    'Alexander McQueen (1969–2010) started as an **apprentice** on Savile Row, the street of London\'s best tailors. He spent two years making coats at Anderson & Sheppard before working briefly as a pattern cutter at Gieves & Hawkes. His **tailoring** skills stayed with him even in his wildest collections.',
    'From 1996 until March 2001 he was head designer at Givenchy in Paris. After his death, the Metropolitan Museum of Art in New York organised the exhibition Savage Beauty in 2011, and the V&A in London showed it from 14 March to 2 August 2015. A **retrospective** like this looks back at the whole career of an artist. McQueen\'s shows were famous for **drama**: some looked more like theatre than like fashion.'
  ],
  src: S('Encyclopedia', 'Wikipedia: Alexander McQueen', 'https://en.wikipedia.org/wiki/Alexander_McQueen'),
  tasks: [
    gap(['apprentice', 'tailoring', 'retrospective', 'drama', 'pattern cutter', 'head designer'], [
      'He began as an ___ in a tailor\'s workshop.',
      'Savile Row is famous for its ___.',
      'A ___ looks back at the whole career of an artist.',
      'His shows were full of ___, like theatre.',
      'At Givenchy he was the ___.'
    ], ['apprentice', 'tailoring', 'retrospective', 'drama', 'head designer']),
    mcq([
      Q('McQueen worked at Givenchy ___ 1996 ___ March 2001.', ['from … until', 'since … until', 'for … to'], 0),
      Q('He was an apprentice ___ two years.', ['for', 'since', 'during'], 0),
      Q('The V&A exhibition took place ___ 2015.', ['in', 'at', 'since'], 0),
      Q('He has been famous ___ his shows ever since the 1990s.', ['for', 'since', 'during'], 0)
    ], 'Language focus: for / since / from … until'),
    tf([
      ['McQueen began his career on Savile Row.', 'T'],
      ['He was head designer at Givenchy until 2001.', 'T'],
      ['The Met held Savage Beauty after his death.', 'T'],
      ['He designed uniforms for the Royal Family.', 'NG']
    ]),
    quest('Open the page. Find one fact about a collection or show that is not in our text.'),
    write('Is fashion art? Give your opinion and one example of a piece or show that supports it.', 60,
      ['I gave an opinion.', 'I used an example and a linker (**for example**, **in addition**).'],
      'I think the most extreme fashion is art, because it is made to make us feel something, not only to be worn. For example, McQueen\'s shows looked like theatre. In addition, museums now collect clothes, which shows that we take them as seriously as paintings.')
  ]
});

D({
  tag: 'Wardrobe', title: 'Ten things', kicker: 'The art of owning less.',
  text: [
    'The term **capsule wardrobe** appeared in American publications in the 1940s. In the 1970s, Susie Faux revived it for her London boutique, Wardrobe. In 1985 the designer Donna Karan popularised the concept with her "7 Easy Pieces", a collection of **interchangeable** work clothes that could be mixed in many combinations.',
    'Faux suggested about ten essentials for a woman: two pairs of trousers, a dress or skirt, a jacket, a coat, a knit, two pairs of shoes and two bags. The idea is simple: a **small** number of **versatile** items that work together. Fans say it saves time and money, and critics say that, if you start by throwing everything away, the idea defeats its own purpose.'
  ],
  src: S('Encyclopedia', 'Wikipedia: Capsule wardrobe', 'https://en.wikipedia.org/wiki/Capsule_wardrobe'),
  tasks: [
    type([
      ['How many essentials did Susie Faux suggest? (a number)', ['10', 'ten']],
      ['Which designer popularised the idea in 1985? (surname)', ['karan', 'donna karan']],
      ['What was the name of Faux\'s London boutique?', ['wardrobe', 'the wardrobe']],
      ['How many pairs of shoes are on Faux\'s list? (a number)', ['2', 'two']]
    ], 'Find it in the text'),
    gap(['interchangeable', 'versatile', 'essentials', 'combinations', 'revived', 'purpose'], [
      'Karan\'s pieces were ___: you could mix them freely.',
      'A ___ jacket works with many outfits.',
      'The list contains about ten ___.',
      'You can make many ___ from a few items.',
      'Faux ___ an old term for her shop.'
    ], ['interchangeable', 'versatile', 'essentials', 'combinations', 'revived']),
    mcq([
      Q('I have ___ clothes than I used to, and I wear them ___.', ['fewer … more', 'less … more', 'few … most'], 0),
      Q('There is ___ space in my wardrobe, so I need ___ hangers.', ['little … fewer', 'a few … less', 'little … less'], 0),
      Q('___ item in a capsule wardrobe should work with the others.', ['Each', 'All', 'Every of'], 0)
    ], 'Language focus: quantifiers'),
    quest('Open the page. Find one more detail about the history of the idea.'),
    write('List ten items for your own capsule wardrobe, then explain one choice.', 40,
      ['I listed ten items.', 'I explained why I chose at least one of them.'],
      'Two pairs of trousers, a skirt, a jacket, a coat, a jumper, two pairs of shoes, a bag and a scarf. I chose the scarf because it changes the look of everything else, even a plain jacket.')
  ]
});

D({
  tag: 'Trend', title: 'Why do trends come back?', kicker: 'High-vis jackets, Y2K and the twenty-year rule.',
  text: [
    'Some stylists say that fashion trends return roughly every twenty years, as people who grew up with a look become the designers and buyers of the next generation. It is a theory rather than a law, but it fits what we see: the nineties and early two-thousands, or **Y2K**, have been **revived** in recent years.',
    'Trends can also come from places nobody expected. In a BBC 6 Minute English programme, the Guardian\'s fashion editor Hannah Marriott talks about why people wear bright high-visibility jackets. Wearing a workwear item as a fashion statement is a way to attract attention and show you know about fashion. People wear them to be **on-trend**, even if the jacket does not flatter them. Social media makes the cycle faster: a **micro-trend** can start on Monday and be over by the weekend.'
  ],
  src: S('BBC Learning English', '6 Minute English: "Fashion and shopping" (high-vis jackets)', 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english'),
  tasks: [
    gap(['revived', 'on-trend', 'micro-trend', 'fashion statement', 'flatter', 'cycle'], [
      'The nineties look has been ___ recently.',
      'To be ___ means to follow the latest fashion.',
      'A ___ is a very short-lived fashion.',
      'A bright jacket can be a ___.',
      'A colour that does not ___ you does not suit you.'
    ], ['revived', 'on-trend', 'micro-trend', 'fashion statement', 'flatter']),
    tf([
      ['The twenty-year rule is described as a theory.', 'T'],
      ['Hannah Marriott is the Guardian\'s fashion editor.', 'T'],
      ['A micro-trend always lasts a whole year.', 'F'],
      ['High-vis jackets are banned in offices.', 'NG']
    ]),
    mcq([
      Q('___ the twenty-year rule is only a theory, it often seems to work.', ['Although', 'Despite', 'However'], 0),
      Q('___ its high price, the jacket sold out.', ['Despite', 'Although', 'But'], 0),
      Q('Trends are fast; ___, some styles last for decades.', ['whereas', 'however', 'despite'], 1)
    ], 'Language focus: contrast'),
    quest('Open the BBC archive and find the programme about high-vis fashion (or any 6 Minute English on fashion). Write one new word and its meaning.'),
    write('Choose a trend that you think will come back, or one that should never return. Say why.', 50,
      ['I chose a trend and gave a reason.', 'I used one contrast linker (**although**, **whereas**, **however**).'],
      'I think baggy jeans will return, although they never really left. Whereas skinny jeans were everywhere ten years ago, young people now prefer comfort. However, I hope that very low-waist trousers will never come back.')
  ]
});

D({
  tag: 'Cover', title: 'A cover that made history', kicker: 'August 1974 and the question of who gets seen.',
  text: [
    'In August 1974, Beverly Johnson became the first African-American model to appear on the cover of American Vogue. The cover is often described as a turning point: it shifted American fashion\'s idea of beauty, and by 1975 major American designers were regularly using Black models.',
    'Progress has not been smooth or complete. Critics still ask who is on magazine covers, who is hired to **photograph** them, who runs the **fashion houses**, and which bodies, ages and skin tones appear on the runway. Brands now often talk about **inclusivity** and **diversity**, but many people argue that real change means changing who makes the decisions, not only who is photographed.'
  ],
  src: S('Encyclopedia', 'Wikipedia: Beverly Johnson', 'https://en.wikipedia.org/wiki/Beverly_Johnson'),
  tasks: [
    gap(['turning point', 'inclusivity', 'diversity', 'runway', 'fashion houses', 'complete'], [
      'The cover is often called a ___ in fashion history.',
      'Brands say they are working on ___.',
      'A range of ages, skin tones and sizes shows ___.',
      'Models walk the ___ in shows.',
      'Big ___ such as Dior and Chanel decide what we see.'
    ], ['turning point', 'inclusivity', 'diversity', 'runway', 'fashion houses']),
    tf([
      ['Beverly Johnson was on the cover of American Vogue in August 1974.', 'T'],
      ['She was the first African-American model on that cover.', 'T'],
      ['By 1975, no designer used Black models.', 'F'],
      ['Johnson later became an editor of Vogue.', 'NG']
    ]),
    mcq([
      Q('She said that the cover ___ a turning point.', ['was', 'is being', 'has been being'], 0),
      Q('Critics argue ___ real change needs different decision-makers.', ['that', 'what', 'which'], 0),
      Q('The magazine admitted ___ many people before had been left out.', ['that', 'to', 'for'], 0)
    ], 'Language focus: reported speech'),
    quest('Open the page. Find one more fact about Beverly Johnson\'s career that is not in our text.'),
    write('What would make the fashion world more inclusive? Give two suggestions.', 60,
      ['I gave two suggestions.', 'I used a linker such as **firstly** and **secondly**.'],
      'Firstly, brands should hire people from different backgrounds not only as models but also as editors and designers. Secondly, sizes should be consistent, so that everybody can find clothes that fit. In my opinion, a shop that serves everyone also makes better products.')
  ]
});

D({
  tag: 'Editor', title: 'Your issue', kicker: 'Twenty-three doors later, you are the editor.',
  text: [
    'You started on the runway and went through icons, factories, materials and trends. You have met a tailor, a designer, a museum, a campaign and a model who changed a cover. Now it is your turn to decide what goes into an issue.',
    'Editors have to choose: what is **timeless**, what is **on-trend**, and what is only **hype**? Use what you have learned, and your own taste, to write the first page of your magazine.'
  ],
  src: null,
  tasks: [
    match([['1926, "Chanel\'s Ford"', 'the little black dress'], ['rivets and 501', 'blue jeans'], ['12 February 1947', 'the New Look'], ['24 April 2013', 'Rana Plaza'], ['Thursday drops', 'Supreme'], ['Cloud Dancer', 'Pantone colour of 2026'], ['about ten items', 'the capsule wardrobe']], 'Which door was it?'),
    gap(['sustainable', 'timeless', 'supply chain', 'hype', 'collection', 'accountable'], [
      'A ___ piece stays stylish for decades.',
      'Brands should be ___ for their factories.',
      'A designer shows a new ___ every season.',
      'Many people want ___ materials, such as mushroom leather.',
      'Limited drops create a lot of ___.'
    ], ['timeless', 'accountable', 'collection', 'sustainable', 'hype']),
    mcq([
      Q('Which of these is a staple?', ['a plain white shirt you wear all the time', 'a one-time costume', 'a rare drop'], 0),
      Q('Which phrase describes a style that is easy to combine with others?', ['versatile', 'scruffy', 'disputed'], 0),
      Q('If you are "on-trend", you…', ['follow the latest fashion', 'avoid fashion', 'make your own clothes'], 0)
    ], 'Quick review'),
    write('Write the editor\'s letter for your magazine (80 words or more). Say what the issue is about, what you chose, and why.', 70,
      ['I said what the issue is about.', 'I used at least four words or phrases from the doors.', 'I used one conditional or one contrast linker.'],
      'Welcome to Quiet Issue. This month we ask a simple question: what do we really need to wear? We look at timeless pieces, such as a plain jacket and good jeans, and at the people who make them. Although drops and micro-trends are exciting, they are hardly sustainable. If we buy fewer things, we can choose better ones. I hope this issue helps you to build a wardrobe you love, not one you throw away.')
  ]
});

window.DROP = window.DROP || {};
window.DROP.B2 = { rate: 0.95, doors: doors };
})();
