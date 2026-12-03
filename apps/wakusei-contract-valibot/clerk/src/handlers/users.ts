import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putUsersUserIdEmailAddress = os.putUsersUserIdEmailAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putUsersUserIdPhoneNumber = os.putUsersUserIdPhoneNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersCount = os.getUsersCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserId = os.getUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserId = os.deleteUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersUserId = os.patchUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdBan = os.postUsersUserIdBan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdUnban = os.postUsersUserIdUnban.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersBan = os.postUsersBan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUnban = os.postUsersUnban.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdLock = os.postUsersUserIdLock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdUnlock = os.postUsersUserIdUnlock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdMerge = os.postUsersUserIdMerge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdProfileImage = os.postUsersUserIdProfileImage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersUserIdProfileImage = os.deleteUsersUserIdProfileImage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putUsersUserIdMetadata = os.putUsersUserIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersUserIdMetadata = os.patchUsersUserIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdBillingSubscription = os.getUsersUserIdBillingSubscription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdBillingCredits = os.getUsersUserIdBillingCredits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserIdBillingCredits = os.postUsersUserIdBillingCredits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserIdOauthAccessTokensProvider =
  os.getUsersUserIdOauthAccessTokensProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdOrganizationMemberships =
  os.getUsersUserIdOrganizationMemberships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdOrganizationInvitations =
  os.getUsersUserIdOrganizationInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdRemovePassword = os.postUsersUserIdRemovePassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserIdVerifyPassword = os.postUsersUserIdVerifyPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserIdVerifyTotp = os.postUsersUserIdVerifyTotp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersUserIdMfa = os.deleteUsersUserIdMfa.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserIdBackupCode = os.deleteUsersUserIdBackupCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersUserIdPasskeysPasskeyIdentificationId =
  os.deleteUsersUserIdPasskeysPasskeyIdentificationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdTrustedDevices = os.getUsersUserIdTrustedDevices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersUserIdTrustedDevicesTrustedDeviceId =
  os.deleteUsersUserIdTrustedDevicesTrustedDeviceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserIdWeb3WalletsWeb3WalletIdentificationId =
  os.deleteUsersUserIdWeb3WalletsWeb3WalletIdentificationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserIdTotp = os.deleteUsersUserIdTotp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserIdExternalAccountsExternalAccountId =
  os.deleteUsersUserIdExternalAccountsExternalAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
