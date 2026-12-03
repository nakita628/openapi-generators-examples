import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBilling = os.getBilling.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBilling = os.putBilling.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBilling = os.patchBilling.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBillingActions = os.postBillingActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBillingEstimate = os.postBillingEstimate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBillingSubscribe = os.postBillingSubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
