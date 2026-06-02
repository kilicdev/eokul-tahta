const v = (c) => c.charCodeAt(0) - 65;
const d = (n) => ((n % 10) + 10) % 10;
const blocksOf = (hash) => String(hash || "").trim().toUpperCase().slice(1, 29).match(/.{4}/g);
const b = (blocks, block, index) => v(blocks[block][index]);

module.exports = async(hash) => {
    const blocks = blocksOf(hash);

    return [
        d(b(blocks, 2, 1) + 2 * b(blocks, 6, 3)),
        d(8 * b(blocks, 3, 3) + 4),
        d(3 * b(blocks, 5, 0) + 3),
        d(5 * b(blocks, 0, 3) + 2 * b(blocks, 6, 3) + 7),
        d(2 * b(blocks, 5, 0) + 7),
        d(6 * b(blocks, 0, 0)),
    ].join("");
};
