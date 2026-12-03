import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putBillingGroupsAddThingToBillingGroup =
  os.putBillingGroupsAddThingToBillingGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillingGroupsBillingGroupName = os.getBillingGroupsBillingGroupName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBillingGroupsBillingGroupName = os.postBillingGroupsBillingGroupName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBillingGroupsBillingGroupName = os.deleteBillingGroupsBillingGroupName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchBillingGroupsBillingGroupName = os.patchBillingGroupsBillingGroupName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBillingGroups = os.getBillingGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillingGroupsBillingGroupNameThings =
  os.getBillingGroupsBillingGroupNameThings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBillingGroupsRemoveThingFromBillingGroup =
  os.putBillingGroupsRemoveThingFromBillingGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
