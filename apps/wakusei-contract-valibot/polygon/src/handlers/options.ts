import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOptionsV1AdminMessages = os.getOptionsV1AdminMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOptionsV1Analytics = os.getOptionsV1Analytics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOptionsV1AnalyticsExpiration = os.getOptionsV1AnalyticsExpiration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOptionsV1AnalyticsStrike = os.getOptionsV1AnalyticsStrike.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOptionsV1AnalyticsUnderlying = os.getOptionsV1AnalyticsUnderlying.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOptionsV1Exchanges = os.getOptionsV1Exchanges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOptionsV1OpenInterest = os.getOptionsV1OpenInterest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOptionsV1OpenInterestUnderlying = os.getOptionsV1OpenInterestUnderlying.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOptionsV1UnusualTrades = os.getOptionsV1UnusualTrades.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOptionsV3QuotesTicker = os.getOptionsV3QuotesTicker.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOptionsV3TradesTicker = os.getOptionsV3TradesTicker.handler(async ({ input }) => { throw new Error('Not implemented') })
