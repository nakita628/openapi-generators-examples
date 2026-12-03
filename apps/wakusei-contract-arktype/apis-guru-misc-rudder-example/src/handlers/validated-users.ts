import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postValidatedUsers = os.postValidatedUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteValidatedUsersUsername = os.deleteValidatedUsersUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
