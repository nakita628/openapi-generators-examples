import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProducts = os.getProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProducts = os.postProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProductsBatch = os.postProductsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductsId = os.getProductsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProductsIdAlertsType = os.postProductsIdAlertsType.handler(async ({ input }) => { throw new Error('Not implemented') })
