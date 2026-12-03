import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1Users = os.getApiV1Users.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1Users = os.postApiV1Users.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersMe = os.getApiV1UsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersUserId = os.getApiV1UsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1UsersUserId = os.putApiV1UsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersUserIdAppLinks = os.getApiV1UsersUserIdAppLinks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersUserIdCredentialsChangePassword =
  os.postApiV1UsersUserIdCredentialsChangePassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersUserIdCredentialsChangeRecoveryQuestion =
  os.postApiV1UsersUserIdCredentialsChangeRecoveryQuestion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersUserIdCredentialsForgotPassword =
  os.postApiV1UsersUserIdCredentialsForgotPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1UsersUserIdGroups = os.getApiV1UsersUserIdGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersUserIdLifecycleActivate =
  os.postApiV1UsersUserIdLifecycleActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersUserIdLifecycleDeactivate =
  os.postApiV1UsersUserIdLifecycleDeactivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersUserIdLifecycleExpirePassword =
  os.postApiV1UsersUserIdLifecycleExpirePassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersUserIdLifecycleResetFactors =
  os.postApiV1UsersUserIdLifecycleResetFactors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersUserIdLifecycleResetPassword =
  os.postApiV1UsersUserIdLifecycleResetPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersUserIdLifecycleSuspend = os.postApiV1UsersUserIdLifecycleSuspend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersUserIdLifecycleUnlock = os.postApiV1UsersUserIdLifecycleUnlock.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersUserIdLifecycleUnsuspend =
  os.postApiV1UsersUserIdLifecycleUnsuspend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1UsersUserIdSessions = os.deleteApiV1UsersUserIdSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
