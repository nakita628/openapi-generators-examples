import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOauthAccessToken = os.postOauthAccessToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthLiveSessionToken = os.postOauthLiveSessionToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOauthRequestToken = os.postOauthRequestToken.handler(async ({ input }) => { throw new Error('Not implemented') })
