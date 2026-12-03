import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccounts = os.getAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccounts = os.postAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccounts = os.putAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsPassword = os.postAccountsPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsPaymentMethods = os.getAccountsPaymentMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountsSettings = os.postAccountsSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountsSignIn = os.postAccountsSignIn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountsUpdatePassword = os.putAccountsUpdatePassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
