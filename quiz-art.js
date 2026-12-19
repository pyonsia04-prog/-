(() => {
  // Original schematic illustrations for visual clues.
  const cat=(color)=>'<path d="M-33 0 L-34 -34 L-12 -22 Q0 -27 12 -22 L34 -34 L33 0 Q34 25 0 28 Q-34 25 -33 0Z" fill="'+color+'" stroke="#34394b" stroke-width="3"/><circle cx="-13" cy="-3" r="4"/><circle cx="13" cy="-3" r="4"/><path d="M-8 13 Q0 9 8 13" fill="none" stroke="#34394b" stroke-width="3"/>';
  const dog='<path d="M-30 -8 L-36 -35 L-13 -23 Q0 -29 14 -23 L35 -35 L30 -8 Q37 25 0 31 Q-37 25 -30 -8Z" fill="#dc9b52" stroke="#593d2e" stroke-width="3"/><path d="M-23 8 Q0 -1 23 8 Q20 26 0 28 Q-20 26 -23 8" fill="#fff0cd"/><circle cx="-13" cy="-4" r="4"/><circle cx="13" cy="-4" r="4"/><path d="M-5 9 Q0 4 5 9 L0 14Z" fill="#34312e"/>';
  const person=(color)=>'<circle cy="-24" r="13" fill="#e9b992" stroke="#34394b" stroke-width="2"/><path d="M-20 29 L-14 -7 Q0 -15 14 -7 L20 29Z" fill="'+color+'" stroke="#34394b" stroke-width="2"/>';
  const at=(x,y,s,shape)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+shape+'</g>';
  const arts={
    'HOF-001':at(160,82,1.55,dog),
    'EX-03':'<path d="M28 133 Q10 92 42 64 Q35 95 59 105 Q40 48 79 20 Q70 72 98 96 L113 133Z M207 133 Q194 96 223 65 Q218 95 241 103 Q225 48 266 20 Q253 75 285 93 L299 133Z" fill="#ee8a42"/><rect x="20" y="129" width="280" height="9" rx="4" fill="#8c6049"/>'+at(160,88,1.25,dog),
    'EX-86':at(160,80,1.6,cat('#b8aa9c'))+'<path d="M130 75 l17 3 M173 78 l17 -3" stroke="#34394b" stroke-width="5"/>',
    'EX-12':at(65,80,1.1,person('#de7695'))+at(160,80,1.1,person('#6094cb'))+at(255,80,1.1,person('#d6a34f'))+'<path d="M174 43 Q200 22 224 43 l-10 -1 m10 1 l-5 -9" fill="none" stroke="#34394b" stroke-width="3"/>',
    'EX-105':at(160,68,1.2,cat('#ad9a7f'))+'<rect x="58" y="105" width="204" height="32" rx="5" fill="#555d72"/>'+Array.from({length:12},(_,i)=>'<rect x="'+(64+i*16)+'" y="110" width="13" height="21" rx="1" fill="#f7f4e9"/>').join(''),
    'EX-119':'<path d="M0 125 Q80 110 160 127 T320 122 V160 H0Z" fill="#e2c492"/><circle cx="145" cy="62" r="32" fill="#edbd99" stroke="#4e4140" stroke-width="3"/><path d="M112 60 Q115 18 149 28 Q174 30 177 48 Q140 33 112 60" fill="#684b3e"/><path d="M113 125 Q118 93 149 94 L185 126" fill="#7198b8"/><path d="M176 105 L210 80" stroke="#edbd99" stroke-width="15" stroke-linecap="round"/><circle cx="218" cy="74" r="13" fill="#edbd99" stroke="#4e4140" stroke-width="3"/>',
    'EX-110':at(160,82,1.55,cat('#78ab60'))+'<path d="M118 104 Q160 126 202 104 Q160 141 118 104Z" fill="#78ab60" stroke="#34394b" stroke-width="3"/><circle cx="137" cy="43" r="13" fill="#78ab60" stroke="#34394b" stroke-width="3"/><circle cx="183" cy="43" r="13" fill="#78ab60" stroke="#34394b" stroke-width="3"/>',
    'EX-101':'<path d="M88 77 Q98 20 160 20 Q229 20 232 82 Q225 139 160 141 Q94 136 88 77Z" fill="#f5ead4" stroke="#34394b" stroke-width="4"/><path d="M108 62 l29 -7 M179 55 l30 7 M113 87 Q159 138 207 87 Q161 111 113 87Z" fill="none" stroke="#34394b" stroke-width="5"/><circle cx="127" cy="71" r="5"/><circle cx="193" cy="71" r="5"/>',
    'EX-108':at(143,100,1.05,person('#7198b8'))+'<path d="M183 37 L231 47 L221 86 L175 76Z" fill="#7fa8c7" stroke="#34394b" stroke-width="3"/><path d="M180 80 Q158 91 157 104 M187 84 Q169 101 167 112" fill="none" stroke="#609dc9" stroke-width="5" stroke-linecap="round"/>',
    'EX-106':at(160,76,1.4,person('#54596e'))+'<path d="M140 88 Q115 105 97 94 M180 88 Q205 105 223 94 M145 117 L126 140 M175 117 L194 140" fill="none" stroke="#54596e" stroke-width="11" stroke-linecap="round"/><path d="M109 135 Q160 153 211 135" fill="none" stroke="#d3a366" stroke-width="5"/>'
  };
  globalThis.MemeQuizArt={ids:Object.keys(arts),svg(id){
    return arts[id]?'<svg viewBox="0 0 320 160" role="img" aria-label="元ネタを示すイラストヒント"><rect width="320" height="160" rx="12" fill="#e7edf5"/>'+arts[id]+'</svg>':'';
  }};
})();
