const fs = require('fs');

const ps = fs.readFileSync(0, 'utf8')
	.split('\n')[0]
	.split(' ')
	.map(x => Number.parseInt(x))
	.sort((a, z) => a-z);

const [min, mid, max] = ps;

console.log(max-mid + mid-min);
