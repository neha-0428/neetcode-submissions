class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) return false

        const sortedStr1 = s.split('').sort().join('')
        const sortedStr2 = t.split('').sort().join('')

        for (let i = 0; i < sortedStr1.length; i++) {
            if (sortedStr1[i] !== sortedStr2[i]) {
                return false
            }
        }

        return true
    }
}
