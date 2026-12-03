import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { authRouter } from './auth'
import { cobrandRouter } from './cobrand'
import { configsRouter } from './configs'
import { dataExtractsRouter } from './data-extracts'
import { derivedRouter } from './derived'
import { documentsRouter } from './documents'
import { holdingsRouter } from './holdings'
import { providerAccountsRouter } from './provider-accounts'
import { providersRouter } from './providers'
import { statementsRouter } from './statements'
import { transactionsRouter } from './transactions'
import { userRouter } from './user'
import { verificationRouter } from './verification'
import { verifyAccountRouter } from './verify-account'

const t = initTRPC.create()

export const appRouter = t.router({
  accounts: accountsRouter,
  auth: authRouter,
  cobrand: cobrandRouter,
  configs: configsRouter,
  dataExtracts: dataExtractsRouter,
  derived: derivedRouter,
  documents: documentsRouter,
  holdings: holdingsRouter,
  providerAccounts: providerAccountsRouter,
  providers: providersRouter,
  statements: statementsRouter,
  transactions: transactionsRouter,
  user: userRouter,
  verification: verificationRouter,
  verifyAccount: verifyAccountRouter,
})
