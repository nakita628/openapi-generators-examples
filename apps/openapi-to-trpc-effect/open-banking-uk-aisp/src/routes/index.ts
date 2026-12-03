import { initTRPC } from '@trpc/server'
import { accountAccessConsentsRouter } from './account-access-consents'
import { accountsRouter } from './accounts'
import { balancesRouter } from './balances'
import { beneficiariesRouter } from './beneficiaries'
import { directDebitsRouter } from './direct-debits'
import { offersRouter } from './offers'
import { partyRouter } from './party'
import { productsRouter } from './products'
import { scheduledPaymentsRouter } from './scheduled-payments'
import { standingOrdersRouter } from './standing-orders'
import { statementsRouter } from './statements'
import { transactionsRouter } from './transactions'

const t = initTRPC.create()

export const appRouter = t.router({
  accountAccessConsents: accountAccessConsentsRouter,
  accounts: accountsRouter,
  balances: balancesRouter,
  beneficiaries: beneficiariesRouter,
  directDebits: directDebitsRouter,
  offers: offersRouter,
  party: partyRouter,
  products: productsRouter,
  scheduledPayments: scheduledPaymentsRouter,
  standingOrders: standingOrdersRouter,
  statements: statementsRouter,
  transactions: transactionsRouter,
})
