/* Drop 24 · B1 video listening (same real videos, simpler questions). */
(function () {
window.VID = window.VID || {};
function mcq(video, title, qs) { return { t: 'mcq', title: title, video: video, qs: qs }; }
function tf(video, title, qs) { return { t: 'tf', title: title, video: video, qs: qs }; }
function Q(q, o, a) { return { q: q, o: o, a: a }; }
function T(q, a) { return { q: q, a: a }; }
var bbc = { id: '3-icphihD6Y', start: 0, end: 295, title: 'Could you give up fast fashion? 6 Minute English', ch: 'BBC Learning English' };
var dw = { id: 'oe3Vwnnp-VA', start: 0, end: 270, title: 'Vegan mushroom leather fashion from Indonesia | Global Ideas', ch: 'DW News' };
var vg = { id: '-A-tUkDgblo', start: 0, end: 290, title: 'Beverly Johnson Tells The Story of Her Groundbreaking Vogue Cover', ch: 'Vogue' };

window.VID.B1 = {
  11: [
    mcq(dw, 'Listening: the main points', [
      Q('Where is the report?', ['On the island of Java', 'In Italy', 'In Japan'], 0),
      Q('What do the producers feed the mushrooms with?', ['Sawdust', 'Plastic', 'Cotton'], 0),
      Q('Compared with normal leather, how much water does this material use?', ['The same', 'Much less', 'Twice as much'], 1)
    ]),
    tf(dw, 'Listening: true, false or not given?', [
      T('The company started in 2012.', 'T'),
      T('Mycelium shoes are already sold in shops all over the world.', 'F'),
      T('The team has grown from five to thirty people.', 'T'),
      T('The company wants to open a factory in Europe.', 'NG')
    ])
  ],
  12: [
    mcq(bbc, 'Listening: the main points', [
      Q('What is the programme about?', ['Why people buy many clothes and wear them only a few times', 'How to wash clothes', 'Famous fashion houses'], 0),
      Q('Why have clothes become cheaper, according to Lauren Bravo?', ['Production moved to places where it costs less', 'Shops use less cloth', 'People earn more money'], 0),
      Q('What makes some people buy new clothes?', ['Pressure from friends and social media', 'Television adverts', 'Cheaper shops'], 0)
    ]),
    tf(bbc, 'Listening: true, false or not given?', [
      T('Neil is wearing a shirt that he bought seven years ago.', 'T'),
      T('Neil guesses the right number in the quiz.', 'F'),
      T('Some people now buy second-hand or vintage clothes, or mend what they have.', 'T'),
      T('Georgina plans to give up shopping for a year.', 'NG')
    ])
  ],
  23: [
    mcq(vg, 'Listening: the main points', [
      Q('What did Beverly’s father do?', ['He was a steel worker', 'He was a teacher', 'He was a photographer'], 0),
      Q('Which magazine was the only one in the house when she was a child?', ['Vogue', 'Ebony', 'Glamour'], 1),
      Q('Who phoned the number to arrange the first meeting?', ['Her mother', 'Her father', 'A teacher'], 0)
    ]),
    tf(vg, 'Listening: true, false or not given?', [
      T('As a teenager she wanted to become a lawyer.', 'T'),
      T('Her father liked the idea of modelling from the start.', 'F'),
      T('An agent told her she would never be on the cover of Vogue.', 'T'),
      T('She won a medal at the junior Olympics.', 'NG')
    ])
  ]
};
})();
