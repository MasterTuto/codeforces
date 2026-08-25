const lines = require('fs')
	.readFileSync(0, 'utf8')
	.split("\n")
	.slice(1)
	.filter(Boolean)
	.map((line) => line.split(" ").map(x => Number.parseInt(x)));

for (const [a, b, c] of lines) {
	const min = Math.min(a, b, c);
	const max = Math.max(a, b, c);
	const mid = [a, b, c].find((x) => x > min && x < max);
	console.log(mid);
}
