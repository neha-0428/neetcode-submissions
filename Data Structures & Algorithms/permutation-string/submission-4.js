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
        for (let i = 0; i <= s2.length - windowLen; i++) {
            let str = s2.slice(i, i + windowLen)

            if (s1Freq === this.charFrequency(str)) {
                return true
            }
        }

        return false

    }

    charFrequency(str) {
        let result = new Array(26).fill(0)
        for (let i = 0; i < str.length; i++) {
            let index = str.charCodeAt(i) - 97
            result[index]++
        }

        return result.join('#')
    }
}
