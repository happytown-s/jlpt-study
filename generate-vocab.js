const fs = require('fs');
const vocab = [];
function add(w,r,m,l,p,rm,ex) {
  vocab.push({word:w,reading:r,meaning:m,level:l,pos:p,romaji:rm,examples:ex.map(e=>({jp:e[0],en:e[1],romaji:e[2]}))});
}
// Load parts from separate files
const parts = [
  require('./src/data/_vocab_n5.cjs'),
  require('./src/data/_vocab_n4.cjs'),
  require('./src/data/_vocab_n3.cjs'),
  require('./src/data/_vocab_n2.cjs'),
  require('./src/data/_vocab_n1.cjs'),
];
parts.forEach(arr => arr.forEach(v => vocab.push(v)));
const words = new Set();
vocab.forEach(v => {
  if(words.has(v.word)) console.error('DUPLICATE:', v.word, v.level);
  words.add(v.word);
});
console.log('Total vocab:', vocab.length, 'unique:', words.size);
fs.writeFileSync('./src/data/vocab.json', JSON.stringify(vocab, null, 2), 'utf8');
console.log('Wrote vocab.json');
