const fs = require('fs');

const lines = fs.readFileSync(0, 'utf8').trim().split("\r\n");

const tc = lines.slice(1);


const codeforces = new Set('codeforces');
for (const t of tc) {
	console.log(codeforces.has(t) ? 'YES' : 'NO');
}

