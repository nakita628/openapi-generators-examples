import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthMfaChallengesIdVerify = os.postAuthMfaChallengesIdVerify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuthMfaFactors = os.getAuthMfaFactors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthMfaFactors = os.postAuthMfaFactors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthMfaFactorsId = os.deleteAuthMfaFactorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthMfaFactorsIdVerify = os.postAuthMfaFactorsIdVerify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthMfaRecoveryCodes = os.postAuthMfaRecoveryCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthSession = os.postAuthSession.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthSession = os.deleteAuthSession.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthTokenRefresh = os.postAuthTokenRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthUserProviders = os.getAuthUserProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthUserAuthProvider = os.postAuthUserAuthProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthUserAuthProviderCallback = os.postAuthUserAuthProviderCallback.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthUserAuthProviderRegister = os.postAuthUserAuthProviderRegister.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthUserAuthProviderResetPassword =
  os.postAuthUserAuthProviderResetPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthUserAuthProviderUpdate = os.postAuthUserAuthProviderUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthAuthProviderUser = os.postAuthAuthProviderUser.handler(async ({ input }) => { throw new Error('Not implemented') })
