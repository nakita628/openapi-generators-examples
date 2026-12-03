import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOauthLoginCallbackClientName = os.postOauthLoginCallbackClientName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOauthConnectSlackCallback = os.postOauthConnectSlackCallback.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOauthConnectSlackInstance = os.postOauthConnectSlackInstance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOauthConnectCallbackClientName = os.postOauthConnectCallbackClientName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOauthListLogins = os.getOauthListLogins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauthListConnects = os.getOauthListConnects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauthGetConnectClient = os.getOauthGetConnectClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthTestClientCredentials = os.postOauthTestClientCredentials.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
