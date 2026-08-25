const lines = require('fs')
	.readFileSync(0, 'utf8')
	.split("\n")
	.map((l) => l.trim())
	.slice(1)
	.filter((v, i) => v && i % 2 === 1);

for (const line of lines) {
	const numbers = line.split(" ");

	for (let i=1; i < numbers.length - 1; i++) {
		const p = numbers[i-1];
		const c = numbers[i];
		const n = numbers[i + 1];

		if (p == c && c == n) continue;

		if (p == c) {
			console.log(i + 1 + 1);
			break;
		} else if (p == n) {
			console.log(i + 1);
			break;
		} else if (c == n) {
			console.log(i - 1 + 1);
			break;
		}
	}
}
