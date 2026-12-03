import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPricingPageSessionsCreateForExistingSubscription =
  os.postPricingPageSessionsCreateForExistingSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPricingPageSessionsCreateForNewSubscription =
  os.postPricingPageSessionsCreateForNewSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
