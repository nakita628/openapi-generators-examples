import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersId = os.getUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersId = os.putUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersId = os.deleteUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsersId = os.patchUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
