import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccounts = os.getAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccounts = os.postAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsEvaluateAddress = os.postAccountsEvaluateAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsHistoricalBalances = os.getAccountsHistoricalBalances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountId = os.getAccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountsAccountId = os.putAccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountsAccountId = os.deleteAccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
