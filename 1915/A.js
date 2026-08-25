const lines = require('fs')
	.readFileSync(0, 'utf8')
	.split("\r\n")
	.slice(1)
	.filter(Boolean)
	.map(l => l.split(" "));

for (const [a,b,c] of lines) {
	console.log(
		a === b
			? c
			: a === c
				? b
				: a
	);
}
