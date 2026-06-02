const v = (c) => c.charCodeAt(0) - 65;
const d = (n) => ((n % 10) + 10) % 10;
const blocksOf = (hash) => String(hash || "").trim().toUpperCase().slice(1, 29).match(/.{4}/g);
const b = (blocks, block, index) => v(blocks[block][index]);

module.exports = async(hash) => {
    const blocks = blocksOf(hash);

    return [
        d(4 * b(blocks, 0, 3) + 5 * b(blocks, 2, 1)),
        d(b(blocks, 2, 0) + 4 * b(blocks, 5, 0) + 8),
        d(b(blocks, 2, 1) + 3),
        d(9 * b(blocks, 0, 3) + 4 * b(blocks, 3, 3) + 5),
        d(4 * b(blocks, 3, 3) + 5),
        d(b(blocks, 0, 2) + 8 * b(blocks, 3, 3) + 4),
    ].join("");
};
