const PRIME = 977;
const POLYS = [
    [63, 951, 560],
    [386, 124, 401],
    [216, 912, 789],
    [914, 469, 632],
    [841, 956, 141],
    [892, 54, 918],
];

const v = (c) => c.charCodeAt(0) - 65;
const mod = (n, p) => ((n % p) + p) % p;
const digit = (n) => mod(n, 10);

const blocksOf = (hash) => String(hash || "")
    .trim()
    .toUpperCase()
    .slice(1, 29)
    .match(/.{4}/g)
    .map((block) => [...block].map(v));

const matrixWalk = (hash, index) => {
    const blocks = blocksOf(hash);
    let state = 0;

    for(let step = 0; step < 28; step++) {
        const r = (step + index) % 7;
        const c = (step * 2 + index) % 4;
        const n = blocks[r][c];
        const m = blocks[(r + index + 2) % 7][(c + step + 1) % 4];

        state += (n + 1) * (m + 1) * (step + 3);
        state += Math.abs(n - m) * (index + step + 11);
    }

    return mod(state, PRIME);
};

const polyDigit = (x, [a, b, c]) => {
    const value = mod(a * x * x + b * x + c, PRIME);
    return digit(value);
};

module.exports = async(hash) => POLYS
    .map((poly, index) => polyDigit(matrixWalk(hash, index), poly))
    .join("");
