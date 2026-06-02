const PRIME = 997;
const POLYS = [
    [374, 107, 479],
    [467, 649, 63],
    [514, 499, 588],
    [621, 142, 144],
    [210, 119, 145],
    [940, 245, 626],
];

const v = (c) => c.charCodeAt(0) - 65;
const mod = (n, p) => ((n % p) + p) % p;
const digit = (n) => mod(n, 10);

const parts = (hash) => {
    const normalized = String(hash || "").trim().toUpperCase();
    const body = normalized.slice(1, 29);
    const tail = normalized.slice(29);

    return {
        vals: [...body].map(v),
        tailVals: [...tail].map(v),
    };
};

const rollingWindow = (hash, index) => {
    const {vals, tailVals} = parts(hash);
    let state = 0;

    for(let i = 0; i < vals.length; i++) {
        const a = vals[(i + index) % vals.length];
        const b = tailVals[(i * 5 + index * 7) % tailVals.length];

        state += (a + 1) * (i + 3) * (index + 5) + (b + 1) * (i + index + 11);
        state += a * b + vals[(i + 9) % vals.length] * (index + 1);
    }

    return mod(state, PRIME);
};

const polyDigit = (x, [a, b, c]) => {
    const value = mod(a * x * x + b * x + c, PRIME);
    return digit(value);
};

module.exports = async(hash) => POLYS
    .map((poly, index) => polyDigit(rollingWindow(hash, index), poly))
    .join("");
