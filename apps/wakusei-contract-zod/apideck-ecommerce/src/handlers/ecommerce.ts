import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEcommerceCustomers = os.getEcommerceCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEcommerceCustomersId = os.getEcommerceCustomersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEcommerceOrders = os.getEcommerceOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEcommerceOrdersId = os.getEcommerceOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEcommerceProducts = os.getEcommerceProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEcommerceProductsId = os.getEcommerceProductsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEcommerceStore = os.getEcommerceStore.handler(async ({ input }) => { throw new Error('Not implemented') })
