import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCouponCodes = os.getCouponCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCouponCodesCouponCodeCode = os.getCouponCodesCouponCodeCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCouponCodesCouponCodeCodeArchive = os.postCouponCodesCouponCodeCodeArchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
