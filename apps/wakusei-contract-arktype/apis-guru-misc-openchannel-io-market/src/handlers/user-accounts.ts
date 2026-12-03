import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserAccounts = os.getUserAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserAccountsUserAccountId = os.getUserAccountsUserAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserAccountsUserAccountId = os.postUserAccountsUserAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUserAccountsUserAccountId = os.deleteUserAccountsUserAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUserAccountsUserAccountId = os.patchUserAccountsUserAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
