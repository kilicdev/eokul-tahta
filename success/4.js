const v = (c) => c.charCodeAt(0) - 65;
const d = (n) => ((n % 10) + 10) % 10;
const getBlocks = (hash) => String(hash || "").trim().toUpperCase().slice(1, 29).match(/.{4}/g);

const altB = (blocks) => {
  const b03 = v(blocks[0][3]);
  const b11 = v(blocks[1][1]);
  const b21 = v(blocks[2][1]);
  const b50 = v(blocks[5][0]);

  return [
    d(5 - b03),
    d(8 * b21 + 8),
    d(3 * b50 + 3),
    d(b03 + 6 * b11 + 5),
    d(4 * b21 + 7),
    d(8 * b21 + 8),
  ].join("");
};

module.exports = async(hash) => altB(getBlocks(hash));
