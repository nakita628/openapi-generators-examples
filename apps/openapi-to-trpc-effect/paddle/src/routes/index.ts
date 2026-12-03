import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { customersRouter } from './customers'
import { adjustmentsRouter } from './adjustments'
import { settingsRouter } from './settings'
import { checkoutDomainsRouter } from './checkout-domains'
import { clientTokensRouter } from './client-tokens'
import { countriesRouter } from './countries'
import { currenciesRouter } from './currencies'
import { discountGroupsRouter } from './discount-groups'
import { discountsRouter } from './discounts'
import { eventTypesRouter } from './event-types'
import { eventsRouter } from './events'
import { ipsRouter } from './ips'
import { metricsRouter } from './metrics'
import { notificationSettingsRouter } from './notification-settings'
import { notificationsRouter } from './notifications'
import { pricesRouter } from './prices'
import { pricingPreviewRouter } from './pricing-preview'
import { productsRouter } from './products'
import { reportsRouter } from './reports'
import { rootRouter } from './root'
import { simulationTypesRouter } from './simulation-types'
import { simulationsRouter } from './simulations'
import { subscriptionsRouter } from './subscriptions'
import { transactionsRouter } from './transactions'
import { verificationsRouter } from './verifications'

const t = initTRPC.create()

export const appRouter = t.router({
  account: accountRouter,
  customers: customersRouter,
  adjustments: adjustmentsRouter,
  settings: settingsRouter,
  checkoutDomains: checkoutDomainsRouter,
  clientTokens: clientTokensRouter,
  countries: countriesRouter,
  currencies: currenciesRouter,
  discountGroups: discountGroupsRouter,
  discounts: discountsRouter,
  eventTypes: eventTypesRouter,
  events: eventsRouter,
  ips: ipsRouter,
  metrics: metricsRouter,
  notificationSettings: notificationSettingsRouter,
  notifications: notificationsRouter,
  prices: pricesRouter,
  pricingPreview: pricingPreviewRouter,
  products: productsRouter,
  reports: reportsRouter,
  root: rootRouter,
  simulationTypes: simulationTypesRouter,
  simulations: simulationsRouter,
  subscriptions: subscriptionsRouter,
  transactions: transactionsRouter,
  verifications: verificationsRouter,
})
