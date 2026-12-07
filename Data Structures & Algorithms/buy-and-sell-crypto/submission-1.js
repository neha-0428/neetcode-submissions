class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let minCostPrice = prices[0]
        let maxProfit = 0

        for (let i = 1; i < prices.length; i++) {

            if (prices[i] < minCostPrice) {
                minCostPrice = prices[i]
            }

            let profit = prices[i] - minCostPrice
            maxProfit = Math.max(profit, maxProfit)

        }

        return maxProfit
    }
}
