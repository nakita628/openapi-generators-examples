import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIdentityProviders = os.getIdentityProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIdentityProviders = os.postIdentityProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdentityProvidersCount = os.getIdentityProvidersCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIdentityProvidersMicrosoftGraphAvailableProviderTypes =
  os.getIdentityProvidersMicrosoftGraphAvailableProviderTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdentityProvidersIdentityProviderId =
  os.getIdentityProvidersIdentityProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIdentityProvidersIdentityProviderId =
  os.deleteIdentityProvidersIdentityProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchIdentityProvidersIdentityProviderId =
  os.patchIdentityProvidersIdentityProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
