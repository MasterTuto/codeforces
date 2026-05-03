const fs = require('fs');

const lines = fs.readFileSync(0, 'utf8').split("\n");

const ns = lines.slice(1).filter(x => x.length).map(n => Number.parseInt(n));


const toPartList = (n) => {
	const pieces = [];
	let multiplier = 1;
	while (n > 0) {
		const piece = (n % 10) * multiplier;

		if (piece != 0)
		pieces.push(piece);
		n = Math.floor(n / 10);
		multiplier*=10;
	}

	return pieces;
};

const extractedSumms = ns
	.map(x => {
		const roundParts = toPartList(x);

		const strParts = roundParts.map(y => y.toString())
		.join(" ");

		return `${roundParts.length}\n${strParts}`;}
	).join("\n");

console.log(extractedSumms);
