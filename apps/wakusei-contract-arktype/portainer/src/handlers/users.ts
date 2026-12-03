import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersId = os.getUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersId = os.putUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersId = os.deleteUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdEffectiveAccess = os.getUsersIdEffectiveAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersIdHelmRepositories = os.getUsersIdHelmRepositories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersIdHelmRepositories = os.postUsersIdHelmRepositories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsersIdHelmRepositoriesRepositoryID =
  os.deleteUsersIdHelmRepositoriesRepositoryID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdMemberships = os.getUsersIdMemberships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersIdPasswd = os.putUsersIdPasswd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersIdTokens = os.getUsersIdTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersIdTokens = os.postUsersIdTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersIdTokensKeyID = os.deleteUsersIdTokensKeyID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersAdminCheck = os.getUsersAdminCheck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersAdminInit = os.postUsersAdminInit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMe = os.getUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
