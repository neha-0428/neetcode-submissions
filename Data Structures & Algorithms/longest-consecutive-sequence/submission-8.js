class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let maxCount = 0

        nums.sort((a, b) => a - b)

        let count = 1
        for (let i = 0; i < nums.length; i++) {
            if (nums[i + 1] === nums[i] + 1) {
                count++
            } else if (nums[i] === nums[i + 1]) {
                continue
            } 
            else {
                count = 1
            }

            maxCount = Math.max(count, maxCount)
        }

        return maxCount
    }
}
