const v = (c) => c.charCodeAt(0) - 65;
const d = (n) => ((n % 10) + 10) % 10;
const blocksOf = (hash) => String(hash || "").trim().toUpperCase().slice(1, 29).match(/.{4}/g);
const b = (blocks, block, index) => v(blocks[block][index]);

module.exports = async(hash) => {
    const blocks = blocksOf(hash);

    return [
        d(b(blocks, 4, 2) + 5 * b(blocks, 5, 1) + 6),
        d(b(blocks, 1, 2) + 8 * b(blocks, 6, 3) + 2),
        d(b(blocks, 2, 1) + b(blocks, 2, 2)),
        d(6 * b(blocks, 1, 2) + b(blocks, 5, 3) + 8),
        d(b(blocks, 1, 2) + 2 * b(blocks, 3, 0) + 5),
        d(b(blocks, 0, 1) + 4 * b(blocks, 6, 2)),
    ].join("");
};
