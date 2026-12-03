import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV3StocksFeedBars = os.getV3StocksFeedBars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3StocksFeedLatestBars = os.getV3StocksFeedLatestBars.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3StocksFeedLatestQuotes = os.getV3StocksFeedLatestQuotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3StocksFeedLatestTrades = os.getV3StocksFeedLatestTrades.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3StocksFeedQuotes = os.getV3StocksFeedQuotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3StocksFeedSnapshots = os.getV3StocksFeedSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3StocksFeedTrades = os.getV3StocksFeedTrades.handler(async ({ input }) => { throw new Error('Not implemented') })
