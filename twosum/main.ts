// Input:  nums = [2, 7, 11, 15], target = 9
// Output: [0, 1]

const nums: number[] = [3, 2, 4];
const target: number = 6;

function twosum(n: number[], t: number) { 
    let l = 0;
    let r = n.length - 1;
    while(l < r){
        if(n[l] + n[r] === t){
            return [l,r];
        }else if(n[l] + n[r] > t) {
            r--;
        }else {
            l++;
        }
    }
    return false;
} 

console.log(twosum(nums, target))