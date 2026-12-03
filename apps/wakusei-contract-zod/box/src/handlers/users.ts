import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMe = os.getUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersTerminateSessions = os.postUsersTerminateSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserId = os.getUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersUserId = os.putUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserId = os.deleteUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdAvatar = os.getUsersUserIdAvatar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdAvatar = os.postUsersUserIdAvatar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserIdAvatar = os.deleteUsersUserIdAvatar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersUserIdFolders0 = os.putUsersUserIdFolders0.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdEmailAliases = os.getUsersUserIdEmailAliases.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserIdEmailAliases = os.postUsersUserIdEmailAliases.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersUserIdEmailAliasesEmailAliasId =
  os.deleteUsersUserIdEmailAliasesEmailAliasId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdMemberships = os.getUsersUserIdMemberships.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
