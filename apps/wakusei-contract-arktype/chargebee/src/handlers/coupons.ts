import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCoupons = os.getCoupons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCouponsCouponIdUpdateForItems = os.postCouponsCouponIdUpdateForItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCouponsCouponIdUnarchive = os.postCouponsCouponIdUnarchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCouponsCouponIdDelete = os.postCouponsCouponIdDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCouponsCopy = os.postCouponsCopy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCouponsCouponId = os.getCouponsCouponId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCouponsCreateForItems = os.postCouponsCreateForItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
