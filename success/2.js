const letterValue = (text, index) => text.charCodeAt(index) - 65;
const mod10 = (value) => ((value % 10) + 10) % 10;

module.exports = async(hash) => {
    const body = hash.slice(1, 29);
    const suffix = hash.slice(29);

    const sum = (index) => mod10(letterValue(body, index) + letterValue(suffix, index));
    const diff = (index) => mod10(letterValue(body, index) - letterValue(suffix, index));
    const xor = (index) => mod10(letterValue(body, index) ^ letterValue(suffix, index));

    return [
        mod10(sum(6) - sum(20)),
        mod10(sum(27) + xor(27)),
        mod10(sum(20) * sum(20)),
        mod10(diff(6) + sum(20)),
        mod10(xor(20) - sum(9)),
        mod10(sum(27) + xor(27))
    ].join("");
};
