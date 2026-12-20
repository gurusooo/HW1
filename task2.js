const str = 'one.two.three.four.five.six.seven.eight.nine.ten'

const result = str.split('.')
    .reduceRight((acc, cur) => ({ [cur]: acc }), {});

// console.log(result);
console.dir(result, {depth: null});
