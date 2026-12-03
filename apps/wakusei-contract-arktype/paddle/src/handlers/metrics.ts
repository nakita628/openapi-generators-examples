import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMetricsExploreEntities = os.getMetricsExploreEntities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMetricsExplore = os.postMetricsExplore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsMonthlyRecurringRevenue = os.getMetricsMonthlyRecurringRevenue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMetricsActiveSubscribers = os.getMetricsActiveSubscribers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMetricsMonthlyRecurringRevenueChange =
  os.getMetricsMonthlyRecurringRevenueChange.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsRevenue = os.getMetricsRevenue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsRefunds = os.getMetricsRefunds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsChargebacks = os.getMetricsChargebacks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetricsCheckoutConversion = os.getMetricsCheckoutConversion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
