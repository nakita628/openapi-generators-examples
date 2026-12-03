import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCoupons = os.getCoupons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCoupons = os.postCoupons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCouponsCode = os.getCouponsCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCouponsCode = os.putCouponsCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCouponsCode = os.deleteCouponsCode.handler(async ({ input }) => { throw new Error('Not implemented') })
