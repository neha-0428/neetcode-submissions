class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let pairs = new Map([
            ['(' , ')'],
            ['{' , '}'],
            ['[' , ']']
        ])
        
        let stack = []

        for (let i = 0; i < s.length; i++) {

            // opening pair
            if (pairs.has(s[i])) {
                stack.push(s[i])
                continue
            }

            // closing pair 
            let top = stack[stack.length - 1]
            if (pairs.get(top) !== s[i]) {
                return false
            }

            stack.pop()
        }

        return stack.length === 0
    }
}
