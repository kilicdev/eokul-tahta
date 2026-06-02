const PRIME = 991;
const POLYS = [
    [328, 132, 100],
    [969, 750, 146],
    [7, 637, 658],
    [319, 2, 503],
    [336, 615, 728],
    [40, 137, 398],
];

const mod = (n, p) => ((n % p) + p) % p;
const digit = (n) => mod(n, 10);

const bitwiseFold = (hash, index) => {
    const normalized = String(hash || "").trim().toUpperCase();
    let state = (0x9e3779b9 ^ Math.imul(index + 1, 0x85ebca6b)) >>> 0;

    for(let i = 0; i < normalized.length; i++) {
        const n = normalized.charCodeAt(i) - 64;

        state = Math.imul((state ^ (n + i + index)) >>> 0, 2246822519) >>> 0;
        state = ((state << 7) | (state >>> 25)) >>> 0;
        state ^= Math.imul(n + 17, i + index + 3) >>> 0;
    }

    return mod(state >>> 0, PRIME);
};

const polyDigit = (x, [a, b, c]) => {
    const value = mod(a * x * x + b * x + c, PRIME);
    return digit(value);
};

module.exports = async(hash) => POLYS
    .map((poly, index) => polyDigit(bitwiseFold(hash, index), poly))
    .join("");
