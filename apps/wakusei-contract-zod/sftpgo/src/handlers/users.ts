import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUsername = os.getUsersUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersUsername = os.putUsersUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUsername = os.deleteUsersUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersUsername2faDisable = os.putUsersUsername2faDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUsernameForgotPassword = os.postUsersUsernameForgotPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUsernameResetPassword = os.postUsersUsernameResetPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
