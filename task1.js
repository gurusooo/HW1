function sum(a) {
    let currentSum = a;
    function addNext(b) {
        currentSum += b;
        return addNext;
    }
    addNext[Symbol.toPrimitive] = function() {
        return currentSum;
    };
    return addNext;
}


console.log(+sum(2)(3)(5));
console.log(sum(2)(3)(5)+0);
console.log(sum(2)(3)(5)+36);
console.log(`${sum(2)(3)(5)}`);
