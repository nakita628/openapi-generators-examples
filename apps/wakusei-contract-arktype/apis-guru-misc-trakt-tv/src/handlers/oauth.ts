import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOauthAuthorize = os.getOauthAuthorize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthDeviceCode = os.postOauthDeviceCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthDeviceToken = os.postOauthDeviceToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthRevoke = os.postOauthRevoke.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOauthToken = os.postOauthToken.handler(async ({ input }) => { throw new Error('Not implemented') })
