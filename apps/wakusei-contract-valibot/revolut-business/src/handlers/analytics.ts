import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAnalyticsSpendingSearch = os.postAnalyticsSpendingSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnalyticsSpendingBreakdownSearch = os.postAnalyticsSpendingBreakdownSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnalyticsIncomeSearch = os.postAnalyticsIncomeSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnalyticsIncomeBreakdownSearch = os.postAnalyticsIncomeBreakdownSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnalyticsCashflowSearch = os.postAnalyticsCashflowSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnalyticsTotalWealthSearch = os.postAnalyticsTotalWealthSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnalyticsTotalWealthBreakdownSearch =
  os.postAnalyticsTotalWealthBreakdownSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
