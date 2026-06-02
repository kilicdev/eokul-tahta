const v = (c) => c.charCodeAt(0) - 65;
const d = (n) => ((n % 10) + 10) % 10;
const blocksOf = (hash) => String(hash || "").trim().toUpperCase().slice(1, 29).match(/.{4}/g);
const b = (blocks, block, index) => v(blocks[block][index]);

module.exports = async(hash) => {
    const blocks = blocksOf(hash);

    return [
        d(b(blocks, 0, 3) + 2 * b(blocks, 4, 2) + 7),
        d(b(blocks, 0, 1) + 4 * b(blocks, 5, 0) + 8),
        d(b(blocks, 2, 1) + b(blocks, 3, 2) + 6),
        d(b(blocks, 1, 1) + 9 * b(blocks, 4, 2) + 4),
        d(b(blocks, 1, 2) + 2 * b(blocks, 3, 0) + 5),
        d(4 * b(blocks, 5, 3) + 6),
    ].join("");
};
