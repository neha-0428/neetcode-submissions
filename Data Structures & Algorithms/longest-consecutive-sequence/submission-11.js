class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let maxCount = 0

          let set = new Set()
          for (let i = 0; i < nums.length; i++) {         
            if (!set.has(nums[i])) {
                set.add(nums[i])
            }
          }

          for (let num of set) {
            // Check if that num has any previous num, so that we can conclude it as a start of the sequence
            if (!set.has(num - 1)) {
                let currentNum = num
                let count = 1

                while (set.has(currentNum + 1)) {
                    currentNum++
                    count++
                }

                maxCount = Math.max(count, maxCount)
            }
            
          }

        return maxCount
    }
}
