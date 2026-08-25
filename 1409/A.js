const fs = require('fs');

const lines = fs.readFileSync(0, 'utf8')
		.split('\r\n')
		.slice(1)
		.map(l => l.trim())
		.filter(Boolean);

lines.forEach((line) => {
	const [a, b] = line.split(" ").map(x => Number.parseInt(x));

	const diff = Math.abs(a - b);
	const tenths = Math.floor(diff / 10);
	const other = (diff % 10) > 0 ? 1 : 0;
	console.log(tenths + other);
});
