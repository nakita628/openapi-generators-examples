import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOfferFulfillments = os.postOfferFulfillments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOfferFulfillmentsOfferFulfillmentId =
  os.getOfferFulfillmentsOfferFulfillmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOfferFulfillmentsOfferFulfillmentId =
  os.postOfferFulfillmentsOfferFulfillmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
