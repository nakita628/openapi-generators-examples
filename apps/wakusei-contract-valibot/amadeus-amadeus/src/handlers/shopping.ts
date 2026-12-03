import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShoppingFlightOffers = os.getShoppingFlightOffers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postShoppingFlightOffers = os.postShoppingFlightOffers.handler(async ({ input }) => { throw new Error('Not implemented') })
