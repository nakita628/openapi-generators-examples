import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1NameProtectedResourcesSummary = os.getV1NameProtectedResourcesSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentCryptoKeys = os.getV1ParentCryptoKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ScopeProtectedResourcesSearch = os.getV1ScopeProtectedResourcesSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
