const fs = require('fs');

const nsx = fs.readFileSync(0, 'utf8')
	.split('\n')
	.filter(x => x.trim().length)
	.slice(1);

const ns = nsx
	.map(a => 'yes' === a.trim().toLowerCase() ? 'YES' : 'NO');

console.log(ns.join('\n'));
