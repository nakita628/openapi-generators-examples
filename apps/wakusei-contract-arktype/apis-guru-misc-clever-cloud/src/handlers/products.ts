import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProductsAddonproviders = os.getProductsAddonproviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProductsAddonprovidersProviderId = os.getProductsAddonprovidersProviderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProductsAddonprovidersProviderIdVersions =
  os.getProductsAddonprovidersProviderIdVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductsCountries = os.getProductsCountries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductsCountrycodes = os.getProductsCountrycodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductsInstances = os.getProductsInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductsInstancesTypeVersion = os.getProductsInstancesTypeVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProductsMfaKinds = os.getProductsMfaKinds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductsPackages = os.getProductsPackages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductsPrices = os.getProductsPrices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductsZones = os.getProductsZones.handler(async ({ input }) => { throw new Error('Not implemented') })
