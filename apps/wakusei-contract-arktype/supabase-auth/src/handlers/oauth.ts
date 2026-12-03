import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOauthClientsRegister = os.postOauthClientsRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthToken = os.postOauthToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauthAuthorize = os.getOauthAuthorize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauthAuthorizationsAuthorizationId =
  os.getOauthAuthorizationsAuthorizationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthAuthorizationsAuthorizationIdConsent =
  os.postOauthAuthorizationsAuthorizationIdConsent.handler(async ({ input }) => { throw new Error('Not implemented') })
