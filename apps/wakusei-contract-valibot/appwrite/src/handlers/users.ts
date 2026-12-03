import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersArgon2 = os.postUsersArgon2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersBcrypt = os.postUsersBcrypt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdentities = os.getUsersIdentities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersIdentitiesIdentityId = os.deleteUsersIdentitiesIdentityId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersMd5 = os.postUsersMd5.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersPhpass = os.postUsersPhpass.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersScrypt = os.postUsersScrypt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersScryptModified = os.postUsersScryptModified.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersSha = os.postUsersSha.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserId = os.getUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserId = os.deleteUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersUserIdEmail = os.patchUsersUserIdEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdJwts = os.postUsersUserIdJwts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersUserIdLabels = os.putUsersUserIdLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdLogs = os.getUsersUserIdLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdMemberships = os.getUsersUserIdMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUsersUserIdMfa = os.patchUsersUserIdMfa.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserIdMfaAuthenticatorsType =
  os.deleteUsersUserIdMfaAuthenticatorsType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdMfaFactors = os.getUsersUserIdMfaFactors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdMfaRecoveryCodes = os.getUsersUserIdMfaRecoveryCodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putUsersUserIdMfaRecoveryCodes = os.putUsersUserIdMfaRecoveryCodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUsersUserIdMfaRecoveryCodes = os.patchUsersUserIdMfaRecoveryCodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUsersUserIdName = os.patchUsersUserIdName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersUserIdPassword = os.patchUsersUserIdPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersUserIdPhone = os.patchUsersUserIdPhone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdPrefs = os.getUsersUserIdPrefs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersUserIdPrefs = os.patchUsersUserIdPrefs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdSessions = os.getUsersUserIdSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdSessions = os.postUsersUserIdSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserIdSessions = os.deleteUsersUserIdSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersUserIdSessionsSessionId = os.deleteUsersUserIdSessionsSessionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUsersUserIdStatus = os.patchUsersUserIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdTargets = os.getUsersUserIdTargets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdTargets = os.postUsersUserIdTargets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdTargetsTargetId = os.getUsersUserIdTargetsTargetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersUserIdTargetsTargetId = os.deleteUsersUserIdTargetsTargetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUsersUserIdTargetsTargetId = os.patchUsersUserIdTargetsTargetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserIdTokens = os.postUsersUserIdTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersUserIdVerification = os.patchUsersUserIdVerification.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUsersUserIdVerificationPhone = os.patchUsersUserIdVerificationPhone.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
