class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let numsDuplicate = [...new Set(nums)];
        return numsDuplicate.length !== nums.length ? true: false;
    }
}
