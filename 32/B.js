const bA = require('fs').readFileSync(0, 'utf8').trim();

let d = '';
for (let i=0; i < bA.length; i++) {
	if (bA[i] == '.') {
		d += '0';
	} else {
		const pair = bA[i] + bA[i+1];
		if (pair === '-.') {
			i++;
			d += '1';
		} else if (pair === '--') {
			i++;
			d += '2';
		}
	}
}

console.log(d);
