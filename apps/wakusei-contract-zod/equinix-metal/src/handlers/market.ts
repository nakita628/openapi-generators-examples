import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMarketSpotPrices = os.getMarketSpotPrices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMarketSpotPricesHistory = os.getMarketSpotPricesHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMarketSpotPricesMetros = os.getMarketSpotPricesMetros.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
