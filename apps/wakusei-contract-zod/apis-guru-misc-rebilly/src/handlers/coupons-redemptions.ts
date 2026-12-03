import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCouponsRedemptions = os.getCouponsRedemptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCouponsRedemptions = os.postCouponsRedemptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCouponsRedemptionsId = os.getCouponsRedemptionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCouponsRedemptionsIdCancel = os.postCouponsRedemptionsIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
