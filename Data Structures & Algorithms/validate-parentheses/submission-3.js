class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        if (s.length === 0) return true
        if (s.length < 2) return false

        let pairs = new Map([
            ['(' , ')'],
            ['{' , '}'],
            ['[' , ']']
        ])
        for (let i = 0; i < s.length; i++) {

            // opening pair
            if (pairs.has(s[i])) {
                continue
            }

            // closing pair 
            let closing = pairs.get(s[i - 1])
            if (closing !== s[i]) {
                return false
            }

            s = s.replace(s.substring(i - 1, i + 1), '')
            i = i - 2
        }

        return s.length === 0 ? true : false
    }
}
