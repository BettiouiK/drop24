/* Drop 24 · B2 vocabulary cards. V(door, word, pos, definition, example, russian, insider?) */
(function () {
window.VOC = window.VOC || {};
var L = [];
function V(d, w, pos, def, ex, ru, ins) { L.push({ d: d, w: w, pos: pos, def: def, ex: ex, ru: ru, ins: !!ins }); }

V(1,'collections','noun','a designer’s group of new clothes for one season','The brand showed its new collections in Paris.','коллекции');
V(1,'runway','noun','the long stage where models walk to show clothes','She walked down the runway in a red coat.','подиум');
V(1,'buyers','noun','people who decide what a shop will sell','Buyers visit the shows to decide what to order.','закупщики (байеры)');
V(1,'front row','noun','the best seats at a fashion show, kept for important guests','The editor sat in the front row.','первый ряд');
V(1,'show-stopper','noun','an outfit or a moment so impressive that everyone stops to look','Her gold coat was the show-stopper of the night.','«бомба», вещь, от которой все замирают',1);

V(2,'mourning','noun','the time after a death when people show their sadness, often by wearing black','Widows wore black during mourning.','траур');
V(2,'jersey','noun','soft, stretchy fabric used for clothes','Chanel made simple dresses from jersey.','джерси, трикотаж');
V(2,'cuts','noun','the shapes and styles in which clothes are made','I like the simple cuts of her jackets.','крой');
V(2,'accessories','noun','extra things such as bags, belts or jewellery that go with clothes','Pearls and a hat were her favourite accessories.','аксессуары');
V(2,'wardrobe staple','noun','a basic item that you wear all the time and that goes with everything','A black dress is a wardrobe staple.','базовая вещь гардероба',1);

V(3,'rivets','noun','small metal pins that hold two pieces of material together','The rivets stop the pockets from tearing.','заклёпки');
V(3,'lot number','noun','a number that identifies a product or a batch','The jeans got the lot number 501.','номер партии (модель)');
V(3,'broken-in','adjective','soft and comfortable because it has been worn many times','I love my broken-in jeans.','разношенный, удобный от носки',1);

V(4,'cinched','adjective','pulled in tightly, especially at the waist','The dress had a cinched waist.','затянутый, подчёркнутый (о талии)');
V(4,'christened','verb','gave something a name','A journalist christened the style the New Look.','окрестил, дал название');
V(4,'rationed','adjective','allowed only in small, fixed amounts','Cloth was still rationed after the war.','нормированный, по карточкам');
V(4,'adopted','verb','began to use or wear something new','The princess adopted the style.','переняла, стала носить');
V(4,'head-turner','noun','a person or thing that makes people look twice','That red coat is a real head-turner.','вещь или человек, от которого не оторвать глаз',1);

V(5,'credited with','phrase','said to be the person who did or invented something','She is credited with inventing the miniskirt.','считается автором');
V(5,'popularise','verb','to make something liked by many people','Magazines helped popularise the style.','популяризировать');
V(5,'hemline','noun','the bottom edge of a skirt or dress','The hemline went up in the sixties.','длина подола');
V(5,'disputed','adjective','something that people disagree about','Who invented it is still disputed.','спорный');
V(5,'throwback','noun','something that reminds you of an earlier time','These boots are a throwback to the nineties.','отсылка к прошлому, «привет из прошлого»',1);

V(6,'curatorial','adjective','connected with choosing and looking after objects in a museum','She works in the curatorial department.','кураторский');
V(6,'exhibition','noun','a public show of art or objects','The new exhibition opens in May.','выставка');
V(6,'acquisitions','noun','things that a museum or a company buys or receives','The museum shows its latest acquisitions.','приобретения (пополнение коллекции)');
V(6,'statement piece','noun','a bold item that people notice at once','A huge necklace can be a statement piece.','акцентная вещь',1);

V(7,'athlete-endorsed','adjective','recommended or advertised by a sports star','He collected athlete-endorsed shoes.','с именем спортсмена, с его рекламой');
V(7,'status symbols','noun','things that show that you are rich or important','Rare trainers became status symbols.','символы статуса');
V(7,'kicks','noun','informal word for trainers or sneakers','Nice kicks! Are they new?','кроссы (сленг)',1);

V(8,'outsourced','adjective','given to another company, often in another country','Production was outsourced to factories abroad.','переданный подрядчикам (аутсорс)');
V(8,'second-hand','adjective','already used by someone else','She buys second-hand clothes online.','бывший в употреблении, секонд-хенд');
V(8,'mend','verb','to repair something that is torn or broken','I can mend a torn sleeve.','чинить');
V(8,'thrifting','noun','looking for cheap second-hand clothes in charity or vintage shops','We went thrifting on Saturday.','поход по секонд-хендам (сленг)',1);

V(9,'accountable','adjective','responsible for what you do and ready to explain it','Brands should be accountable for their factories.','подотчётный, несущий ответственность');
V(9,'supply chains','noun','all the steps and companies that make a product and bring it to the shops','Long supply chains make it hard to check conditions.','цепочки поставок');
V(9,'sweatshop','noun','a factory with very low pay and bad working conditions','The report described a sweatshop with no fire exits.','потогонное производство',1);

V(10,'traceability','noun','the ability to follow a product back to where it was made','Traceability shows where a T-shirt was sewn.','прослеживаемость (происхождения товара)');
V(10,'greenwashing','noun','pretending that a product is better for the environment than it really is','That advert is just greenwashing.','гринвошинг, «зелёный» маркетинг',1);

V(11,'cruelty-free','adjective','made without hurting animals','The brand sells cruelty-free bags.','без жестокого обращения с животными');
V(11,'luxury','noun','something very expensive and special','Silk is still a luxury for many people.','роскошь');
V(11,'plant-based','adjective','made from plants and not from animals','She wears plant-based leather shoes.','растительного происхождения',1);

V(12,'vintage','adjective','old and of good quality, often from an earlier period','She wears vintage dresses from the 1960s.','винтажный');
V(12,'making do with','phrase','managing with what you already have','I am making do with my old coat this winter.','обходиться тем, что есть');
V(12,'swap','verb','to exchange one thing for another','We swap clothes with friends every spring.','меняться, обмениваться');
V(12,'hand-me-downs','noun','clothes that are passed from older people to younger ones','Most of my clothes are hand-me-downs.','вещи с чужого плеча (от старших)');
V(12,'pledge','verb','to promise something seriously','I pledge to buy nothing new this month.','торжественно обещать');
V(12,'throw away','phrasal verb','to put something in the bin','Do not throw away a coat just because it is old.','выбрасывать');
V(12,'preloved','adjective','second-hand, said in a friendly way','I only buy preloved dresses.','«с историей», б/у (дружелюбно)',1);

V(13,'kawaii','adjective','the Japanese word for cute','The kawaii style uses pastel colours and soft toys.','каваи, «милый»');
V(13,'document','verb','to record something in photos or writing','He began to document street style.','документировать, фиксировать');
V(13,'aesthetics','noun','ideas about what looks beautiful or attractive','Harajuku mixes many aesthetics.','эстетика');
V(13,'street style','noun','what ordinary people wear in the street, often photographed','She takes photos of street style.','уличный стиль',1);

V(14,'slogans','noun','short, strong phrases on clothes or posters','The T-shirts carried angry slogans.','лозунги, слоганы');
V(14,'provoke','verb','to cause a strong reaction on purpose','Punk clothes were made to provoke.','провоцировать');
V(14,'conventions','noun','accepted rules about how people usually behave','Punks ignored the conventions of fashion.','условности, общепринятые правила');
V(14,'DIY','adjective','made or done by yourself, not bought (do-it-yourself)','Punk had a DIY spirit.','«сделай сам»',1);

V(15,'waiting list','noun','a list of people who want to buy something when it becomes available','There was a long waiting list for the bag.','лист ожидания');
V(15,'it bag','noun','the bag that everyone wants this season','That year, the it bag was a tiny red purse.','«та самая» сумка сезона',1);

V(16,'cue','noun','a signal that tells people what to do next','The colour of the year is a cue for designers.','сигнал, подсказка');
V(16,'reflect','verb','to show or express something','Colours reflect the mood of the time.','отражать');
V(16,'hue','noun','the colour itself, such as red or blue','The hue is blue, but the shade is dark.','оттенок (сам цвет)');
V(16,'shade','noun','a darker version of a colour','Navy is a dark shade of blue.','тон (более тёмный)');
V(16,'tint','noun','a lighter version of a colour','Pink is a tint of red.','светлый тон');
V(16,'muted','adjective','soft and not bright','She likes muted colours like beige and grey.','приглушённый');
V(16,'pop of colour','noun','one bright detail in a plain outfit','A red scarf adds a pop of colour.','яркий цветовой акцент',1);

V(17,'dress code','noun','rules about what to wear to an event or a place','The dress code for the party is black tie.','дресс-код');
V(17,'white tie','noun','the most formal dress code: a tailcoat for men and a long gown for women','White tie means a tailcoat and a bow tie.','вайт-тай (самый формальный дресс-код)');
V(17,'black tie','noun','a formal dress code with a dinner jacket or an evening dress','Black tie is less formal than white tie.','блэк-тай');
V(17,'business casual','noun','smart work clothes without a suit','Business casual means a shirt and tidy trousers.','деловой кэжуал');
V(17,'smart casual','noun','neat but relaxed clothes, looser than business casual','Smart casual allows clean jeans.','смарт-кэжуал');
V(17,'snap judgements','noun','opinions that you form very quickly','People make snap judgements in seconds.','поспешные суждения, первое впечатление');
V(17,'scruffy','adjective','untidy and not clean-looking','He looked scruffy in his old coat.','неряшливый');
V(17,'out of place','phrase','not suitable for the situation','A suit at a beach party feels out of place.','не к месту');
V(17,'dress to impress','idiom','to wear smart clothes to make a good impression','For the interview, dress to impress.','одеться так, чтобы произвести впечатление',1);

V(18,'gender-neutral','adjective','not made only for men or only for women','The shop sells gender-neutral hoodies.','унисекс, вне гендера');
V(18,'androgynous','adjective','mixing male and female looks','His androgynous style often appears in magazines.','андрогинный',1);

V(19,'drop','noun','a limited release of new products on a set day','The next drop is on Thursday.','дроп, ограниченный релиз');
V(19,'hype','noun','a lot of excitement and publicity about something','The hype made the sneakers sell out.','ажиотаж, шумиха');
V(19,'collaboration','noun','a product made together by two brands or people','The collaboration sold out in an hour.','коллаборация');
V(19,'resellers','noun','people who buy things in order to sell them again for more money','Resellers buy limited sneakers and sell them online.','перекупщики');
V(19,'flex','verb','to show off something you own','He likes to flex his new jacket.','хвастаться, «флексить»',1);

V(20,'apprentice','noun','a person who learns a job by working for an expert','He started as an apprentice on Savile Row.','подмастерье, ученик');
V(20,'tailoring','noun','the skill of making clothes that fit well, especially suits','Her tailoring is perfect.','портновское мастерство');
V(20,'retrospective','noun','an exhibition that looks back at an artist’s whole career','The museum opened a McQueen retrospective.','ретроспектива');
V(20,'avant-garde','adjective','very new and experimental','His shows were avant-garde.','авангардный',1);

V(21,'capsule wardrobe','noun','a small group of clothes that all go well together','She packed a capsule wardrobe for the trip.','капсульный гардероб');
V(21,'interchangeable','adjective','able to be swapped with other things of the same kind','The pieces are interchangeable.','взаимозаменяемый, легко сочетаемый');
V(21,'versatile','adjective','useful in many different ways','A white shirt is versatile.','универсальный');
V(21,'mix and match','phrase','to combine different items in new ways','You can mix and match these pieces.','миксовать, комбинировать',1);

V(22,'Y2K','noun','the late 1990s and early 2000s, as a fashion style','Y2K fashion has low-rise jeans and tiny bags.','стиль конца 90-х – 2000-х (Y2K)');
V(22,'revived','adjective','brought back into use after a time','Low-rise jeans were revived last year.','возрождённый');
V(22,'on-trend','adjective','fashionable at the moment','Those boots are very on-trend.','в тренде');
V(22,'micro-trend','noun','a trend that lasts only a few weeks or days','A micro-trend can end within days.','микротренд');
V(22,'fit check','noun','a short photo or video that shows your outfit','She posts a fit check every morning.','показ образа в фото/видео (сленг)',1);

V(23,'fashion houses','noun','companies that design and sell expensive clothes','Old fashion houses are changing.','дома моды');
V(23,'inclusivity','noun','making sure that all kinds of people are included','The brand talks about inclusivity.','инклюзивность');
V(23,'diversity','noun','a mix of different kinds of people','The cover shows more diversity.','разнообразие');
V(23,'glossy','noun','a magazine printed on shiny paper','She appeared on the cover of a glossy.','глянцевый журнал',1);

V(24,'timeless','adjective','not going out of fashion','A trench coat is timeless.','вне времени, не выходящий из моды');
V(24,'OOTD','noun','“outfit of the day”, a social media post showing what you wear','She posts an OOTD every day.','«образ дня» (пост в соцсетях)',1);

V(7,'popularity','noun','the state of being liked by many people','The shoe\u2019s popularity grew every year.','популярность');
V(18,'comfort','noun','the feeling of being relaxed and free from pain or worry','I choose clothes for comfort, not for labels.','комфорт');
V(18,'personality','noun','the way a person thinks, feels and behaves, which makes them different from others','Her clothes show her personality.','характер, индивидуальность');
V(20,'drama','noun','excitement, strong emotion or a theatrical effect','His shows were full of drama.','драматизм, театральность');
window.VOC.B2 = L;
})();
