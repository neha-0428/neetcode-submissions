class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length > s2.length) return false;

        let windowLen = s1.length
        const s1Freq = this.charFrequency(s1);
        let left = 0

        for (let right = 0; right < s2.length; right++) {
            if (right < windowLen - 1) {
                continue
            }

            if (s1Freq === this.charFrequency(s2, left, right)) {
                return true
            } else {
                left++
            }
        }

        return false

    }

    charFrequency(str, left = 0, right = str.length - 1) {
        let result = new Array(26).fill(0)
        for (let i = left; i <= right; i++) {
            let index = str.charCodeAt(i) - 97
            result[index]++
        }

        return result.join('#')
    }
}
