class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length === s2.length) {
            if (this.charFrequency(s1) === this.charFrequency(s2)) {
                return true
            }

            return false
        }

        let windowLen = s1.length
        for (let i = 0; i < s2.length; i++) {
            let lastIndex = i + windowLen
            let str = s2.slice(i, lastIndex)

            if (this.charFrequency(s1) === this.charFrequency(str)) {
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
