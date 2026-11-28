class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */

    getSortedKey(str) {
        return str.split('').sort().join('')
    }

    groupAnagrams(strs) {
        const map = new Map()

        for (let str of strs) {
            const key = this.getSortedKey(str)

            if (!map.has(key)) {
                map.set(key, [])
            }

            map.get(key).push(str)
        }

        return Array.from(map.values())

    }
}
