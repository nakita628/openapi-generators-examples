import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Currencies = os.getV2Currencies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2FundingAccounts = os.getV2FundingAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FundingAccounts = os.postV2FundingAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2FundingAccountsFundingAccountId = os.getV2FundingAccountsFundingAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2PayorsPayorId = os.getV2PayorsPayorId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SourceAccounts = os.getV2SourceAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SourceAccountsSourceAccountId = os.getV2SourceAccountsSourceAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2SourceAccountsSourceAccountIdFundingRequest =
  os.postV2SourceAccountsSourceAccountIdFundingRequest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2SourceAccountsSourceAccountIdTransfers =
  os.postV2SourceAccountsSourceAccountIdTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SupportedCountries = os.getV2SupportedCountries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Users = os.getV2Users.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2UsersInvite = os.postV2UsersInvite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2UsersRegistrationSms = os.postV2UsersRegistrationSms.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2UsersSelf = os.getV2UsersSelf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2UsersSelfMfaUnregister = os.postV2UsersSelfMfaUnregister.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2UsersSelfPassword = os.postV2UsersSelfPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2UsersSelfPasswordValidate = os.postV2UsersSelfPasswordValidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2UsersSelfUserDetailsUpdate = os.postV2UsersSelfUserDetailsUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2UsersUserId = os.getV2UsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2UsersUserId = os.deleteV2UsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2UsersUserIdDisable = os.postV2UsersUserIdDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2UsersUserIdEnable = os.postV2UsersUserIdEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2UsersUserIdMfaUnregister = os.postV2UsersUserIdMfaUnregister.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2UsersUserIdRoleUpdate = os.postV2UsersUserIdRoleUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2UsersUserIdTokens = os.postV2UsersUserIdTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2UsersUserIdUnlock = os.postV2UsersUserIdUnlock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2UsersUserIdUserDetailsUpdate = os.postV2UsersUserIdUserDetailsUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
