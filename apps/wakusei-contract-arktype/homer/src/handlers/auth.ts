import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthSessions = os.postAuthSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthSessionsSessionId = os.deleteAuthSessionsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuthProviders = os.getAuthProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthOauth2ProviderRedirect = os.getAuthOauth2ProviderRedirect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuthOauth2ProviderCallback = os.getAuthOauth2ProviderCallback.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthOauth2Token = os.postAuthOauth2Token.handler(async ({ input }) => { throw new Error('Not implemented') })
