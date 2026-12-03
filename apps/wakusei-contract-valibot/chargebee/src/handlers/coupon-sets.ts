import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCouponSets = os.getCouponSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCouponSets = os.postCouponSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCouponSetsCouponSetIdUpdate = os.postCouponSetsCouponSetIdUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCouponSetsCouponSetId = os.getCouponSetsCouponSetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCouponSetsCouponSetIdAddCouponCodes =
  os.postCouponSetsCouponSetIdAddCouponCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCouponSetsCouponSetIdDeleteUnusedCouponCodes =
  os.postCouponSetsCouponSetIdDeleteUnusedCouponCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCouponSetsCouponSetIdDelete = os.postCouponSetsCouponSetIdDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
