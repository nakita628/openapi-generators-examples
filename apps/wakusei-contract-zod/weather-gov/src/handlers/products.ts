import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProducts = os.getProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductsLocations = os.getProductsLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductsTypes = os.getProductsTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductsProductId = os.getProductsProductId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductsTypesTypeId = os.getProductsTypesTypeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductsTypesTypeIdLocations = os.getProductsTypesTypeIdLocations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProductsLocationsLocationIdTypes = os.getProductsLocationsLocationIdTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProductsTypesTypeIdLocationsLocationId =
  os.getProductsTypesTypeIdLocationsLocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductsTypesTypeIdLocationsLocationIdLatest =
  os.getProductsTypesTypeIdLocationsLocationIdLatest.handler(async ({ input }) => { throw new Error('Not implemented') })
