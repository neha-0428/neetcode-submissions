class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        if (s.length === 0) return 0
        let maxLength = 0
        let windowLength = 0
        let freq = new Map()
        let left = 0

        for (let right = 0; right < s.length; right++) {

            while (freq.get(s[right])) {
                let freqValue = freq.get(s[left])
                freq.set(s[left], --freqValue)
                left++
            }

            freq.set(s[right], 1)

            windowLength = (right - left + 1)
            maxLength = Math.max(windowLength, maxLength)
            

        }

        return maxLength
    }
}
