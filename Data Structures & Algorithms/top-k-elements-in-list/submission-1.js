class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {

        let map = new Map

        for (let i = 0; i < nums.length; i++) {
            let value = map.get(nums[i]) || 0
            map.set(nums[i], value + 1)
        }

        let result = [...map].sort((a, b) => b[1] - a[1])

        let resultArr = []

        for (let i = 0; i < k; i++) {
            resultArr.push(result[i][0])
        }

        return resultArr
        
    }
}
