import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDiscountGroups = os.getDiscountGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDiscountGroups = os.postDiscountGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDiscountGroupsDiscountGroupId = os.getDiscountGroupsDiscountGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchDiscountGroupsDiscountGroupId = os.patchDiscountGroupsDiscountGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
