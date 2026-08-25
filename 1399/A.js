const fs = require('fs');

const lines = fs.readFileSync(0, 'utf8').split('\n');
const nns = lines
		.slice(1)
		.filter((_, i) => i % 2 === 1)
		.map(l => l
			.split(" ")
			.map(x => Number.parseInt(x))
			.sort((a, z) => a-z)
		);

let prev = null;

for (const nn of nns) {
	let prev = null;

	let res = 'YES';
	for (const n of nn) {
		if (prev != null && (n - prev) > 1) {
			res = 'NO';
			break;
		}
		prev = n;
	}

	console.log(res);
}

