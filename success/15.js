const v = (c) => c.charCodeAt(0) - 65;
const d = (n) => ((n % 10) + 10) % 10;
const blocksOf = (hash) => String(hash || "").trim().toUpperCase().slice(1, 29).match(/.{4}/g);
const b = (blocks, block, index) => v(blocks[block][index]);

module.exports = async(hash) => {
    const blocks = blocksOf(hash);

    return [
        d(b(blocks, 2, 1) + 2 * b(blocks, 6, 3)),
        d(b(blocks, 0, 2) + 4 * b(blocks, 6, 2)),
        d(b(blocks, 2, 1) + b(blocks, 5, 2) + 1),
        d(5 * b(blocks, 2, 1) + 7 * b(blocks, 6, 3) + 7),
        d(4 * b(blocks, 2, 1) + 7),
        d(b(blocks, 4, 0) + 4 * b(blocks, 5, 0) + 8),
    ].join("");
};
