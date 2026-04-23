import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'src/data/jlpt-exam.json'), 'utf-8'));
data.push({
  level: "N1", section: "Reading",
  question: "\u300c\u3053\u306e\u30a2\u30fc\u30c6\u30a3\u30b9\u30c8\u306e\u5275\u4f5c\u30d7\u30ed\u30bb\u30b9\u306f\u3001\u65e5\u5e38\u306e\u89b3\u5bdf\u306b\u57fa\u3065\u304f\u30c7\u30c3\u30b5\u30f3\u6ce8\u610f\u7684\u306a\u30a2\u30d7\u30ed\u30fc\u30c1\u3067\u3042\u308b\u3002\u4e00\u898b\u30e9\u30f3\u30c0\u30e0\u306b\u898b\u3048\u308b\u8272\u306e\u914d\u7f6e\u306f\u3001\u5b9f\u969b\u306b\u306f\u614b\u3005\u306e\u8981\u7d20\u3092\u8a08\u7b97\u3057\u3066\u5c0e\u304d\u51fa\u3055\u308c\u305f\u3082\u306e\u3067\u3042\u308b\u3002\u300d\n\u3053\u306e\u30a2\u30fc\u30c6\u30a3\u30b9\u30c8\u306e\u5275\u4f5c\u30d7\u30ed\u30bb\u30b9\u306f\u4f55\u3067\u3059\u304b\u3002",
  options: [
    {text: "\u6a5f\u68b0\u7684\u306a\u8272\u306e\u751f\u6210", correct: false},
    {text: "\u65e5\u5e38\u306e\u89b3\u5bdf\u306b\u57fa\u3065\u304f\u8a08\u7b97\u6e32\u304d\u51fa\u3057", correct: true},
    {text: "\u53e4\u4ee3\u306e\u30c6\u30af\u30cb\u30c3\u30af\u306e\u518d\u73fe", correct: false},
    {text: "\u4ed6\u306e\u30a2\u30fc\u30c6\u30a3\u30b9\u30c8\u306e\u6a21\u50cd", correct: false}
  ],
  explanation: "The artist's creative process is a calculated approach based on daily observation. The seemingly random color arrangement is actually carefully calculated."
});
fs.writeFileSync(path.join(__dirname, 'src/data/jlpt-exam.json'), JSON.stringify(data, null, 2));
console.log(`Total: ${data.length}`);
console.log('N5:', data.filter(q => q.level === 'N5').length);
console.log('N4:', data.filter(q => q.level === 'N4').length);
console.log('N3:', data.filter(q => q.level === 'N3').length);
console.log('N2:', data.filter(q => q.level === 'N2').length);
console.log('N1:', data.filter(q => q.level === 'N1').length);
