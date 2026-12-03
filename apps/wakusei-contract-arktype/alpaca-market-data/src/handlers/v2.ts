import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2StocksSymbolAuctions = os.getV2StocksSymbolAuctions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2StocksSymbolBars = os.getV2StocksSymbolBars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2StocksSymbolBarsLatest = os.getV2StocksSymbolBarsLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2StocksSymbolQuotes = os.getV2StocksSymbolQuotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2StocksSymbolQuotesLatest = os.getV2StocksSymbolQuotesLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2StocksSymbolSnapshot = os.getV2StocksSymbolSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2StocksSymbolTrades = os.getV2StocksSymbolTrades.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2StocksSymbolTradesLatest = os.getV2StocksSymbolTradesLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2StocksAuctions = os.getV2StocksAuctions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2StocksBars = os.getV2StocksBars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2StocksBarsLatest = os.getV2StocksBarsLatest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2StocksMetaConditionsTicktype = os.getV2StocksMetaConditionsTicktype.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2StocksMetaExchanges = os.getV2StocksMetaExchanges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2StocksQuotes = os.getV2StocksQuotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2StocksQuotesLatest = os.getV2StocksQuotesLatest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2StocksSnapshots = os.getV2StocksSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2StocksTrades = os.getV2StocksTrades.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2StocksTradesLatest = os.getV2StocksTradesLatest.handler(async ({ input }) => { throw new Error('Not implemented') })
