import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFuturesV1AggsTicker = os.getFuturesV1AggsTicker.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFuturesV1Contracts = os.getFuturesV1Contracts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFuturesV1Exchanges = os.getFuturesV1Exchanges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFuturesV1MarketStatus = os.getFuturesV1MarketStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFuturesV1Products = os.getFuturesV1Products.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFuturesV1QuotesTicker = os.getFuturesV1QuotesTicker.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFuturesV1Schedules = os.getFuturesV1Schedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFuturesV1Snapshot = os.getFuturesV1Snapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFuturesV1TradesTicker = os.getFuturesV1TradesTicker.handler(async ({ input }) => { throw new Error('Not implemented') })
