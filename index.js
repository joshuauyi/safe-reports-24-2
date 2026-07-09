const fs = require('fs');

const lines = fs.readFileSync('input.txt', 'utf8').trim().split('\n');

function isLineSafe(line) {
  const levels = line.split(' ').map(Number);
  const shouldIncrease = levels[1] > levels[0];

  for (let i = 1; i < levels.length; i++) {
    const diff = levels[i] - levels[i - 1];

    if (shouldIncrease && diff <= 0) return false;
    if (!shouldIncrease && diff >= 0) return false;

    if (Math.abs(diff) < 1 || Math.abs(diff) > 3) return false;
  }

  return true;
}

let safeCount = 0;

for (const line of lines) {
  if (isLineSafe(line)) {
    safeCount++;
  }
}

console.log('Safe reports:', safeCount);
