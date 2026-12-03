import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDynamicOffers = os.getDynamicOffers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDynamicOffersIdCalculate = os.postDynamicOffersIdCalculate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDynamicOffersIdGrantOffer = os.postDynamicOffersIdGrantOffer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
