import { initTRPC } from '@trpc/server'
import { accountingCategoriesRouter } from './accounting-categories'
import { accountNameValidationRouter } from './account-name-validation'
import { accountsRouter } from './accounts'
import { analyticsRouter } from './analytics'
import { cardInvitationsRouter } from './card-invitations'
import { cardsRouter } from './cards'
import { counterpartiesRouter } from './counterparties'
import { counterpartyRouter } from './counterparty'
import { rateRouter } from './rate'
import { exchangeRouter } from './exchange'
import { exchangeReasonsRouter } from './exchange-reasons'
import { expensesRouter } from './expenses'
import { labelGroupsRouter } from './label-groups'
import { paymentDraftsRouter } from './payment-drafts'
import { payoutLinksRouter } from './payout-links'
import { sandboxRouter } from './sandbox'
import { taxRatesRouter } from './tax-rates'
import { teamMembersRouter } from './team-members'
import { rolesRouter } from './roles'
import { departmentsRouter } from './departments'
import { transactionsRouter } from './transactions'
import { transactionRouter } from './transaction'
import { payRouter } from './pay'
import { transferRouter } from './transfer'
import { transferReasonsRouter } from './transfer-reasons'
import { webhookRouter } from './webhook'
import { webhooksRouter } from './webhooks'

const t = initTRPC.create()

export const appRouter = t.router({
  accountingCategories: accountingCategoriesRouter,
  accountNameValidation: accountNameValidationRouter,
  accounts: accountsRouter,
  analytics: analyticsRouter,
  cardInvitations: cardInvitationsRouter,
  cards: cardsRouter,
  counterparties: counterpartiesRouter,
  counterparty: counterpartyRouter,
  rate: rateRouter,
  exchange: exchangeRouter,
  exchangeReasons: exchangeReasonsRouter,
  expenses: expensesRouter,
  labelGroups: labelGroupsRouter,
  paymentDrafts: paymentDraftsRouter,
  payoutLinks: payoutLinksRouter,
  sandbox: sandboxRouter,
  taxRates: taxRatesRouter,
  teamMembers: teamMembersRouter,
  roles: rolesRouter,
  departments: departmentsRouter,
  transactions: transactionsRouter,
  transaction: transactionRouter,
  pay: payRouter,
  transfer: transferRouter,
  transferReasons: transferReasonsRouter,
  webhook: webhookRouter,
  webhooks: webhooksRouter,
})
