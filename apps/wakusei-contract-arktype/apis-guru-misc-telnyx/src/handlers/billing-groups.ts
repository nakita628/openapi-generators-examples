import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBillingGroups = os.getBillingGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBillingGroups = os.postBillingGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillingGroupsId = os.getBillingGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBillingGroupsId = os.deleteBillingGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBillingGroupsId = os.patchBillingGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
