import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnalyticsGrossRevenue = os.getAnalyticsGrossRevenue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalyticsInvoiceCollection = os.getAnalyticsInvoiceCollection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnalyticsInvoicedUsage = os.getAnalyticsInvoicedUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnalyticsMrr = os.getAnalyticsMrr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalyticsOverdueBalance = os.getAnalyticsOverdueBalance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnalyticsUsage = os.getAnalyticsUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
