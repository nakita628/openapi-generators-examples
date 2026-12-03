import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1CatalogsProducts = os.getV1CatalogsProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CatalogsProducts = os.postV1CatalogsProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CatalogsProductsProductId = os.getV1CatalogsProductsProductId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1CatalogsProductsProductId = os.patchV1CatalogsProductsProductId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
