import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGrantOffers = os.getGrantOffers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGrantOffersGrantOfferId = os.getGrantOffersGrantOfferId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
