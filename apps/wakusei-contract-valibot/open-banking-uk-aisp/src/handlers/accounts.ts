import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccounts = os.getAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountId = os.getAccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdBalances = os.getAccountsAccountIdBalances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdBeneficiaries = os.getAccountsAccountIdBeneficiaries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdDirectDebits = os.getAccountsAccountIdDirectDebits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdOffers = os.getAccountsAccountIdOffers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdParties = os.getAccountsAccountIdParties.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdParty = os.getAccountsAccountIdParty.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdProduct = os.getAccountsAccountIdProduct.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdScheduledPayments =
  os.getAccountsAccountIdScheduledPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdStandingOrders = os.getAccountsAccountIdStandingOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdStatements = os.getAccountsAccountIdStatements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountsAccountIdStatementsStatementId =
  os.getAccountsAccountIdStatementsStatementId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdStatementsStatementIdFile =
  os.getAccountsAccountIdStatementsStatementIdFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdStatementsStatementIdTransactions =
  os.getAccountsAccountIdStatementsStatementIdTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountsAccountIdTransactions = os.getAccountsAccountIdTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
