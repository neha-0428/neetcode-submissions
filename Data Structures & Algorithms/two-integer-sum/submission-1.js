class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {

        let map = new Map()

        for (let i = 0; i < nums.length; i++) {
            
            let otherNum = target - nums[i]

            if (map.has(otherNum)) {
                return [map.get(otherNum), i]
            }

            map.set(nums[i], i)


        }

        return [-1, -1]
    }
}
