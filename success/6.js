const v = (c) => c.charCodeAt(0) - 65;
const d = (n) => ((n % 10) + 10) % 10;
const blocksOf = (hash) => String(hash || "").trim().toUpperCase().slice(1, 29).match(/.{4}/g);
const b = (blocks, block, index) => v(blocks[block][index]);

module.exports = async(hash) => {
    const blocks = blocksOf(hash);

    return [
        d(3 * b(blocks, 3, 0) + b(blocks, 5, 0) + 1),
        d(6 * b(blocks, 0, 0)),
        d(b(blocks, 2, 1) + 3),
        d(3 * b(blocks, 1, 1) + 7 * b(blocks, 3, 3)),
        d(2 * b(blocks, 5, 3) + 1),
        d(4 * b(blocks, 5, 3) + 6),
    ].join("");
};
