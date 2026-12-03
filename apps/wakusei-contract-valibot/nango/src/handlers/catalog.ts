import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCatalogProviders = os.getCatalogProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatalogProvidersProvider = os.getCatalogProvidersProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCatalogProvidersProviderFunctions = os.getCatalogProvidersProviderFunctions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCatalogProvidersProviderFunctionsName =
  os.getCatalogProvidersProviderFunctionsName.handler(async ({ input }) => { throw new Error('Not implemented') })
