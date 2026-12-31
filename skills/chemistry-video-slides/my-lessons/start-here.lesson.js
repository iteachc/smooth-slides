// A tiny lesson to copy. Change the words and drawings, build it, open the .html file.
const TITLE='Hydrogen bonding in water';
const CH=['Question','Idea','Summary'];

// slide(chapter number, heading, drawing, text)
// G(1, ...) appears on click 1. cap([[click, 'words'], ...]) is the line under the picture; the next one replaces it.
slide(0,'Why is water a liquid?',
  G(0,lab(360,290,'H2O',P,90)+lab(360,400,'18 g/mol',INK,42))
  +G(1,lab(900,290,'H2S',E,90)+lab(900,400,'34 g/mol',INK,42)),
  cap([[0,'Water boils at 100 °C'],[1,'H₂S is heavier, but it is a gas'],[2,c(HOT,'So what holds water together?')]]));

{ // mol(x, y, atoms, bonds): each atom is id:[right, down, label, colour]. 'a-b' bond, 'a=b' double, 'a.b' dashed
  const w=mol(420,300,{o:[0,0,'O',P],h1:[-.8,.7,'H'],h2:[1.1,0,'H',HOT]},['o-h1','o-h2']);
  const v=mol(790,300,{o:[0,0,'O',P],h1:[.8,-.7,'H'],h2:[.8,.7,'H']},['o-h1','o-h2']);
  slide(1,'What pulls two molecules together?',
    G(0,w.s+lab(420,235,'δ−',P,38)+lab(530,235,'δ+',HOT,38))
    +G(1,v.s+lab(775,235,'δ−',P,38))
    +G(2,L([560,300],[755,300],E,6,'stroke-dasharray="4 14"')),
    cap([[0,'O pulls the shared electrons'],[1,'Another O is δ− too'],[2,c(OK,'δ+ H is pulled to that O: hydrogen bond')]]));
}
summary(2,['O pulls electrons, so H becomes δ+','δ+ H is pulled to the O next door','More pull between molecules: higher boiling point']);
mount();
