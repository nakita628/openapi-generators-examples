import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersLogin = os.postUsersLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersLogout = os.postUsersLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserUsername = os.getUsersUserUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersUserUsername = os.putUsersUserUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserUsername = os.deleteUsersUserUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
