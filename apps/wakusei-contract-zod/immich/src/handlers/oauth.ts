import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOauthAuthorize = os.postOauthAuthorize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthBackchannelLogout = os.postOauthBackchannelLogout.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOauthCallback = os.postOauthCallback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthLink = os.postOauthLink.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauthMobileRedirect = os.getOauthMobileRedirect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthUnlink = os.postOauthUnlink.handler(async ({ input }) => { throw new Error('Not implemented') })
