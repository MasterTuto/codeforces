const fs = require('fs');

const input = fs.readFileSync(0, 'utf8').trim().split("\n")[1].trim().split(" ").map(x => Number.parseInt(x));

let min = Infinity, max = -Infinity, a = -1;

for (const i of input) {
	if (i < min || i > max) {
		a++;
	}

	if (i > max) {
		max = i;
	}

	if (i < min) {
		min = i;
	}
}

console.log(a);
