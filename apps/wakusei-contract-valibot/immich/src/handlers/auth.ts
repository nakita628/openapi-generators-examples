import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthAdminSignUp = os.postAuthAdminSignUp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthChangePassword = os.postAuthChangePassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthCode = os.postAuthCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthExchange = os.postAuthExchange.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthLogin = os.postAuthLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthLogout = os.postAuthLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthPinCode = os.postAuthPinCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAuthPinCode = os.putAuthPinCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthPinCode = os.deleteAuthPinCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthSessionLock = os.postAuthSessionLock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthSessionUnlock = os.postAuthSessionUnlock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthStatus = os.getAuthStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthValidateToken = os.postAuthValidateToken.handler(async ({ input }) => { throw new Error('Not implemented') })
