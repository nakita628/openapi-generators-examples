import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUsersUserIDPassword = os.postUsersUserIDPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersUserIDPassword = os.putUsersUserIDPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserID = os.getUsersUserID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserID = os.deleteUsersUserID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersUserID = os.patchUsersUserID.handler(async ({ input }) => { throw new Error('Not implemented') })
