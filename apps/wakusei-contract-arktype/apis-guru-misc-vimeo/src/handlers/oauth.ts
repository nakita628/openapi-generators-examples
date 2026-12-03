import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOauthAccessToken = os.postOauthAccessToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthAuthorizeClient = os.postOauthAuthorizeClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthAuthorizeVimeoOauth1 = os.postOauthAuthorizeVimeoOauth1.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOauthVerify = os.getOauthVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
