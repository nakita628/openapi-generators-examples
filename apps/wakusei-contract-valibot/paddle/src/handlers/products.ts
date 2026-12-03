import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProducts = os.getProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProducts = os.postProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductsProductId = os.getProductsProductId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchProductsProductId = os.patchProductsProductId.handler(async ({ input }) => { throw new Error('Not implemented') })
