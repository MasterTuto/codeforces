const fs = require('fs');

const evts = fs.readFileSync(0, 'utf8').split('\n')[1]
	.split(' ')
	.map(x => Number.parseInt(x));

let cops = 0;
let crimes = 0;

for (const n of evts) {
	if (n < 0 && cops == 0) crimes++;
	if (n < 0 && cops > 0) cops--;

	if (n > 0) cops+=n;
}

console.log(crimes);
