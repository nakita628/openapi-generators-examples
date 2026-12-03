import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsersUserId = os.getUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdRole = os.postUsersUserIdRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdApprove = os.postUsersUserIdApprove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdSuspend = os.postUsersUserIdSuspend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdRestore = os.postUsersUserIdRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersUserIdDelete = os.postUsersUserIdDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
