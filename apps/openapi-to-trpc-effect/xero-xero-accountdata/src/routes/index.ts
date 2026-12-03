import { initTRPC } from '@trpc/server'
import { accountBalancesRouter } from './account-balances'
import { accountMovementsRouter } from './account-movements'
import { accountTransactionsRouter } from './account-transactions'

const t = initTRPC.create()

export const appRouter = t.router({
  accountBalances: accountBalancesRouter,
  accountMovements: accountMovementsRouter,
  accountTransactions: accountTransactionsRouter,
})
