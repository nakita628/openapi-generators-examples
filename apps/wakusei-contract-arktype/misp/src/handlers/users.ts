import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUsersInitiatePasswordResetUserIdFirstTimeReset =
  os.postUsersInitiatePasswordResetUserIdFirstTimeReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsersTotpDeleteUserId = os.deleteUsersTotpDeleteUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
