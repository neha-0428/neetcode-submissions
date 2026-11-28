class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {

        if (s.length !== t.length) return false
        
        let freq1 = {}

        for (let i = 0; i < s.length; i++) {
            let char = s[i]

            freq1[char] = (freq1[char] || 0) + 1

        }

        for (let char of t) {
            if (!freq1[char]) return false

            if (freq1[char] < 0) {
                return false
            }

            freq1[char]--
        }

        return true

    }
}
