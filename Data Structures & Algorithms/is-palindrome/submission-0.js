class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let str = s.replace(/[^a-zA-Z0-9]/g, '');

        let reverse = ''

        for (let i = str.length - 1; i >= 0; i--) {
            reverse = reverse.concat(str[i])

        }

        if (reverse.toLowerCase() === str.toLowerCase()) {
            return true
        }

        return false
        
    }
}
