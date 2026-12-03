import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthLogin = os.postAuthLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthRefresh = os.postAuthRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthLogout = os.postAuthLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthPasswordRequest = os.postAuthPasswordRequest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthPasswordReset = os.postAuthPasswordReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthOauth = os.getAuthOauth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthOauthProvider = os.getAuthOauthProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
