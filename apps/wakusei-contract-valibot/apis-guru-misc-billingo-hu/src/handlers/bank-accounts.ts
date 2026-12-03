import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBankAccounts = os.getBankAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBankAccounts = os.postBankAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBankAccountsId = os.getBankAccountsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBankAccountsId = os.putBankAccountsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBankAccountsId = os.deleteBankAccountsId.handler(async ({ input }) => { throw new Error('Not implemented') })
