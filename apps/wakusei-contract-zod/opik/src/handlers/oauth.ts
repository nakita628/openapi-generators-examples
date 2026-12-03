import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOauthAuthorize = os.getOauthAuthorize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthAuthorize = os.postOauthAuthorize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOauthAuthorizeContext = os.getOauthAuthorizeContext.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthRegister = os.postOauthRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthRevoke = os.postOauthRevoke.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthToken = os.postOauthToken.handler(async ({ input }) => { throw new Error('Not implemented') })
