import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOfferManagerPvtOffers = os.getOfferManagerPvtOffers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOfferManagerPvtProductProductId = os.getOfferManagerPvtProductProductId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOfferManagerPvtProductProductIdSkuSkuId =
  os.getOfferManagerPvtProductProductIdSkuSkuId.handler(async ({ input }) => { throw new Error('Not implemented') })
