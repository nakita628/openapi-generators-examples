import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthAccountCreate = os.postAuthAccountCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthAccountReverify = os.postAuthAccountReverify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthAccountDelete = os.postAuthAccountDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAuthAccountDelete = os.putAuthAccountDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthAccount = os.getAuthAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthAccountDisable = os.postAuthAccountDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAuthAccountChangePassword = os.patchAuthAccountChangePassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAuthAccountChangeEmail = os.patchAuthAccountChangeEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthAccountVerifyCode = os.postAuthAccountVerifyCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthAccountResetPassword = os.postAuthAccountResetPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAuthAccountResetPassword = os.patchAuthAccountResetPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthSessionLogin = os.postAuthSessionLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthSessionLogout = os.postAuthSessionLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthSessionAll = os.getAuthSessionAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthSessionAll = os.deleteAuthSessionAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthSessionId = os.deleteAuthSessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAuthSessionId = os.patchAuthSessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAuthMfaTicket = os.putAuthMfaTicket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthMfa = os.getAuthMfa.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthMfaRecovery = os.postAuthMfaRecovery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAuthMfaRecovery = os.patchAuthMfaRecovery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthMfaMethods = os.getAuthMfaMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthMfaTotp = os.postAuthMfaTotp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAuthMfaTotp = os.putAuthMfaTotp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthMfaTotp = os.deleteAuthMfaTotp.handler(async ({ input }) => { throw new Error('Not implemented') })
