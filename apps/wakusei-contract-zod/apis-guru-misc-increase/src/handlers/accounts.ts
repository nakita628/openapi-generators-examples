import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccounts = os.getAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccounts = os.postAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountId = os.getAccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountsAccountId = os.patchAccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsAccountIdClose = os.postAccountsAccountIdClose.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
