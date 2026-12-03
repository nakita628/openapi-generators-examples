import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMePasswordStrength = os.postMePasswordStrength.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMe2fa = os.putMe2fa.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMe2faOtp = os.putMe2faOtp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeAccountInvitesAccept = os.postMeAccountInvitesAccept.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMeAccountInvites = os.getMeAccountInvites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeAccountInvitesReject = os.postMeAccountInvitesReject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMeAuthenticationMethodsUserAuthenticationMethodId =
  os.deleteMeAuthenticationMethodsUserAuthenticationMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeAuthenticationMethods = os.getMeAuthenticationMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMeExpireTokens = os.postMeExpireTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMe = os.getMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMe = os.patchMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeLogout = os.postMeLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMePassword = os.putMePassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMeReferralValidationReferralCode = os.getMeReferralValidationReferralCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
