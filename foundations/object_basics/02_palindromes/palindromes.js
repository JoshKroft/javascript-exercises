const palindromes = function (string) {
    const normal = string.toLowerCase().replace(/[^a-z0-9]/g, "")
    const reverse = normal.split("").reverse().join('')  
    return normal == reverse
};

// Do not edit below this line
module.exports = palindromes;
