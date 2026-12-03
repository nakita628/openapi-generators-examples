import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAccountHolders = os.postAccountHolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountHoldersId = os.getAccountHoldersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAccountHoldersId = os.patchAccountHoldersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountHoldersIdBalanceAccounts = os.getAccountHoldersIdBalanceAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountHoldersIdTaxForms = os.getAccountHoldersIdTaxForms.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountHoldersIdTransactionRules = os.getAccountHoldersIdTransactionRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountHoldersIdTaxFormSummary = os.getAccountHoldersIdTaxFormSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
