import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOauthAccessToken = os.postOauthAccessToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthAccessTokenQuery = os.postOauthAccessTokenQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOauthAuthorize = os.getOauthAuthorize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthAuthorize = os.postOauthAuthorize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthRequestToken = os.postOauthRequestToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthRequestTokenQuery = os.postOauthRequestTokenQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOauthRights = os.getOauthRights.handler(async ({ input }) => { throw new Error('Not implemented') })
