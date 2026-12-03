import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccounts = os.getAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountId = os.getAccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdBankDetails = os.getAccountsAccountIdBankDetails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
