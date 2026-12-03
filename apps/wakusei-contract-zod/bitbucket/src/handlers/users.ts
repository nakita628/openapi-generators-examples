import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsersSelectedUser = os.getUsersSelectedUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersSelectedUserGpgKeys = os.getUsersSelectedUserGpgKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersSelectedUserGpgKeys = os.postUsersSelectedUserGpgKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersSelectedUserGpgKeysFingerprint =
  os.getUsersSelectedUserGpgKeysFingerprint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersSelectedUserGpgKeysFingerprint =
  os.deleteUsersSelectedUserGpgKeysFingerprint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersSelectedUserPipelinesConfigVariables =
  os.getUsersSelectedUserPipelinesConfigVariables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersSelectedUserPipelinesConfigVariables =
  os.postUsersSelectedUserPipelinesConfigVariables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersSelectedUserPipelinesConfigVariablesVariableUuid =
  os.getUsersSelectedUserPipelinesConfigVariablesVariableUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersSelectedUserPipelinesConfigVariablesVariableUuid =
  os.putUsersSelectedUserPipelinesConfigVariablesVariableUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersSelectedUserPipelinesConfigVariablesVariableUuid =
  os.deleteUsersSelectedUserPipelinesConfigVariablesVariableUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersSelectedUserPropertiesAppKeyPropertyName =
  os.getUsersSelectedUserPropertiesAppKeyPropertyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersSelectedUserPropertiesAppKeyPropertyName =
  os.putUsersSelectedUserPropertiesAppKeyPropertyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersSelectedUserPropertiesAppKeyPropertyName =
  os.deleteUsersSelectedUserPropertiesAppKeyPropertyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersSelectedUserSshKeys = os.getUsersSelectedUserSshKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersSelectedUserSshKeys = os.postUsersSelectedUserSshKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersSelectedUserSshKeysKeyId = os.getUsersSelectedUserSshKeysKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putUsersSelectedUserSshKeysKeyId = os.putUsersSelectedUserSshKeysKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersSelectedUserSshKeysKeyId = os.deleteUsersSelectedUserSshKeysKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
