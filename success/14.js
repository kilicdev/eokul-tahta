const v = (c) => c.charCodeAt(0) - 65;
const d = (n) => ((n % 10) + 10) % 10;
const blocksOf = (hash) => String(hash || "").trim().toUpperCase().slice(1, 29).match(/.{4}/g);
const b = (blocks, block, index) => v(blocks[block][index]);

module.exports = async(hash) => {
    const blocks = blocksOf(hash);

    return [
        d(3 * b(blocks, 0, 3) + 2 * b(blocks, 5, 1) + 1),
        d(b(blocks, 1, 0) + 8 * b(blocks, 3, 3) + 5),
        d(b(blocks, 2, 1) + b(blocks, 6, 1)),
        d(3 * b(blocks, 0, 3) + 2 * b(blocks, 6, 0) + 7),
        d(b(blocks, 1, 3) + 2 * b(blocks, 5, 0) + 5),
        d(b(blocks, 2, 0) + 8 * b(blocks, 3, 3) + 4),
    ].join("");
};
