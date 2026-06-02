const v = (c) => c.charCodeAt(0) - 65;
const d = (n) => ((n % 10) + 10) % 10;
const blocksOf = (hash) => String(hash || "").trim().toUpperCase().slice(1, 29).match(/.{4}/g);
const b = (blocks, block, index) => v(blocks[block][index]);

module.exports = async(hash) => {
    const blocks = blocksOf(hash);

    return [
        d(3 * b(blocks, 0, 3) + 4 * b(blocks, 4, 2) + 9),
        d(b(blocks, 2, 0) + 4 * b(blocks, 6, 2)),
        d(b(blocks, 2, 1) + b(blocks, 4, 3) + 4),
        d(7 * b(blocks, 0, 3) + 4 * b(blocks, 3, 0) + 5),
        d(2 * b(blocks, 6, 2) + 3),
        d(b(blocks, 2, 0) + 8 * b(blocks, 2, 1) + 8),
    ].join("");
};
