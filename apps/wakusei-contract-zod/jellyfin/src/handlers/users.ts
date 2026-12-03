import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserId = os.getUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserId = os.deleteUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdPolicy = os.postUsersUserIdPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersAuthenticateByName = os.postUsersAuthenticateByName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersAuthenticateWithQuickConnect =
  os.postUsersAuthenticateWithQuickConnect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersConfiguration = os.postUsersConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersForgotPassword = os.postUsersForgotPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersForgotPasswordPin = os.postUsersForgotPasswordPin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersMe = os.getUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersNew = os.postUsersNew.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersPassword = os.postUsersPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersPublic = os.getUsersPublic.handler(async ({ input }) => { throw new Error('Not implemented') })
