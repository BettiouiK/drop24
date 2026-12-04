/* Drop 24 · B2 video listening. Each entry adds two tasks to a door, before its final writing task. */
(function () {
window.VID = window.VID || {};
function mcq(video, title, qs) { return { t: 'mcq', title: title, video: video, qs: qs }; }
function tf(video, title, qs) { return { t: 'tf', title: title, video: video, qs: qs }; }
function Q(q, o, a) { return { q: q, o: o, a: a }; }
function T(q, a) { return { q: q, a: a }; }

var bbc = { id: '3-icphihD6Y', start: 0, end: 295, title: 'Could you give up fast fashion? 6 Minute English', ch: 'BBC Learning English' };
var dw = { id: 'oe3Vwnnp-VA', start: 0, end: 270, title: 'Vegan mushroom leather fashion from Indonesia | Global Ideas', ch: 'DW News' };
var vg = { id: '-A-tUkDgblo', start: 0, end: 290, title: 'Beverly Johnson Tells The Story of Her Groundbreaking Vogue Cover', ch: 'Vogue' };

var vox = { id: 'VaS-iVwaOLw', start: 0, end: 285, title: 'The lies that sell fast fashion', ch: 'Vox' };
var fb = { id: 'dhiDDghMGKE', start: 0, end: 270, title: 'The Birkin Bag\u2019s Iconic History And Why It\u2019s So Expensive', ch: 'Forbes' };

window.VID.B2 = {
  8: [
    mcq(vox, 'Listening: the main points (fast speech, a challenge)', [
      Q('What is the main question of this part of the video?', ['Why do we keep buying fast fashion even though we know it is bad?', 'How can you start your own clothing brand?', 'Which shop sells the best jeans?'], 0),
      Q('What is the problem with the \u201cactual cost\u201d of clothes, according to the speaker?', ['It is usually kept hidden from buyers', 'It is always lower than the price', 'It is the same for every brand'], 0),
      Q('Which company is said to make about 1.5 million new styles a year?', ['Gap', 'Shein', 'Zara'], 1)
    ]),
    tf(vox, 'Listening: true, false or not given?', [
      T('The speaker says that people, not robots, make every piece of clothing.', 'T'),
      T('A 2023 report found that 45% of major brands have not published their supplier list.', 'T'),
      T('Most major brands say how many of their workers earn a living wage.', 'F'),
      T('Gap makes about 12,000 styles a year, and H&M and Zara make more than double that.', 'T'),
      T('In 2018 the average American bought 68 new items of clothing a year.', 'T'),
      T('Shein plans to open shops in every US state.', 'NG')
    ])
  ],
  15: [
    mcq(fb, 'Listening: the main points', [
      Q('How did Herm\u00e8s begin?', ['As a harness workshop in 1837', 'As a handbag shop in 1984', 'As an auction house in 2018'], 0),
      Q('How did the idea for the Birkin start?', ['Jane Birkin\u2019s bag fell open on a flight and she talked to a Herm\u00e8s executive', 'A designer saw a bag in a film', 'A shop asked customers to vote'], 0),
      Q('What do the experts say is special about the Birkin\u2019s shape?', ['It changes every year', 'It has stayed the same since the 1980s', 'It is different for every customer'], 1)
    ]),
    tf(fb, 'Listening: true, false or not given?', [
      T('Herm\u00e8s started making handbags as part of a plan to stay relevant when the car was invented.', 'T'),
      T('Jane Birkin was sitting next to a Herm\u00e8s executive on a flight.', 'T'),
      T('Every year Herm\u00e8s brings out a Birkin with a completely new shape.', 'F'),
      T('The Kelly bag has kept the same form since the 1930s.', 'T'),
      T('A Himalaya Kelly was sold at auction for roughly 350,000.', 'T'),
      T('Jane Birkin still owns the very first bag.', 'NG')
    ])
  ],
  11: [
    mcq(dw, 'Listening: the main points', [
      Q('Where does the report take place?', ['Near Bandung, on the island of Java', 'In a leather factory in Italy', 'On a mushroom farm in Japan'], 0),
      Q('What do the producers feed the mushrooms with?', ['Sawdust from a wood mill', 'Cotton and wool', 'Plastic waste'], 0),
      Q('How does the water use compare with normal leather production?', ['It is about the same', 'It is less than one tenth', 'It is twice as much'], 1)
    ]),
    tf(dw, 'Listening: true, false or not given?', [
      T('The company started in 2012 as a startup for gourmet mushrooms and then moved to mycelium.', 'T'),
      T('The mycelium needs several months before it can be harvested.', 'F'),
      T('Mycelium shoes are already sold in shops all over the world.', 'F'),
      T('The company has orders for as far ahead as 2027.', 'T'),
      T('The team has grown from five employees to thirty.', 'T'),
      T('The company plans to open a factory in Europe.', 'NG')
    ])
  ],
  12: [
    mcq(bbc, 'Listening: the main points', [
      Q('What is the programme mainly about?', ['Why people buy so many clothes and wear them only a few times', 'How to wash clothes without damaging the sea', 'The history of famous fashion houses'], 0),
      Q('According to Lauren Bravo, why have clothes become cheaper?', ['Shops use less fabric than before', 'Production is moved to places where it costs less', 'People earn more money than their parents did'], 1),
      Q('What does she say pushes some people to buy new outfits?', ['Television adverts', 'Pressure from social media and friends', 'Falling prices in the sales'], 1)
    ]),
    tf(bbc, 'Listening: true, false or not given?', [
      T('Neil says he is wearing a shirt that he bought seven years ago.', 'T'),
      T('Neil guesses the right number of items sent to landfill.', 'F'),
      T('The correct answer to the quiz question is 2.3 billion items.', 'F'),
      T('Lauren says there is an invisible pressure when all your friends do the same.', 'T'),
      T('The presenters say some people now buy second-hand or vintage clothes, or mend what they have.', 'T'),
      T('Georgina plans to give up shopping for a year.', 'NG')
    ])
  ],
  23: [
    mcq(vg, 'Listening: the main points', [
      Q('What did Beverly Johnson\u2019s parents do?', ['Her father was a steel worker and her mother was a nurse', 'Both were teachers', 'Her father was a photographer and her mother was a model'], 0),
      Q('Which magazine was the only one in the house when she was a child?', ['Vogue', 'Ebony', 'Glamour'], 1),
      Q('Who phoned the number and arranged the first meeting at Cond\u00e9 Nast?', ['Her mother', 'Her father', 'A teacher'], 0)
    ]),
    tf(vg, 'Listening: true, false or not given?', [
      T('As a teenager she wanted to become a lawyer.', 'T'),
      T('Her father was happy about the idea of modelling from the start.', 'F'),
      T('At the beginning there were many Black make-up artists on fashion shoots.', 'F'),
      T('A modelling agent told her she would never be on the cover of Vogue.', 'T'),
      T('She changed to the agency Wilhelmina.', 'T'),
      T('She won a medal at the junior Olympics.', 'NG')
    ])
  ]
};
})();
