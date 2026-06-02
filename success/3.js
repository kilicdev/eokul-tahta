const v = (c) => c.charCodeAt(0) - 65;
const d = (n) => ((n % 10) + 10) % 10;
const getBlocks = (hash) => String(hash || "").trim().toUpperCase().slice(1, 29).match(/.{4}/g);

const altA = (blocks) => {
  const b00 = v(blocks[0][0]);
  const b21 = v(blocks[2][1]);
  const b42 = v(blocks[4][2]);

  return [
    d(5 * b00 + b42 + 6),
    d(6 * b00),
    d(b21 + 3),
    d(3 * b00 + b42 + 4),
    d(8 * b00 + 3),
    d(6 * b00),
  ].join("");
};

module.exports = async(hash) => altA(getBlocks(hash));
