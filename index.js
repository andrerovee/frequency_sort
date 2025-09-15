function frequencySort(nums) {
    const numsMap = new Map();
    for (let n of nums) {
        numsMap.set(n, (numsMap.get(n) || 0) + 1)
    }
    return nums.sort((a, b) => {
        if (numsMap.get(a) === numsMap.get(b)) {
            return a - b;
        }
        return numsMap.get(b) - numsMap.get(a);
    })
};

const arr1 = [2, 3, 5, 3, 7, 9, 5, 3, 7];
const arr2 = [4, 6, 7, 5, 4, 3, 4, 5, 6, 6, 7, 8, 9, 2];

const Arr1 = frequencySort(arr1);
const Arr2 = frequencySort(arr2);

console.log(Arr1);
console.log(Arr2);

