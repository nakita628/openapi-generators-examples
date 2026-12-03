import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShop = os.getShop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putShop = os.putShop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShopListingConditions = os.getShopListingConditions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShopPaymentMethods = os.getShopPaymentMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShopVacation = os.getShopVacation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postShopVacation = os.postShopVacation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteShopVacation = os.deleteShopVacation.handler(async ({ input }) => { throw new Error('Not implemented') })
