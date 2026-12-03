import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBillingGroupsBgId = os.getBillingGroupsBgId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBillingGroupsBgId = os.postBillingGroupsBgId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillingGroups = os.getBillingGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBillingGroups = os.postBillingGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
