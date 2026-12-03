import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProductOfferings = os.getProductOfferings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductOfferingsId = os.getProductOfferingsId.handler(async ({ input }) => { throw new Error('Not implemented') })
