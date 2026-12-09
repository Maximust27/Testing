// Outer groups animate; inner groups retain their individually art-directed poses.
// Ordered pieces share a visual floor, with deliberate contact, overlap and edge crop.
const glyphs = [
 {letter:"P",x:29,y:220,r:-15,s:242,w:107,c:"#383838"},
 {letter:"R",x:116,y:202,r:29,s:223,w:113,c:"#363636"},
 {letter:"A",x:220,y:234,r:-42,s:182,w:124,c:"#3a3a3a"},
 {letter:"D",x:302,y:217,r:10,s:233,w:123,c:"#343434"},
 {letter:"I",x:374,y:231,r:-24,s:208,w:56,c:"#3c3c3c"},
 {letter:"P",x:445,y:213,r:61,s:233,w:111,c:"#383838"},
 {letter:"A",x:543,y:245,r:-4,s:170,w:122,c:"#303030"},
 {letter:"D",x:659,y:226,r:-34,s:245,w:136,c:"#383838"},
 {letter:"A",x:765,y:240,r:21,s:206,w:124,c:"#333333"},
 {letter:"H",x:849,y:216,r:-12,s:236,w:118,c:"#3b3b3b"},
 {letter:"N",x:945,y:231,r:34,s:230,w:121,c:"#353535"},
 {letter:"A",x:1040,y:243,r:-19,s:199,w:120,c:"#3a3a3a"},
 {letter:"F",x:1161,y:220,r:15,s:244,w:114,c:"#343434"},
] as const;
export function ScatteredWordmark(){
 return <div className="wordmark-art">
  <svg viewBox="0 0 1200 247" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Pradipa D Ahnaf, scattered typography">
   <g className="wordmark-glyphs" textAnchor="middle">{glyphs.map((g,index)=><g key={index} className="glyph-drop"><g transform={`rotate(${g.r} ${g.x} ${g.y-g.s*.4})`}><text x={g.x} y={g.y} fontSize={g.s} textLength={g.w} lengthAdjust="spacingAndGlyphs" fill={g.c}>{g.letter}</text></g></g>)}</g>
  </svg>
  <small className="copyright">© 2026 PRADIPA D AHNAF — ALL RIGHTS RESERVED</small>
 </div>;
}
