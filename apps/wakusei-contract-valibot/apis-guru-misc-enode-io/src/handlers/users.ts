import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteUsersUserId = os.deleteUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersUserIdAuthorization = os.deleteUsersUserIdAuthorization.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsersUserIdLink = os.postUsersUserIdLink.handler(async ({ input }) => { throw new Error('Not implemented') })
