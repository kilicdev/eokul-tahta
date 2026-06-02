const CONSTANT_TAIL = "WHIUKGTLIWKEYLGVDHMWFDIUGFEXEHGTPMWFDNUKLTLGWJKXJIVGKVKFTKLWJGXIIVGPUJMTLIXJKXIKVHKULHTKMWJH";
const toValue = (char) => char.charCodeAt(0) - "A".charCodeAt(0);
const toDigit = (value) => ((value % 10) + 10) % 10;
const getBlocks = (hash) => {
    const normalizedHash = String(hash || "").trim().toUpperCase();

    if(normalizedHash.length !== 121) {
        throw new Error("Unsupported hash format: expected 121 characters.");
    }

    if(!normalizedHash.endsWith(CONSTANT_TAIL)) {
        throw new Error("Unsupported hash format: constant tail does not match.");
    }

    const prefix = normalizedHash.slice(0, -CONSTANT_TAIL.length);
    if(prefix.length !== 29 || prefix[0] !== "H") {
        throw new Error("Unsupported hash format: malformed prefix.");
    }
    return prefix.slice(1).match(/.{4}/g);
};

module.exports = async(hash) => {
    const blocks = getBlocks(hash);
    const firstBlockEnd = toValue(blocks[0][3]);
    const sharedMask = toValue(blocks[6][2]);
    const finalMask = toValue(blocks[6][3]);

    const digits = [
        toDigit(5 - firstBlockEnd),
        toDigit(4 * sharedMask),
        toDigit(3 * sharedMask + 2),
        toDigit(5 * sharedMask + 2 * finalMask + 7),
        toDigit(2 * sharedMask + 3),
        toDigit(4 * sharedMask),
    ];

    return digits.join("");
};
