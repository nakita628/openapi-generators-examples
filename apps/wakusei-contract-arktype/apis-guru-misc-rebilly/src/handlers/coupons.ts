import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCoupons = os.getCoupons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCoupons = os.postCoupons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCouponsId = os.getCouponsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCouponsId = os.putCouponsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCouponsIdExpiration = os.postCouponsIdExpiration.handler(async ({ input }) => { throw new Error('Not implemented') })
