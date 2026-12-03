import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUsername = os.deleteUsersUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersUsernamePassword = os.putUsersUsernamePassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersUsernameRole = os.putUsersUsernameRole.handler(async ({ input }) => { throw new Error('Not implemented') })
