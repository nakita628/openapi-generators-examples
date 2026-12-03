import { initTRPC } from '@trpc/server'
import { atmsRouter } from './atms'
import { branchesRouter } from './branches'
import { businessCurrentAccountsRouter } from './business-current-accounts'
import { commercialCreditCardsRouter } from './commercial-credit-cards'
import { personalCurrentAccountsRouter } from './personal-current-accounts'
import { unsecuredSmeLoansRouter } from './unsecured-sme-loans'

const t = initTRPC.create()

export const appRouter = t.router({
  atms: atmsRouter,
  branches: branchesRouter,
  businessCurrentAccounts: businessCurrentAccountsRouter,
  commercialCreditCards: commercialCreditCardsRouter,
  personalCurrentAccounts: personalCurrentAccountsRouter,
  unsecuredSmeLoans: unsecuredSmeLoansRouter,
})
