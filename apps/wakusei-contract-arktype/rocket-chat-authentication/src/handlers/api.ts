import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postApiV1Login = os.postApiV1Login.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1Logout = os.postApiV1Logout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1LoginCodeRedeem = os.postApiV1LoginCodeRedeem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Me = os.getApiV1Me.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1Users2faEnableEmail = os.postApiV1Users2faEnableEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1Users2faSendEmailCode = os.postApiV1Users2faSendEmailCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1Users2faDisableEmail = os.postApiV1Users2faDisableEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersEnableTotp = os.postApiV1UsersEnableTotp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1UsersValidateTotp = os.postApiV1UsersValidateTotp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersDisableTotp = os.postApiV1UsersDisableTotp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1UsersRegenerateTotpCodes = os.postApiV1UsersRegenerateTotpCodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1UsersTotpCodesRemaining = os.getApiV1UsersTotpCodesRemaining.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1TwoFactorChallengesSendEmailCode =
  os.postApiV1TwoFactorChallengesSendEmailCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1TwoFactorChallengesVerifyChallenge =
  os.postApiV1TwoFactorChallengesVerifyChallenge.handler(async ({ input }) => { throw new Error('Not implemented') })
