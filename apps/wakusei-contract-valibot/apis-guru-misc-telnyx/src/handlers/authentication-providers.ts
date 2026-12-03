import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAuthenticationProviders = os.getAuthenticationProviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthenticationProviders = os.postAuthenticationProviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuthenticationProvidersId = os.getAuthenticationProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAuthenticationProvidersId = os.deleteAuthenticationProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAuthenticationProvidersId = os.patchAuthenticationProvidersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
