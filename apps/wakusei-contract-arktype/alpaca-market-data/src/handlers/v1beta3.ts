import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta3CryptoLocBars = os.getV1beta3CryptoLocBars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta3CryptoLocLatestBars = os.getV1beta3CryptoLocLatestBars.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta3CryptoLocLatestOrderbooks = os.getV1beta3CryptoLocLatestOrderbooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta3CryptoLocLatestQuotes = os.getV1beta3CryptoLocLatestQuotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta3CryptoLocLatestTrades = os.getV1beta3CryptoLocLatestTrades.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta3CryptoLocQuotes = os.getV1beta3CryptoLocQuotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta3CryptoLocSnapshots = os.getV1beta3CryptoLocSnapshots.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta3CryptoLocTrades = os.getV1beta3CryptoLocTrades.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
