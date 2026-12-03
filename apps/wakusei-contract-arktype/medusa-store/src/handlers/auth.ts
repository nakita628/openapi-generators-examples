import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthCustomerEmailpassVerificationConfirm =
  os.postAuthCustomerEmailpassVerificationConfirm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthCustomerProviders = os.getAuthCustomerProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthCustomerAuthProvider = os.postAuthCustomerAuthProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthCustomerAuthProviderCallback = os.postAuthCustomerAuthProviderCallback.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthCustomerAuthProviderRegister = os.postAuthCustomerAuthProviderRegister.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthCustomerAuthProviderResetPassword =
  os.postAuthCustomerAuthProviderResetPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthCustomerAuthProviderUpdate = os.postAuthCustomerAuthProviderUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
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
export const postAuthVerificationConfirm = os.postAuthVerificationConfirm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthVerificationRequest = os.postAuthVerificationRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
