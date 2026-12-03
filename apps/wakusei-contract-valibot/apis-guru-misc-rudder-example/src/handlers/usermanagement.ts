import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUsermanagement = os.postUsermanagement.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsermanagementRoles = os.getUsermanagementRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsermanagementUpdateUsername = os.postUsermanagementUpdateUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsermanagementUsers = os.getUsermanagementUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsermanagementUsersReload = os.getUsermanagementUsersReload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsermanagementUsername = os.deleteUsermanagementUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
