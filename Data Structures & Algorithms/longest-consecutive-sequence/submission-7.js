class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let maxCount = 0

        let sort = nums.sort((a, b) => a - b)

        let count = 1
        for (let i = 0; i < sort.length; i++) {
            if (sort[i + 1] === sort[i] + 1) {
                count++
            } else if (sort[i] === sort[i + 1]) {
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
