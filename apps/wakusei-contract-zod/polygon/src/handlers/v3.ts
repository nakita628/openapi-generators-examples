import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV3QuotesFxTicker = os.getV3QuotesFxTicker.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3QuotesOptionsTicker = os.getV3QuotesOptionsTicker.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3QuotesStockTicker = os.getV3QuotesStockTicker.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3ReferenceConditions = os.getV3ReferenceConditions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3ReferenceDividends = os.getV3ReferenceDividends.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3ReferenceExchanges = os.getV3ReferenceExchanges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3ReferenceOptionsContracts = os.getV3ReferenceOptionsContracts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3ReferenceOptionsContractsOptionsTicker =
  os.getV3ReferenceOptionsContractsOptionsTicker.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3ReferenceSplits = os.getV3ReferenceSplits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3ReferenceTickers = os.getV3ReferenceTickers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3ReferenceTickersTypes = os.getV3ReferenceTickersTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3ReferenceTickersTicker = os.getV3ReferenceTickersTicker.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3Snapshot = os.getV3Snapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3SnapshotIndices = os.getV3SnapshotIndices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3SnapshotOptionsUnderlyingAsset = os.getV3SnapshotOptionsUnderlyingAsset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3SnapshotOptionsUnderlyingAssetOptionContract =
  os.getV3SnapshotOptionsUnderlyingAssetOptionContract.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3TradesCryptoTicker = os.getV3TradesCryptoTicker.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3TradesOptionsTicker = os.getV3TradesOptionsTicker.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3TradesStockTicker = os.getV3TradesStockTicker.handler(async ({ input }) => { throw new Error('Not implemented') })
