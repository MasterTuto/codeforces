const fs = require('fs');

const input = fs.readFileSync(0, 'utf-8').trim().split('\n');

const n = parseInt(input[0]);

let res = '';
for (let i=1; i <= n; i++) {
		const l = input[i];

		const nns = l.split(' ').map(x => parseInt(x))
		const yN = nns.some((x, i) => x === (nns[(i + 1) % 3] + nns[(i+2) % 3]));

		if (res.length) res += '\n';
		res += yN ? 'YES' : 'NO';
}

console.log(res);

