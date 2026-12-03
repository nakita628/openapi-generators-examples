import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProductsProductId = os.getProductsProductId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProductsProductId = os.postProductsProductId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProductsProductIdDelete = os.postProductsProductIdDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProductsProductIdUpdateOptions = os.postProductsProductIdUpdateOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProducts = os.getProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProducts = os.postProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductsProductIdVariants = os.getProductsProductIdVariants.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProductsProductIdVariants = os.postProductsProductIdVariants.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
