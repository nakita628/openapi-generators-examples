import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDiscounts = os.getDiscounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDiscounts = os.postDiscounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDiscountsDiscountId = os.getDiscountsDiscountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDiscountsDiscountId = os.patchDiscountsDiscountId.handler(async ({ input }) => { throw new Error('Not implemented') })
