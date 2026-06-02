const v = (c) => c.charCodeAt(0) - 65;
const d = (n) => ((n % 10) + 10) % 10;
const blocksOf = (hash) => String(hash || "").trim().toUpperCase().slice(1, 29).match(/.{4}/g);
const b = (blocks, block, index) => v(blocks[block][index]);

module.exports = async(hash) => {
    const blocks = blocksOf(hash);

    return [
        d(4 * b(blocks, 0, 3) + 5 * b(blocks, 2, 1)),
        d(b(blocks, 1, 3) + 4 * b(blocks, 5, 3) + 4),
        d(b(blocks, 1, 3) + 3 * b(blocks, 6, 2)),
        d(4 * b(blocks, 0, 3) + 7 * b(blocks, 6, 2) + 3),
        d(b(blocks, 2, 1) + 9 * b(blocks, 5, 0) + 7),
        d(b(blocks, 1, 3) + 8 * b(blocks, 3, 3) + 2),
    ].join("");
};
