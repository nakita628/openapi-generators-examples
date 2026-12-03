import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsers = os.getUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsers = os.postUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserId = os.getUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUsersUserId = os.putUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserId = os.deleteUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserIdConversations = os.getUsersUserIdConversations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
