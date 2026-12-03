import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMe = os.getUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersMeChangePassword = os.postUsersMeChangePassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsersUserId = os.getUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserId = os.deleteUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersUserId = os.patchUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
