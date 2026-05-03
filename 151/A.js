const fs = require('fs');

const line = fs.readFileSync(0, 'utf8').trim().split(" ").map(x => Number.parseInt(x));

const [n, k, l, c, d, p, nl, np] = line;


const drinks = Math.floor((k * l)/nl);
const slices = (c * d);
const salts = Math.floor(p / np);

console.log(Math.floor(Math.min(drinks, slices, salts) / n));
