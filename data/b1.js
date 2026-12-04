(function () {
var X = window.DLIB(); var Q = X.Q, gap = X.gap, mcq = X.mcq, tf = X.tf, match = X.match, order = X.order, type = X.type, quest = X.quest, write = X.write, D = X.D;
D({
  tag: 'Runway', title: 'Four cities, one season', kicker: 'Who decides what you will wear next year?',
  text: [
    'Four cities set the rhythm of the fashion year: New York, London, Milan and Paris. Twice a year, designers show their **collections** on the **runway**. The clothes for spring and summer appear in the autumn, so **buyers** and journalists can decide what the shops will sell months later.',
    'New York Fashion Week began in 1943, during the Second World War, when American buyers could not go to Paris. A show lasts only about ten minutes, but it takes many months to prepare. Who sits in the **front row** is almost as important as the clothes.'
  ],
  tasks: [
    gap(['runway', 'collection', 'buyers', 'front row', 'season', 'trend'], [
      'Models walk down the ___ to show the new clothes.',
      'A designer shows a new ___ twice a year.',
      'Shop ___ choose what the shop will sell.',
      'Famous guests sit in the ___ and get photographed.',
      'Spring and summer clothes are shown in the autumn, a ___ before they are sold.'
    ], ['runway', 'collection', 'buyers', 'front row', 'season']),
    tf([
      ['There are four main fashion cities in the text.', 'T'],
      ['New York Fashion Week began before the Second World War.', 'F'],
      ['A fashion show usually lasts about ten minutes.', 'T'],
      ['Most designers show their clothes in the evening.', 'NG']
    ]),
    mcq([
      Q('Spring clothes ___ in the autumn.', ['are shown', 'is shown', 'shows'], 0),
      Q('The shop ___ the new clothes months later.', ['sell', 'will sell', 'sold yesterday'], 1),
      Q('Buyers and journalists ___ the shows.', ['goes to', 'go to', 'going to'], 1)
    ], 'Language focus: present and future'),
    quest('Open the page. Find one fact about fashion weeks that is not in our text.', 8),
    write('Which of the four cities would you visit for a fashion week? Say why. Use two words from this door.', 40,
      ['I used two words from the door.', 'I gave a reason with **because**.'],
      'I would visit London because young designers show their work there and the shows are often more relaxed. I love street style, so I would watch what the guests wear outside. I would also like to sit in the front row, but I think that is difficult!')
  ]
});

D({
  tag: 'Icon', title: 'The dress that stayed quiet', kicker: 'How black stopped meaning sadness and started meaning chic.',
  text: [
    'In 1926, the magazine Vogue showed a plain black dress by Coco Chanel. It called it "Chanel\'s Ford", after the cheap, popular Model T car. Before then, black was the colour of **mourning**, not of fashion.',
    'Chanel used soft **jersey** and **cuts** from men\'s clothes. She added pearls, hats and other **accessories** to make the dress more special. Black felt right after the First World War, and women found the dress simple and comfortable.'
  ],
  tasks: [
    gap(['mourning', 'jersey', 'cuts', 'accessories', 'timeless', 'cheap'], [
      'In the past, people wore black for ___ after a death.',
      'Chanel liked ___, a soft fabric that moves easily.',
      'She took simple ___ from men\'s clothes.',
      'Pearls and hats are ___ that change a dress.',
      'The Model T car was ___ and popular.'
    ], ['mourning', 'jersey', 'cuts', 'accessories', 'cheap']),
    tf([
      ['Vogue compared the dress with a car.', 'T'],
      ['Before 1926, black was the main colour of high fashion.', 'F'],
      ['Chanel took ideas from men\'s clothes.', 'T'],
      ['The dress was very expensive.', 'NG']
    ]),
    match([['mourning', 'sadness after someone dies'], ['jersey', 'a soft, stretchy fabric'], ['accessories', 'extra things like bags or hats'], ['plain', 'simple, with no pattern'], ['cheap', 'not expensive']]),
    quest('Open the article. Find one reason why black was a good colour in the 1920s.', 8),
    write('Which piece of clothing in your wardrobe can you wear anywhere? Describe it and say why.', 40,
      ['I described the piece (colour, material).', 'I used one word from this door.'],
      'My piece is a dark grey jacket. It is simple and not too formal, so I can wear it to class, to a restaurant or to a job interview. I like it because it is comfortable and looks smart.')
  ]
});

D({
  tag: 'Denim', title: 'Rivets changed everything', kicker: 'Work trousers for miners that conquered the world.',
  text: [
    'In 1871, a tailor called Jacob Davis made work trousers for miners in Nevada. They often tore, so he added metal **rivets**. Davis had no money for a patent, so he asked Levi Strauss, a businessman in San Francisco, for help.',
    'They got the patent in 1873. In the 1890s the design got a **lot number**: 501. These trousers have hardly changed in 150 years. People first called them "waist overalls", because workers wore them over other clothes.'
  ],
  tasks: [
    gap(['rivets', 'lot number', 'patent', 'miners', 'tailor', 'overalls'], [
      'Metal ___ stop the pockets from tearing.',
      'Jacob Davis was a ___ who made clothes.',
      'The trousers were first made for ___.',
      'A ___ gives you the only right to make something.',
      'The famous number 501 was the ___ of the jeans.'
    ], ['rivets', 'tailor', 'miners', 'patent', 'lot number']),
    tf([
      ['Jacob Davis added rivets because the trousers tore.', 'T'],
      ['Davis paid for the patent himself.', 'F'],
      ['Levi Strauss lived in San Francisco.', 'T'],
      ['Davis and Strauss became close friends.', 'NG']
    ]),
    mcq([
      Q('In 1871 Davis ___ work trousers.', ['make', 'made', 'has made'], 1),
      Q('The design ___ hardly ___ in 150 years.', ['has / changed', 'is / changing', 'did / change'], 0),
      Q('They ___ the patent in 1873.', ['get', 'got', 'have got'], 1)
    ], 'Language focus: past simple and present perfect'),
    quest('Open the article. Find one fact about the first jeans that is not in our text.', 8),
    write('Do you own jeans? When do you wear them? Write what you like or dislike about them.', 40,
      ['I wrote about when I wear them.', 'I used the past simple at least once.'],
      'I have three pairs of jeans. I wear them almost every day because they are comfortable and strong. Last year I bought a pair of black jeans, but I do not like them because they are too tight. I prefer blue jeans.')
  ]
});

D({
  tag: 'Couture', title: 'The New Look', kicker: 'A collection so shocking that governments got involved.',
  text: [
    'In February 1947, Christian Dior showed his first collection in Paris. After the war, fashion was plain and straight. Dior\'s clothes were the opposite: soft shoulders, a **cinched** waist and very long, full skirts. A magazine editor **christened** the style the "New Look".',
    'Not everyone liked it. In Britain, cloth was still **rationed**, so people were angry about all that fabric. But the style became very popular after Princess Margaret **adopted** it.'
  ],
  tasks: [
    gap(['cinched', 'christened', 'rationed', 'adopted', 'full', 'plain'], [
      'The dress had a ___ waist, pulled in tightly.',
      'An editor ___ the style the "New Look".',
      'In Britain, cloth was still ___ after the war.',
      'The princess ___ the style, so it became popular.',
      'Wartime clothes were ___ and straight.'
    ], ['cinched', 'christened', 'rationed', 'adopted', 'plain']),
    tf([
      ['Dior\'s first collection was in 1947.', 'T'],
      ['The New Look had short, straight skirts.', 'F'],
      ['British officials were angry about the amount of fabric.', 'T'],
      ['Dior made the dresses for Princess Margaret himself.', 'NG']
    ]),
    order(['In 1947 Dior showed a collection that shocked many people.', 'The skirts used much more fabric than the clothes of the war years.', 'The style became popular when a princess wore it.']),
    quest('Open the article. Find one more fact about Dior\'s first collection.', 8),
    write('Do you like long, full skirts or short, straight ones? Say why. Use one word from this door.', 40,
      ['I gave my opinion.', 'I used at least one word from the door.'],
      'I prefer long, full skirts. They are elegant and comfortable, and they move well when you walk. I think short skirts are better for hot days, but I like the feeling of a long skirt in the evening.')
  ]
});

D({
  tag: 'Sixties', title: 'The miniskirt myth', kicker: 'Who really invented it? Not who you think.',
  text: [
    'Many people say Mary Quant invented the miniskirt in the 1960s. She is **credited with** it, but the V&A museum explains that **hemlines** went up slowly. What she did was **popularise** the style.',
    'Her shop, Bazaar, was on the King\'s Road in London. She said her customers kept asking for "shorter, shorter". The skirt took its name from the Mini car. When she got a medal in 1966, she wore a miniskirt. Today it is **disputed** who invented it, but everyone agrees she made it famous.'
  ],
  tasks: [
    gap(['credited with', 'hemlines', 'popularise', 'disputed', 'invented', 'customers'], [
      'Mary Quant is ___ the miniskirt, but not everyone agrees.',
      'The ___ of skirts went up slowly in the 1950s.',
      'Quant did not invent it, but she helped to ___ it.',
      'Who invented the miniskirt is still ___.',
      'Her ___ asked for shorter skirts in her shop.'
    ], ['credited with', 'hemlines', 'popularise', 'disputed', 'customers']),
    tf([
      ['Mary Quant had a shop in London.', 'T'],
      ['The skirt was named after the Mini car.', 'T'],
      ['Everybody agrees that Quant invented the miniskirt.', 'F'],
      ['Quant sold more than a million miniskirts.', 'NG']
    ]),
    mcq([
      Q('The skirt ___ the Mini car.', ['was named after', 'named after', 'is naming after'], 0),
      Q('Hemlines ___ slowly.', ['went up', 'goes up', 'go up yesterday'], 0),
      Q('She ___ a miniskirt when she got the medal.', ['wears', 'wore', 'has worn'], 1)
    ], 'Language focus: passive and past simple'),
    quest('Open the page. Find one fact about hemlines in the 1950s or 1960s.', 8),
    write('What is the shortest or the most unusual piece of clothing you have ever worn? Describe it.', 40,
      ['I described one piece.', 'I used the past simple.'],
      'The most unusual piece I ever wore was a bright yellow raincoat at a school party. It was too big and very loud, but I felt happy. Everybody looked at me, and I did not mind.')
  ]
});

D({
  tag: 'Museum', title: 'Fashion\'s biggest night', kicker: 'The Met Gala, and the museum behind it.',
  text: [
    'The Costume Institute in New York began in 1937 and joined the Metropolitan Museum of Art in 1946. It is a **curatorial** department with over 33,000 objects. Every year it opens a new **exhibition** in May.',
    'The Met Gala, a big party for the exhibition, takes place on the first Monday in May. A publicist, Eleanor Lambert, started it in 1948 as a midnight supper. The party pays for new exhibitions and **acquisitions**: things the museum buys or receives for its collection.'
  ],
  tasks: [
    gap(['curatorial', 'exhibition', 'acquisitions', 'gala', 'objects', 'collection'], [
      'The Costume Institute is a ___ department of the museum.',
      'A new ___ opens every May.',
      'The museum buys new ___ with the money from the party.',
      'The Costume Institute has over 33,000 ___.',
      'A big evening party like this is called a ___.'
    ], ['curatorial', 'exhibition', 'acquisitions', 'objects', 'gala']),
    tf([
      ['The Costume Institute joined the Metropolitan Museum in 1946.', 'T'],
      ['The Met Gala takes place every year in January.', 'F'],
      ['The party helps to pay for new exhibitions.', 'T'],
      ['Tickets to the party cost more than a house.', 'NG']
    ]),
    mcq([
      Q('The party takes place ___ the first Monday in May.', ['in', 'on', 'at'], 1),
      Q('The Institute began ___ 1937.', ['in', 'on', 'at'], 0),
      Q('At first it was a supper ___ midnight.', ['in', 'on', 'at'], 2)
    ], 'Language focus: prepositions of time'),
    quest('Open the page. Find one fact about the Costume Institute that is not in our text.', 8),
    write('Would you like to go to a museum of fashion? What would you like to see? Write what you think.', 40,
      ['I said what I would like to see.', 'I used one word from the door.'],
      'Yes, I would love to go. I would like to see old wedding dresses and clothes from the 1920s. I think museums show how people lived, and clothes tell a lot about the past.')
  ]
});

D({
  tag: 'Sneakers', title: 'From court to catwalk', kicker: 'How a basketball shoe became a status symbol.',
  text: [
    'Many sneaker fans think the culture started with **athlete-endorsed** shoes in the late 1970s and early 1980s. In 1984 Michael Jordan joined Nike. The Air Jordan 1 went on sale in April 1985 for about $65, and as Jordan became a star, its **popularity** grew fast.',
    'In 1985 an architect, Tinker Hatfield, started to design shoes for Nike. Hip-hop artists like Run-DMC also wore sneakers on the street. Rare pairs became **status symbols**, and people began to collect and trade them.'
  ],
  tasks: [
    gap(['athlete-endorsed', 'popularity', 'status symbols', 'collect', 'rare', 'sneakers'], [
      'A pair of shoes with a sports star\'s name is ___.',
      'The shoe\'s ___ grew when Jordan became famous.',
      'Rare pairs became ___: they show you are important.',
      'Some fans ___ old shoes and keep them in boxes.',
      'A ___ pair is difficult to find.'
    ], ['athlete-endorsed', 'popularity', 'status symbols', 'collect', 'rare']),
    tf([
      ['The Air Jordan 1 went on sale in 1985.', 'T'],
      ['Jordan joined Nike in the late 1970s.', 'F'],
      ['Run-DMC helped to bring sneakers to the street.', 'T'],
      ['Today the Air Jordan 1 costs about $65.', 'NG']
    ]),
    order(['Michael Jordan joined Nike in 1984.', 'The Air Jordan 1 went on sale a year later.', 'Soon people started to collect rare pairs.']),
    quest('Open the article. Find one more fact about sneaker culture.', 8),
    write('Do you wear sneakers? Which pair is your favourite and why?', 40,
      ['I described my favourite pair.', 'I gave a reason.'],
      'My favourite pair is a white pair with a blue line. I bought them two years ago. They are comfortable and go with everything, so I wear them almost every day.')
  ]
});

D({
  tag: 'Waste', title: 'Chasing the cheapest needle', kicker: 'Why a T-shirt can cost less than lunch.',
  text: [
    'Clothes are much cheaper today than in our parents\' days. A lot of production is **outsourced** to other countries, and companies keep looking for the cheapest factory. So prices go down.',
    'The British Council says we wear fast-fashion clothes fewer than five times and keep them for only about 35 days. In Europe, four million tonnes of clothes end up in the bin every year, and less than one per cent is recycled. That is why some people buy **second-hand** clothes and **mend** the things they own.'
  ],
  tasks: [
    gap(['outsourced', 'second-hand', 'mend', 'recycled', 'cheaper', 'factory'], [
      'Many companies give their production to other companies: it is ___.',
      'Some people buy ___ clothes that other people owned before.',
      'You can ___ a torn shirt instead of throwing it away.',
      'Clothes today are ___ than in the past.',
      'Less than one per cent of old clothes is ___.'
    ], ['outsourced', 'second-hand', 'mend', 'cheaper', 'recycled']),
    tf([
      ['Clothes are cheaper now than in the past.', 'T'],
      ['People keep fast-fashion clothes for more than a year.', 'F'],
      ['Most old clothes in Europe are recycled.', 'F'],
      ['Most people in Europe buy new clothes every week.', 'NG']
    ]),
    mcq([
      Q('Clothes are ___ than before.', ['cheap', 'cheaper', 'the cheapest'], 1),
      Q('Fast fashion is ___ expensive than good jeans.', ['more', 'less', 'much'], 1),
      Q('This T-shirt is ___ the other one.', ['as cheap as', 'cheaper as', 'cheap than'], 0)
    ], 'Language focus: comparatives'),
    quest('Open the page. Find one number about fast fashion that is not in our text.', 8),
    write('Do you ever mend or buy second-hand clothes? Why or why not?', 40,
      ['I answered the question.', 'I gave a reason with **because**.'],
      'I buy second-hand clothes sometimes because they are cheap and often better than new ones. I can mend small holes myself, but I cannot sew well, so I ask my mother for help.')
  ]
});
D({
  tag: 'Factory', title: 'Rana Plaza', kicker: 'The day the fashion world looked at its supply chain.',
  text: [
    'On 24 April 2013, an eight-storey building called Rana Plaza fell down in Savar, near Dhaka in Bangladesh. Several clothing factories worked inside. More than 1,100 people died and about 2,500 were hurt, most of them women. It is the worst accident in the history of the clothing industry.',
    'The day before, workers saw cracks in the walls, but they were told to go back to work. The disaster showed that many people did not know who made their clothes. Many say that brands must be more **accountable** for their **supply chains**.'
  ],
  tasks: [
    gap(['accountable', 'supply chains', 'collapsed', 'cracks', 'injured', 'garment'], [
      'The building ___ and many people died.',
      'Workers saw ___ in the walls the day before.',
      'About 2,500 people were ___.',
      'Brands should be ___ for the people who make their clothes.',
      'Long ___ make it hard to see who made a T-shirt.'
    ], ['collapsed', 'cracks', 'injured', 'accountable', 'supply chains']),
    tf([
      ['Rana Plaza was in Bangladesh.', 'T'],
      ['The building fell down in 2015.', 'F'],
      ['Workers had seen cracks in the walls the day before.', 'T'],
      ['All the brands paid money to the families at once.', 'NG']
    ]),
    mcq([
      Q('The building ___ in 2013.', ['collapsed', 'was collapsed', 'collapses'], 0),
      Q('Workers ___ to go back inside.', ['were told', 'told', 'are telling'], 0),
      Q('Many people ___ by the accident.', ['was killed', 'were killed', 'killed'], 1)
    ], 'Language focus: passive (past)'),
    quest('Open the article. Find one change in the industry since 2013.', 8),
    write('Do you ever think about who made your clothes? Why or why not?', 40,
      ['I answered the question.', 'I used one word from this door.'],
      'I did not think about it before, but now I sometimes look at the label. Most of my clothes are made in countries far away. I think brands should tell us more about their factories, and they should be accountable for how people work there.')
  ]
});

D({
  tag: 'Activism', title: 'Who made my clothes?', kicker: 'One question, asked by millions.',
  text: [
    'Carry Somers and Orsola de Castro started Fashion Revolution after Rana Plaza. Every year, around 24 April, the movement runs Fashion Revolution Week. People take a photo of the label in their clothes, tag the brand on social media and ask: "Who made my clothes?"',
    'The movement also publishes the Fashion Transparency Index. It looks at 100 big fashion companies and checks their rules and their **traceability**: can the company follow a product back to the factory? The aim is that we always know where our clothes come from.'
  ],
  tasks: [
    gap(['traceability', 'label', 'movement', 'tag', 'founded', 'transparent'], [
      'You can see the brand on the ___ inside your clothes.',
      'Fashion Revolution is a ___ of many people.',
      'People ___ the brands on social media.',
      '___ means that you can follow a product back to its factory.',
      'Two women ___ the movement after Rana Plaza.'
    ], ['label', 'movement', 'tag', 'traceability', 'founded']),
    tf([
      ['The movement started after Rana Plaza.', 'T'],
      ['Fashion Revolution Week is in the summer.', 'F'],
      ['The Transparency Index looks at 100 big companies.', 'T'],
      ['Every brand answers the question quickly.', 'NG']
    ]),
    order(['Can you tell me who made this shirt?', 'I would like to know where it comes from.', 'Do you know how many companies are in the index?']),
    quest('Open the page. Find one thing you can do in Fashion Revolution Week.', 8),
    write('Write a short message to a brand: ask them who made one of your things.', 40,
      ['I asked the question politely.', 'I said which product I mean.'],
      'Hello! I bought a grey sweater from your shop last month. Could you tell me who made it and where? I would also like to know how the workers are paid. Thank you for your help.')
  ]
});

D({
  tag: 'Material', title: 'Leather from mushrooms', kicker: 'What if your next bag was grown, not made?',
  text: [
    'Mycelium is the root structure of a mushroom. It grows on sawdust or farm waste and forms a thick layer. People can treat it so that it looks and feels like leather. The company MycoWorks grows a material called Fine Mycelium in trays.',
    'Supporters say it is **cruelty-free** and good for the planet. In 2021, Hermès showed a bag made from it. But it is a **luxury** material at the moment, so it is too expensive for most people. If it got cheaper, it could change the industry.'
  ],
  tasks: [
    gap(['cruelty-free', 'luxury', 'mycelium', 'sawdust', 'trays', 'industry'], [
      'Leather from mushrooms is ___: no animals are hurt.',
      'A ___ item is very expensive and special.',
      '___ is the root structure of a mushroom.',
      'It grows on wood waste like ___.',
      'The company grows the material in ___.'
    ], ['cruelty-free', 'luxury', 'mycelium', 'sawdust', 'trays']),
    tf([
      ['Mycelium can look like leather.', 'T'],
      ['Mushroom leather is cheap today.', 'F'],
      ['Hermès showed a bag made from the material in 2021.', 'T'],
      ['The material is already used in all shoes.', 'NG']
    ]),
    mcq([
      Q('If the material ___ cheaper, more people would buy it.', ['was', 'is', 'will be'], 0),
      Q('If it gets cheaper, it ___ the industry.', ['change', 'could change', 'changed'], 1),
      Q('If you ___ a bag from mushrooms, you can say it is cruelty-free.', ['make', 'made', 'making'], 0)
    ], 'Language focus: conditionals'),
    quest('Open the article. Find one reason why mushroom leather is good for the planet.', 8),
    write('Would you buy a bag made from mushrooms? Answer yes or no and give reasons. Use one conditional sentence (**If ... would ...**).', 40,
      ['I answered yes or no and gave reasons.', 'I used one conditional sentence.'],
      'I would buy one if it was not too expensive. I like the idea because no animals are hurt. If it lasted a long time, I would use it every day. At the moment it is too expensive for me.')
  ]
});

D({
  tag: 'Slow', title: 'Could you give it up?', kicker: 'Fewer clothes, better days.',
  text: [
    'In the BBC programme 6 Minute English, the presenters ask: could you give up fast fashion? The answer can mean buying **second-hand** or **vintage** clothes, **making do with** the clothes you already have, and mending things.',
    'You can also **swap** clothes with friends, take **hand-me-downs** from relatives or **pledge** not to buy anything new for a month. This does not mean no style. It means looking after your clothes and not **throwing away** clothes after two wears.'
  ],
  tasks: [
    gap(['second-hand', 'vintage', 'making do with', 'swap', 'hand-me-downs', 'pledge'], [
      'Clothes that someone owned before you are ___.',
      'Old clothes of good quality from an earlier time are ___.',
      'I am ___ my old coat this winter and not buying a new one.',
      'My friend and I ___ clothes every spring.',
      'I wear my brother\'s ___ because they are free.'
    ], ['second-hand', 'vintage', 'making do with', 'swap', 'hand-me-downs']),
    tf([
      ['The programme asks if you could give up fast fashion.', 'T'],
      ['It says that giving up fast fashion means no style at all.', 'F'],
      ['You can swap clothes with friends.', 'T'],
      ['The presenters stopped buying clothes for a year.', 'NG']
    ]),
    match([['throw away', 'put in the bin'], ['make do with', 'manage with what you have'], ['swap', 'exchange'], ['pledge', 'a serious promise'], ['look after', 'take care of']], 'Phrasal verbs and phrases'),
    quest('Open the page. Find one more idea for a person who wants to buy fewer clothes.', 8),
    write('Make a pledge! What will you not buy this month? Write two or three sentences.', 40,
      ['I wrote what I will not buy.', 'I used **will** or **I pledge**.'],
      'I pledge not to buy any new clothes this month. I will wear my old things and swap two jackets with my friend. If I need something, I will look in a second-hand shop first.')
  ]
});

D({
  tag: 'Tokyo', title: 'Harajuku: the street as a stage', kicker: 'Where kawaii became a global word.',
  text: [
    'Harajuku is a district of Tokyo. It is famous for youth fashion and for the **kawaii**, or "cute", style. Takeshita Street is the part that most visitors know. On Sundays, young people met there to show their outfits and to be photographed.',
    'In the 1990s a photographer called Shoichi Aoki began to **document** the scene in a magazine, FRUiTS. In 2004 the singer Gwen Stefani brought Harajuku looks to a bigger audience. There is not one Harajuku look: it mixes many **aesthetics**.'
  ],
  tasks: [
    gap(['kawaii', 'document', 'aesthetics', 'district', 'audience', 'outfit'], [
      'Harajuku is a ___ of Tokyo.',
      '___ is a Japanese word for cute.',
      'A photographer began to ___ the scene in a magazine.',
      'The singer brought the style to a bigger ___.',
      'Harajuku mixes many ___, or ideas about beauty.'
    ], ['district', 'kawaii', 'document', 'audience', 'aesthetics']),
    tf([
      ['Takeshita Street is in Harajuku.', 'T'],
      ['Aoki\'s magazine was called Vogue.', 'F'],
      ['Gwen Stefani used Harajuku looks in 2004.', 'T'],
      ['Harajuku has closed all its shops.', 'NG']
    ]),
    mcq([
      Q('Harajuku is a place ___ young people meet.', ['who', 'where', 'which'], 1),
      Q('Aoki is a photographer ___ made a magazine.', ['who', 'where', 'what'], 0),
      Q('FRUiTS is a magazine ___ showed street style.', ['who', 'which', 'where'], 1)
    ], 'Language focus: relative clauses'),
    quest('Open the article. Find one fact about Harajuku that is not in our text.', 8),
    write('Describe a place in your town where young people meet. Use **where** or **who**.', 40,
      ['I described the place.', 'I used at least one relative clause (**where**, **who**, **which**).'],
      'My favourite place is the park near the station, where many students meet after school. There is a café which sells cheap coffee, and a street musician who plays every Friday. People wear colourful clothes, and nobody looks at you strangely.')
  ]
});

D({
  tag: 'Punk', title: 'Westwood and the shop on King\'s Road', kicker: 'One address, four names, one revolution.',
  text: [
    'Vivienne Westwood and Malcolm McLaren had a shop on King\'s Road in London. It changed its name four times: Let It Rock (1971), Too Fast To Live Too Young To Die (1972), Sex (1974) and Seditionaries (1976).',
    'McLaren managed the band the Sex Pistols, and they wore Westwood\'s clothes. Punk clothes had torn T-shirts, safety pins and **slogans**. Westwood wanted to **provoke** people and to ignore the **conventions** of fashion. A new look often starts in a small place with a few brave people.'
  ],
  tasks: [
    gap(['slogans', 'provoke', 'conventions', 'band', 'torn', 'brave'], [
      'Punk T-shirts had angry ___ on them.',
      'Westwood wanted to ___ people on purpose.',
      'Punks did not follow the ___ of fashion.',
      'The Sex Pistols were a ___ with a manager.',
      'Many punk T-shirts were ___ with holes.'
    ], ['slogans', 'provoke', 'conventions', 'band', 'torn']),
    tf([
      ['The shop had four different names.', 'T'],
      ['The shop was in Paris.', 'F'],
      ['The Sex Pistols wore Westwood\'s designs.', 'T'],
      ['Westwood and McLaren were married.', 'NG']
    ]),
    order(['The shop opened in 1971 and changed its name several times.', 'McLaren managed the Sex Pistols while Westwood made their clothes.', 'Westwood wanted her clothes to provoke people.']),
    quest('Open the page. Find one more fact about Vivienne Westwood.', 8),
    write('Is it good when clothes provoke people? Give your opinion with two reasons.', 40,
      ['I gave my opinion.', 'I used **because** or **for example**.'],
      'I think it is good sometimes, because fashion can say something important. For example, a T-shirt with a message can make people think. But I do not like clothes that only want to be rude.')
  ]
});

D({
  tag: 'Luxury', title: 'The bag with a waiting list', kicker: 'A chance meeting, a sketch, a legend.',
  text: [
    'Hermès created the Birkin bag in 1984. It is named after the actress Jane Birkin, who met Jean-Louis Dumas, the head of Hermès, by chance. According to the story, Dumas drew a soft, roomy bag and promised to make it.',
    'Today the Birkin is one of the most famous **status symbols** in the world. In 2020, a Birkin 25 started at $11,400. For years people said the **waiting list** was up to six years long, but in 2010 Hermès said that no list existed. When something is hard to get, we often want it more.'
  ],
  tasks: [
    gap(['status symbols', 'waiting list', 'named after', 'roomy', 'chance', 'created'], [
      'The Birkin was ___ the actress Jane Birkin.',
      'Hermès ___ the bag in 1984.',
      'A ___ bag has a lot of space inside.',
      'Expensive bags are ___: they show people are rich.',
      'For years people said there was a long ___.'
    ], ['named after', 'created', 'roomy', 'status symbols', 'waiting list']),
    tf([
      ['The Birkin bag was created in 1984.', 'T'],
      ['Jane Birkin was the head of Hermès.', 'F'],
      ['In 2010 Hermès said that a waiting list no longer existed.', 'T'],
      ['Jane Birkin owned a hundred bags.', 'NG']
    ]),
    mcq([
      Q('The bag ___ be difficult to get.', ['can', 'must to', 'is'], 0),
      Q('You ___ wait for years, people said.', ['might have to', 'might to', 'maybe'], 0),
      Q('Hermès ___ say that the list was a myth.', ['could', 'coulded', 'can to'], 0)
    ], 'Language focus: modal verbs'),
    quest('Open the page. Find one more fact about the Birkin bag.', 8),
    write('Do you think people should pay so much for a bag? Why or why not?', 40,
      ['I gave an opinion with reasons.', 'I used one word from the door.'],
      'I do not think so. A bag can be beautiful, but it is just a bag. I prefer to spend the money on travel. But I understand that some people want something rare, because it makes them feel special.')
  ]
});

D({
  tag: 'Colour', title: 'Colour of the year', kicker: 'Who decides what colour we all wear?',
  text: [
    'Every year the Pantone Color Institute chooses a Color of the Year. For 2025 it was Mocha Mousse, a warm brown. For 2026 it chose Cloud Dancer, a soft white. The choice gives brands a **cue**, and shops and magazines often follow.',
    'Colours also **reflect** the mood of the time: a calm colour can mean that people want a rest from noise. A **hue** is the colour itself, a **shade** is a darker version, a **tint** is a lighter version, and a **muted** colour is soft, not bright.'
  ],
  tasks: [
    gap(['cue', 'reflect', 'hue', 'shade', 'tint', 'muted'], [
      'The colour of the year is a ___ for designers.',
      'Colours ___ the mood of a time.',
      'Blue is a ___; red is another one.',
      'Navy is a dark ___ of blue.',
      'Pink is a light ___ of red.'
    ], ['cue', 'reflect', 'hue', 'shade', 'tint']),
    tf([
      ['Mocha Mousse was the colour of 2025.', 'T'],
      ['Cloud Dancer is a dark blue.', 'F'],
      ['A muted colour is soft, not bright.', 'T'],
      ['Pantone chose the colours by asking customers online.', 'NG']
    ]),
    match([['hue', 'the colour itself'], ['shade', 'a darker version of a colour'], ['tint', 'a lighter version of a colour'], ['muted', 'soft, not bright'], ['bright', 'very strong and clear']], 'Colour words'),
    quest('Open the page. Find one fact about how Pantone chooses the colour.', 8),
    write('What colours do you wear most? Describe them with two words from this door.', 40,
      ['I described my favourite colours.', 'I used two words from the door.'],
      'I wear dark shades of blue and grey most of the time. I like muted colours because they are calm and go together easily. Sometimes I wear a bright yellow scarf to add a little life.')
  ]
});
D({
  tag: 'Dress code', title: 'What to wear to what', kicker: 'The invitation says "smart casual". Now what?',
  text: [
    'A **dress code** tells guests what to wear. **White tie** is the most formal: a tailcoat for men and a long gown for women. **Black tie** is a step down: a dinner jacket or an evening dress. **Business casual** means no suit, but a shirt, tidy trousers or a skirt. **Smart casual** is more relaxed: clean jeans are fine, but old trainers are not.',
    'Dress codes matter because people make **snap judgements** in seconds. Someone who looks **scruffy** may seem careless, and a person in a suit at a beach party may feel **out of place**.'
  ],
  tasks: [
    gap(['dress code', 'white tie', 'black tie', 'business casual', 'smart casual', 'snap judgements', 'scruffy', 'out of place'], [
      'The invitation has a ___: please wear something elegant.',
      '___ means a tailcoat and a long gown.',
      'At a ___ evening you wear a dinner jacket.',
      'In an office with ___ you do not need a suit.',
      'Clean jeans are fine for ___.',
      'We make ___ about people in a few seconds.'
    ], ['dress code', 'white tie', 'black tie', 'business casual', 'smart casual', 'snap judgements']),
    tf([
      ['White tie is more formal than black tie.', 'T'],
      ['You must wear a suit for business casual.', 'F'],
      ['People form an opinion about you very quickly.', 'T'],
      ['Most people prefer white tie parties.', 'NG']
    ]),
    mcq([
      Q('You ___ wear a suit to a beach party.', ['should not', 'must to', 'are not'], 0),
      Q('You ___ wear a tailcoat to a white tie evening.', ['have to', 'has to', 'are'], 0),
      Q('___ wear clean shoes to an interview!', ['Do', 'Should', 'Doing'], 1)
    ], 'Advice with modal verbs'),
    quest('Open the page. Find one more dress code and say what it means.', 8),
    write('You are invited to a smart casual party. What will you wear? Give advice to a friend.', 40,
      ['I described what to wear.', 'I used **should** or **should not**.'],
      'You should wear clean jeans and a nice shirt or a simple dress. You should not wear old trainers. A jacket is a good idea, because the evening might be cool.')
  ]
});

D({
  tag: 'Gender', title: 'Who says clothes have a gender?', kicker: 'Heels, dresses and a famous cover.',
  text: [
    'Many things we call "women\'s fashion" were once for men. In seventeenth-century Europe, men wore high heels, wigs and silk. King Louis XIV was famous for his red heels. In December 2020, Harry Styles was the first man alone on the cover of American Vogue. He wore a Gucci dress with a jacket.',
    'Some people said it was brave, others said it was nothing new. Today **gender-neutral** collections are common, and many young people say they choose clothes for **comfort** and **personality**, not for labels.'
  ],
  tasks: [
    gap(['gender-neutral', 'comfort', 'personality', 'heels', 'cover', 'brave'], [
      'Men wore high ___ in the seventeenth century.',
      'Harry Styles was alone on the ___ of Vogue.',
      'Some critics called the photo ___.',
      'A ___ collection is for everyone, not only for men or women.',
      'Many young people choose clothes for ___ and style, not for labels.'
    ], ['heels', 'cover', 'brave', 'gender-neutral', 'comfort']),
    tf([
      ['Men wore high heels in the seventeenth century.', 'T'],
      ['Harry Styles was on the Vogue cover in 2010.', 'F'],
      ['Some critics said the cover was nothing new.', 'T'],
      ['Harry Styles designed the dress himself.', 'NG']
    ]),
    mcq([
      Q('Men ___ wear high heels in the past.', ['used to', 'use to', 'were used'], 0),
      Q('Women ___ to wear trousers in public, but now they do.', ['did not use', 'didn\'t used', 'did not used'], 0),
      Q('Harry Styles ___ a Gucci dress on the cover.', ['wears', 'wore', 'has wear'], 1)
    ], 'Language focus: used to'),
    quest('Open the article. Find one reaction to the cover.', 8),
    write('Do you think there are clothes only for men or only for women? Give your opinion.', 40,
      ['I gave my opinion.', 'I gave one example.'],
      'I do not think so. Anybody can wear what they like. For example, many men wear skirts on stage and nobody is surprised. I think comfort and personality are more important than rules.')
  ]
});

D({
  tag: 'Hype', title: 'The Thursday drop', kicker: 'Why people queue for a T-shirt.',
  text: [
    'James Jebbia started Supreme in 1994 with one shop on Lafayette Street in New York. The brand is famous for the **drop** model: small groups of products come out online and in shops, usually on Thursdays. When they are gone, they are gone.',
    'It creates **hype**: people queue for hours, and **resellers** sell the same things online for much more money. In 2017 Supreme and Louis Vuitton made a **collaboration**. Some people say the system is good for resellers, not for real fans.'
  ],
  tasks: [
    gap(['drop', 'hype', 'resellers', 'collaboration', 'queue', 'limited'], [
      'A new ___ comes out on Thursday.',
      'A lot of excitement about a product is called ___.',
      '___ buy things and sell them again for more money.',
      'Supreme and Louis Vuitton made a ___ in 2017.',
      'People ___ for hours before a shop opens.'
    ], ['drop', 'hype', 'resellers', 'collaboration', 'queue']),
    tf([
      ['Supreme started in 1994.', 'T'],
      ['The first Supreme shop was in London.', 'F'],
      ['Items often appear online at higher prices.', 'T'],
      ['Louis Vuitton paid for all Supreme shops.', 'NG']
    ]),
    order(['The new T-shirts come out on Thursday morning.', 'People queue for hours before the shop opens.', 'Later the same T-shirts appear online for more money.']),
    quest('Open the page. Find one more fact about Supreme.', 8),
    write('Would you queue for hours to buy a T-shirt? Why or why not?', 40,
      ['I answered yes or no.', 'I gave two reasons.'],
      'No, I would not. I think my time is more important than a T-shirt, and I do not like crowds. But I understand fans who want something special, because it is exciting to own a rare thing.')
  ]
});

D({
  tag: 'Genius', title: 'Savile Row to the V&A', kicker: 'A tailor\'s apprentice who changed fashion.',
  text: [
    'Alexander McQueen (1969–2010) began as an **apprentice** on Savile Row, the street of London\'s best tailors. He worked there for two years. His **tailoring** skills stayed with him, even in his wildest collections. From 1996 to 2001 he was head designer at Givenchy in Paris.',
    'After his death, the Metropolitan Museum of Art in New York showed an exhibition called Savage Beauty in 2011. The V&A in London showed it in 2015. A **retrospective** looks back at all the work of an artist. His shows had a lot of **drama**: they were sometimes like theatre.'
  ],
  tasks: [
    gap(['apprentice', 'tailoring', 'retrospective', 'drama', 'exhibition', 'collections'], [
      'McQueen began as an ___ on Savile Row.',
      'His ___ skills helped him in all his work.',
      'A ___ shows the whole career of an artist.',
      'His shows were full of ___, like theatre.',
      'Savage Beauty was an ___ at the Met in 2011.'
    ], ['apprentice', 'tailoring', 'retrospective', 'drama', 'exhibition']),
    tf([
      ['McQueen started on Savile Row.', 'T'],
      ['He worked at Givenchy until 1990.', 'F'],
      ['Savage Beauty was shown in New York and in London.', 'T'],
      ['McQueen designed the shoes for the exhibition.', 'NG']
    ]),
    mcq([
      Q('He ___ at Givenchy from 1996 to 2001.', ['worked', 'was working since', 'works'], 0),
      Q('He ___ on Savile Row for two years.', ['was working', 'work', 'is working'], 0),
      Q('McQueen ___ in 2010.', ['died', 'has died', 'dies'], 0)
    ], 'Language focus: past tenses'),
    quest('Open the page. Find one more fact about McQueen\'s career.', 8),
    write('What can a tailor teach a designer? Write what you think.', 40,
      ['I gave my opinion.', 'I used one word from the door.'],
      'I think a tailor can teach a designer how clothes really fit the body. If you know tailoring, you can make a very wild dress that still looks beautiful. That is why McQueen\'s work was so special.')
  ]
});

D({
  tag: 'Wardrobe', title: 'Ten things', kicker: 'The art of owning less.',
  text: [
    'The term **capsule wardrobe** first appeared in American magazines in the 1940s. In the 1970s Susie Faux brought it back for her London shop. In 1985 the designer Donna Karan made it famous with "7 Easy Pieces": work clothes that were **interchangeable**, so you could mix them in many ways.',
    'Faux suggested about ten basic things for a woman: two pairs of trousers, a dress or skirt, a jacket, a coat, a sweater, two pairs of shoes and two bags. The idea is a small number of **versatile** clothes that go together. Fans say it saves time and money.'
  ],
  tasks: [
    gap(['capsule wardrobe', 'interchangeable', 'versatile', 'essentials', 'mix', 'saves'], [
      'A ___ has only a few clothes that go together.',
      'Karan\'s seven pieces were ___: you could swap them.',
      'A white shirt is ___ because you can wear it anywhere.',
      'You can ___ the pieces in many ways.',
      'Fans say a small wardrobe ___ time and money.'
    ], ['capsule wardrobe', 'interchangeable', 'versatile', 'mix', 'saves']),
    tf([
      ['Donna Karan made the idea famous in 1985.', 'T'],
      ['A capsule wardrobe needs more than a hundred items.', 'F'],
      ['Susie Faux had a shop in London.', 'T'],
      ['Karan wore only black for all of her life.', 'NG']
    ]),
    mcq([
      Q('I have ___ clothes in my wardrobe, so it is easy to choose.', ['a few', 'a little', 'much'], 0),
      Q('There is ___ space in my wardrobe.', ['a few', 'a lot of', 'many'], 1),
      Q('How ___ pairs of shoes do you have?', ['much', 'many', 'a lot'], 1)
    ], 'Language focus: quantifiers'),
    quest('Open the page. Find one more fact about the capsule wardrobe.', 8),
    write('Choose five pieces for your own capsule wardrobe. Say why you chose them.', 40,
      ['I listed five pieces.', 'I used **versatile** or **interchangeable**.'],
      'I would choose a pair of jeans, a white shirt, a grey sweater, a black coat and a pair of white trainers. All of them are versatile and go together. I can wear them to work or to meet friends.')
  ]
});

D({
  tag: 'Trend', title: 'Why do trends come back?', kicker: 'High-vis jackets, Y2K and the twenty-year rule.',
  text: [
    'Some stylists say that trends come back about every twenty years. People who grew up with a style become the designers and buyers of the next generation. The nineties and early two-thousands, or **Y2K**, are **revived** now.',
    'Trends can start in surprising places. In a BBC programme, a fashion editor talks about why people wear bright high-visibility jackets: they want to be **on-trend**, even if the jacket does not look good on them. Social media makes the cycle faster: a **micro-trend** can start on Monday and end at the weekend.'
  ],
  tasks: [
    gap(['Y2K', 'revived', 'on-trend', 'micro-trend', 'generation', 'cycle'], [
      'The late 1990s and early 2000s are called ___.',
      'An old style that comes back is ___.',
      'People wear a jacket to be ___, which means fashionable.',
      'A ___ can be over in a week.',
      'Social media makes the ___ faster.'
    ], ['Y2K', 'revived', 'on-trend', 'micro-trend', 'cycle']),
    tf([
      ['Some stylists say trends return about every twenty years.', 'T'],
      ['Social media makes trends last longer.', 'F'],
      ['People wear high-vis jackets to be on-trend.', 'T'],
      ['High-vis jackets are the most expensive clothes.', 'NG']
    ]),
    mcq([
      Q('Trends come back, ___ they are not always the same.', ['but', 'because', 'so'], 0),
      Q('Social media makes trends faster, ___ people see them everywhere.', ['although', 'because', 'but'], 1),
      Q('I like the jacket, ___ it does not suit me.', ['although', 'because', 'so'], 0)
    ], 'Language focus: linking words'),
    quest('Open the page. Find one more example of an old trend that came back.', 8),
    write('Which old trend would you like to see again? Why?', 40,
      ['I named the trend.', 'I gave a reason with **because** or **although**.'],
      'I would like to see big sunglasses from the 1970s again, because they are fun and they look good on many people. Although they are old, they still feel fresh.')
  ]
});

D({
  tag: 'Cover', title: 'A cover that made history', kicker: 'August 1974 and the question of who gets seen.',
  text: [
    'In August 1974, Beverly Johnson was the first African-American model on the cover of American Vogue. People often call it a turning point: it changed the American idea of beauty, and by 1975 big designers used Black models regularly.',
    'But progress has not been smooth. Critics still ask who is on magazine covers, who takes the photos, who runs the **fashion houses**, and which bodies, ages and skin tones we see. Brands now talk about **inclusivity** and **diversity**, but real change means that different people make the decisions.'
  ],
  tasks: [
    gap(['fashion houses', 'inclusivity', 'diversity', 'turning point', 'regularly', 'critics'], [
      'The cover was a ___ for the fashion world.',
      'Big designers used Black models ___ by 1975.',
      '___ are people who give an opinion about something.',
      'Old ___ like Dior and Chanel make luxury clothes.',
      'Brands talk about ___, but real change is slow.'
    ], ['turning point', 'regularly', 'critics', 'fashion houses', 'inclusivity']),
    tf([
      ['Beverly Johnson was on the cover in 1974.', 'T'],
      ['Progress has been smooth and complete.', 'F'],
      ['Critics ask who makes the decisions in fashion.', 'T'],
      ['Beverly Johnson was born in Paris.', 'NG']
    ]),
    mcq([
      Q('She ___ the first Black model on the cover.', ['was', 'is', 'has been'], 0),
      Q('Critics said: "Brands ___ more people."', ['must include', 'must to include', 'must including'], 0),
      Q('She said that the cover ___ important.', ['was', 'is being', 'were'], 0)
    ], 'Language focus: reported speech'),
    quest('Open the page. Find one more fact about Beverly Johnson.', 8),
    write('Who should be on a magazine cover? Write two or three sentences.', 40,
      ['I gave my opinion.', 'I used **diversity** or **inclusivity**.'],
      'I think the cover should show many different people, not only young and thin models. Diversity makes magazines more interesting, because readers can see themselves. I would like to see older people too.')
  ]
});

D({
  tag: 'Editor', title: 'Your issue', kicker: 'Twenty-three doors later, you are the editor.',
  src: null,
  text: [
    'You started on the runway and visited icons, factories, new materials and trends. You met a tailor, a designer, a museum, a movement and a model who changed a cover. Now you decide what goes into an issue.',
    'An editor has to choose: what is **timeless**, what is **on-trend**, and what is only **hype**? Use what you know and your own taste to write the first page of your magazine.'
  ],
  tasks: [
    gap(['timeless', 'on-trend', 'hype', 'editor', 'issue', 'choose'], [
      'A trench coat is ___: it never goes out of style.',
      'A style that is popular right now is ___.',
      'A lot of excitement that does not last is ___.',
      'The person who decides what goes into a magazine is the ___.'
    ], ['timeless', 'on-trend', 'hype', 'editor']),
    mcq([
      Q('I ___ to wear the same coat for ten years.', ['want', 'wanting', 'wants to be'], 0),
      Q('If I were the editor, I ___ a very old model on the cover.', ['will put', 'would put', 'put'], 1)
    ], 'Language focus: review'),
    write('You are the editor. Write the first page of your magazine. Say what the issue is about and name three things inside. Use at least four words or phrases from the doors.', 60,
      ['I said what the issue is about.', 'I used at least four words or phrases from the doors.', 'I used one conditional or one linking word.'],
      'Welcome to our new issue! This month we ask: what is timeless and what is only hype? Inside you will find a story about vintage jackets, a guide to a small capsule wardrobe and an interview with a young designer. I think good style does not need a lot of money, and if you look after your clothes, they will look after you.'),
    write('Write a short thank-you note to the Drop 24 team, or tell us what you liked best.', 25,
      ['I wrote at least two sentences.'],
      'Thank you for the 24 doors! I liked the door about Harajuku best because I learned a lot of new words. I will keep my word list and practise it.')
  ]
});

(function(){ var TY={"1": [["groups of new clothes that a designer shows each season", "collections"], ["the long stage where models walk to show clothes", "runway"], ["people who choose what a shop will sell", "buyers"]], "2": [["a period of sadness after someone dies, often shown by wearing black", "mourning"], ["a soft, stretchy fabric", "jersey"], ["extra things like bags, hats and jewellery", "accessories"]], "3": [["small metal pins that hold cloth together", "rivets"], ["an official right to be the only person who makes an invention", "patent"]], "4": [["pulled in tightly at the waist", "cinched"], ["gave something a name", "christened"], ["limited by the government, so you can only buy a little", "rationed"]], "5": [["the lower edges of skirts and dresses", "hemlines"], ["make something well known and liked", "popularise"], ["something people do not agree about", "disputed"]], "6": [["about choosing and caring for objects in a museum", "curatorial"], ["a public show of art or objects", "exhibition"], ["things that a museum buys or receives for its collection", "acquisitions"]], "9": [["responsible for what you do and ready to explain it", "accountable"], ["fell down suddenly", "collapsed"]], "10": [["the ability to follow a product back to where it was made", "traceability"], ["the small piece of cloth or paper in clothes with information", "label"]], "11": [["something expensive and special that you do not really need", "luxury"], ["the root-like part of a mushroom", "mycelium"]], "12": [["old and of good quality, from an earlier time", "vintage"], ["promise seriously to do something", "pledge"]], "13": [["a Japanese word for cute", "kawaii"], ["record something with photos or writing", "document"], ["ideas about what is beautiful", "aesthetics"]], "14": [["short, strong phrases on clothes or posters", "slogans"], ["make people angry or shocked on purpose", "provoke"], ["usual rules about how things are done", "conventions"]], "16": [["show or be a sign of something", "reflect"], ["a darker version of a colour", "shade"], ["soft and not bright", "muted"]], "18": [["the feeling of being relaxed and not in pain", "comfort"], ["the way a person thinks, feels and behaves", "personality"]], "19": [["people who buy things and sell them again for more money", "resellers"], ["a product that two brands make together", "collaboration"]], "20": [["a young person who learns a job by working with an expert", "apprentice"], ["the skill of making well-fitting clothes, especially suits", "tailoring"], ["an exhibition that shows the whole career of an artist", "retrospective"]], "21": [["able to be swapped with each other", "interchangeable"], ["useful in many different ways", "versatile"]], "23": [["making sure that different kinds of people are included", "inclusivity"], ["a mix of many different kinds of people", "diversity"]]};
X.doors.forEach(function(d){ var m=TY[d.n]; if(!m) return;
  var t={t:'type',title:'Type the word',qs:m.map(function(p){return {q:p[0]+' (first letter: '+p[1].charAt(0)+')',a:[p[1]]};})};
  var qi=-1; d.tasks.forEach(function(x,i){ if(x.t==='quest') qi=i; });
  d.tasks.splice(qi>-1?qi:d.tasks.length-1,0,t);
});})();

window.DROP = window.DROP || {};
window.DROP.B1 = { rate: 0.95, doors: X.doors };
})();
