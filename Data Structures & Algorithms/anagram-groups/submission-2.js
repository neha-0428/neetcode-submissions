class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */

    getCharFrequencyKey(str) {
        const count = new Array(26).fill(0)

        for (let char of str) {
            const index = char.charCodeAt(0) - 97
            count[index]++
        }

        return count.join('#')
    }

    groupAnagrams(strs) {
        const map = new Map()

        for (let str of strs) {
            const key = this.getCharFrequencyKey(str)

            if (!map.has(key)) {
                map.set(key, [])
            }

            map.get(key).push(str)
        }

        return Array.from(map.values())

    }
}
