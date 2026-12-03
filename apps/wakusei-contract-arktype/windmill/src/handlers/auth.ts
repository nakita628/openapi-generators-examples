import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthLogin = os.postAuthLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthLoginTotpSetup = os.postAuthLoginTotpSetup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthLoginTotpEnable = os.postAuthLoginTotpEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthLogout = os.postAuthLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthIsSmtpConfigured = os.getAuthIsSmtpConfigured.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthIsPasswordLoginDisabled = os.getAuthIsPasswordLoginDisabled.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthRequestPasswordReset = os.postAuthRequestPasswordReset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuthLoginLinkToken = os.getAuthLoginLinkToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthResetPassword = os.postAuthResetPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
