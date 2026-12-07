class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let maxProfit = 0
        let left = 0
        let windowProfit = 0

        for (let right = 1; right < prices.length; right++) {
            windowProfit = prices[right] - prices[left]

            while (prices[right] < prices[left]) {
                left++
            }

            maxProfit = Math.max(windowProfit, maxProfit)

        }

        return maxProfit
    }
}
