import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccount = os.getAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccount = os.postAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountEmail = os.patchAccountEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountIdentities = os.getAccountIdentities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountIdentitiesIdentityId = os.deleteAccountIdentitiesIdentityId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountJwts = os.postAccountJwts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountLogs = os.getAccountLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountMfa = os.patchAccountMfa.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountMfaAuthenticatorsType = os.postAccountMfaAuthenticatorsType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountMfaAuthenticatorsType = os.putAccountMfaAuthenticatorsType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountMfaAuthenticatorsType = os.deleteAccountMfaAuthenticatorsType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountMfaChallenge = os.postAccountMfaChallenge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountMfaChallenge = os.putAccountMfaChallenge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountMfaFactors = os.getAccountMfaFactors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountMfaRecoveryCodes = os.getAccountMfaRecoveryCodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountMfaRecoveryCodes = os.postAccountMfaRecoveryCodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAccountMfaRecoveryCodes = os.patchAccountMfaRecoveryCodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAccountName = os.patchAccountName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountPassword = os.patchAccountPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountPhone = os.patchAccountPhone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountPrefs = os.getAccountPrefs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountPrefs = os.patchAccountPrefs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountRecovery = os.postAccountRecovery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountRecovery = os.putAccountRecovery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountSessions = os.getAccountSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountSessions = os.deleteAccountSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountSessionsAnonymous = os.postAccountSessionsAnonymous.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountSessionsEmail = os.postAccountSessionsEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountSessionsMagicUrl = os.putAccountSessionsMagicUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountSessionsPhone = os.putAccountSessionsPhone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountSessionsToken = os.postAccountSessionsToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountSessionsSessionId = os.getAccountSessionsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountSessionsSessionId = os.deleteAccountSessionsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAccountSessionsSessionId = os.patchAccountSessionsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAccountStatus = os.patchAccountStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountTokensEmail = os.postAccountTokensEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountTokensMagicUrl = os.postAccountTokensMagicUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountTokensOauth2Provider = os.getAccountTokensOauth2Provider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountTokensPhone = os.postAccountTokensPhone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountVerification = os.postAccountVerification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountVerification = os.putAccountVerification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountVerificationPhone = os.postAccountVerificationPhone.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountVerificationPhone = os.putAccountVerificationPhone.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
