class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        let n = nums.length;
        let ans = new Array(n * 2)

        for (let i = 0; i < ans.length; i++) {
            
            if (i < n) {
                ans[i] = ans[i+n] = nums[i]
            }
        }

        return ans
    }
}
