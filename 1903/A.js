const fs = require('fs');

const lines = fs.readFileSync(0, 'utf8')
								.split("\n")
								.filter((x) => x.trim().length)
								.map((line) =>
									line.split(" ")
											.map(x => Number.parseInt(x))
								);


for (let i=1; i < lines.length - 1; i += 2) {
	console.log(i);
	const testCase = [lines[i], lines[i + 1]];
	const maxLengthOfReverses = testCase[0][1];

	if (maxLengthOfReverses < 2) {
		console.log('NO');
	} else {
		const isAlreadySorted = (arr) => {
			return arr.length < 2 || (arr[0] <= arr[1] && isAlreadySorted(arr.slice(2)));
		}

		console.log(isAlreadySorted(testCase[1]) ? 'YES' : 'NO');
	}
}




