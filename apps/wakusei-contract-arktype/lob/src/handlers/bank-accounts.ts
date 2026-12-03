import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBankAccountsBankIdVerify = os.postBankAccountsBankIdVerify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBankAccountsBankId = os.getBankAccountsBankId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBankAccountsBankId = os.deleteBankAccountsBankId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBankAccounts = os.getBankAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBankAccounts = os.postBankAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
