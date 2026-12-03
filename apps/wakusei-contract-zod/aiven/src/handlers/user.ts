import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUserPasswordStrength = os.postUserPasswordStrength.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserUserId = os.deleteUserUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserPasswordResetVerificationCode =
  os.postUserPasswordResetVerificationCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserPasswordResetRequest = os.postUserPasswordResetRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserVerifyEmailVerificationCode = os.postUserVerifyEmailVerificationCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserCreditCodeCreditCode = os.getUserCreditCodeCreditCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
