import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPreprintProviders = os.getPreprintProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPreprintProvidersPreprintProviderId =
  os.getPreprintProvidersPreprintProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPreprintProvidersPreprintProviderIdLicenses =
  os.getPreprintProvidersPreprintProviderIdLicenses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPreprintProvidersPreprintProviderIdPreprints =
  os.getPreprintProvidersPreprintProviderIdPreprints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPreprintProvidersPreprintProviderIdTaxonomies =
  os.getPreprintProvidersPreprintProviderIdTaxonomies.handler(async ({ input }) => { throw new Error('Not implemented') })
