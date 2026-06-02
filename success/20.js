const PRIME = 971;
const POLYS = [
    [671, 385, 800],
    [916, 309, 832],
    [685, 854, 715],
    [749, 904, 827],
    [651, 99, 230],
    [613, 537, 327],
];

const v = (c) => c.charCodeAt(0) - 65;
const mod = (n, p) => ((n % p) + p) % p;
const digit = (n) => mod(n, 10);

const parts = (hash) => {
    const normalized = String(hash || "").trim().toUpperCase();

    return {
        vals: [...normalized.slice(1, 29)].map(v),
        tailVals: [...normalized.slice(29)].map(v),
    };
};

const lcgStream = (hash, index) => {
    const {vals, tailVals} = parts(hash);
    let state = 193 + index * 389;

    for(let i = 0; i < vals.length; i++) {
        const mix = vals[i] + tailVals[(i * 7 + index) % tailVals.length] + 1;

        state = (state * (53 + index * 2) + mix * (i + 19)) % 1000003;
        state = (state + vals[(i + index + 4) % vals.length] * state) % 1000003;
    }

    return mod(state, PRIME);
};

const polyDigit = (x, [a, b, c]) => {
    const value = mod(a * x * x + b * x + c, PRIME);
    return digit(value);
};

module.exports = async(hash) => POLYS
    .map((poly, index) => polyDigit(lcgStream(hash, index), poly))
    .join("");
