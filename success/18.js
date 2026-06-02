const PRIME = 983;
const POLYS = [
    [408, 17, 211],
    [900, 327, 290],
    [246, 295, 875],
    [73, 333, 803],
    [443, 396, 915],
    [10, 507, 588],
];

const v = (c) => c.charCodeAt(0) - 65;
const mod = (n, p) => ((n % p) + p) % p;
const digit = (n) => mod(n, 10);

const values = (hash) => [...String(hash || "").trim().toUpperCase().slice(1, 29)].map(v);

const deltaRing = (hash, index) => {
    const vals = values(hash);
    let state = 0;

    for(let i = 0; i < vals.length; i++) {
        const a = vals[i];
        const b = vals[(i + 1 + index) % vals.length];
        const c = vals[(i + 13) % vals.length];

        state += Math.abs(a - b) * (i + index + 5);
        state += Math.abs(b - c) * (i * 3 + 7);
        state += (a ^ b ^ c) * (index + 2);
    }

    return mod(state, PRIME);
};

const polyDigit = (x, [a, b, c]) => {
    const value = mod(a * x * x + b * x + c, PRIME);
    return digit(value);
};

module.exports = async(hash) => POLYS
    .map((poly, index) => polyDigit(deltaRing(hash, index), poly))
    .join("");
