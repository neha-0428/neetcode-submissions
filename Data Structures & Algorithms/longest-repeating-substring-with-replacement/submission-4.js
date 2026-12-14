class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        if (s.length === 0) return 0

        let maxLength = 0
        let freq = new Map()
        let maxFreq = 0
        let left = 0
        
        for (let right = 0; right < s.length; right++) {
            let rightChar = s[right]
            let count = (freq.get(rightChar) || 0) + 1
            freq.set(rightChar, count)

            maxFreq = Math.max(maxFreq, count)

            while ((right - left + 1) - maxFreq > k) {
                let leftChar = s[left]
                freq.set(leftChar, freq.get(leftChar) - 1)
                left++
            }

            maxLength = Math.max(maxLength, right - left + 1)
        }

        return maxLength
    }
}
