import { initTRPC } from '@trpc/server'
import { subscriptionsRouter } from './subscriptions'
import { customersRouter } from './customers'
import { tokensRouter } from './tokens'
import { paymentSourcesRouter } from './payment-sources'
import { vaultedPaymentMethodsRouter } from './vaulted-payment-methods'
import { virtualBankAccountsRouter } from './virtual-bank-accounts'
import { cardsRouter } from './cards'
import { promotionalCreditsRouter } from './promotional-credits'
import { gatewayRequestLogsRouter } from './gateway-request-logs'
import { gatewayWebhookLogsRouter } from './gateway-webhook-logs'
import { invoicesRouter } from './invoices'
import { paymentSchedulesRouter } from './payment-schedules'
import { creditNotesRouter } from './credit-notes'
import { unbilledChargesRouter } from './unbilled-charges'
import { ordersRouter } from './orders'
import { giftsRouter } from './gifts'
import { transactionsRouter } from './transactions'
import { disputesRouter } from './disputes'
import { hostedPagesRouter } from './hosted-pages'
import { estimatesRouter } from './estimates'
import { quotesRouter } from './quotes'
import { couponsRouter } from './coupons'
import { couponSetsRouter } from './coupon-sets'
import { couponCodesRouter } from './coupon-codes'
import { addressesRouter } from './addresses'
import { usagesRouter } from './usages'
import { eventsRouter } from './events'
import { commentsRouter } from './comments'
import { portalSessionsRouter } from './portal-sessions'
import { siteMigrationDetailsRouter } from './site-migration-details'
import { resourceMigrationsRouter } from './resource-migrations'
import { timeMachinesRouter } from './time-machines'
import { exportsRouter } from './exports'
import { fullExportsRouter } from './full-exports'
import { paymentIntentsRouter } from './payment-intents'
import { customFieldConfigsRouter } from './custom-field-configs'
import { itemFamiliesRouter } from './item-families'
import { productsRouter } from './products'
import { variantsRouter } from './variants'
import { itemsRouter } from './items'
import { priceVariantsRouter } from './price-variants'
import { itemPricesRouter } from './item-prices'
import { attachedItemsRouter } from './attached-items'
import { differentialPricesRouter } from './differential-prices'
import { priceRampsRouter } from './price-ramps'
import { configurationsRouter } from './configurations'
import { featuresRouter } from './features'
import { creditUnitsRouter } from './credit-units'
import { entitlementsRouter } from './entitlements'
import { inAppSubscriptionsRouter } from './in-app-subscriptions'
import { nonSubscriptionsRouter } from './non-subscriptions'
import { businessEntitiesRouter } from './business-entities'
import { purchasesRouter } from './purchases'
import { paymentVouchersRouter } from './payment-vouchers'
import { csvTaxRulesRouter } from './csv-tax-rules'
import { organizationDetailsRouter } from './organization-details'
import { currenciesRouter } from './currencies'
import { rampsRouter } from './ramps'
import { paymentScheduleSchemesRouter } from './payment-schedule-schemes'
import { pc2MigrationsRouter } from './pc2-migrations'
import { pc2MigrationItemFamiliesRouter } from './pc2-migration-item-families'
import { pc2MigrationItemsRouter } from './pc2-migration-items'
import { pc2MigrationItemPricesRouter } from './pc2-migration-item-prices'
import { pricingPageSessionsRouter } from './pricing-page-sessions'
import { sitePcMetaRecordsRouter } from './site-pc-meta-records'
import { omnichannelSubscriptionsRouter } from './omnichannel-subscriptions'
import { omnichannelSubscriptionItemsRouter } from './omnichannel-subscription-items'
import { recordedPurchasesRouter } from './recorded-purchases'
import { omnichannelOneTimeOrdersRouter } from './omnichannel-one-time-orders'
import { rulesRouter } from './rules'
import { retrySegmentsRouter } from './retry-segments'
import { metersRouter } from './meters'
import { usageEventsRouter } from './usage-events'
import { batchRouter } from './batch'
import { meteredFeaturesRouter } from './metered-features'
import { usageFilesRouter } from './usage-files'
import { einvoicesRouter } from './einvoices'
import { personalizedOffersRouter } from './personalized-offers'
import { offerFulfillmentsRouter } from './offer-fulfillments'
import { offerEventsRouter } from './offer-events'
import { webhookEndpointsRouter } from './webhook-endpoints'
import { businessRulesRouter } from './business-rules'
import { businessRulesetsRouter } from './business-rulesets'
import { alertsRouter } from './alerts'
import { collectionsPaymentPromisesRouter } from './collections-payment-promises'
import { ledgerAccountBalancesRouter } from './ledger-account-balances'
import { ledgerOperationsRouter } from './ledger-operations'
import { grantBlocksRouter } from './grant-blocks'
import { promotionalGrantsRouter } from './promotional-grants'

const t = initTRPC.create()

export const appRouter = t.router({
  subscriptions: subscriptionsRouter,
  customers: customersRouter,
  tokens: tokensRouter,
  paymentSources: paymentSourcesRouter,
  vaultedPaymentMethods: vaultedPaymentMethodsRouter,
  virtualBankAccounts: virtualBankAccountsRouter,
  cards: cardsRouter,
  promotionalCredits: promotionalCreditsRouter,
  gatewayRequestLogs: gatewayRequestLogsRouter,
  gatewayWebhookLogs: gatewayWebhookLogsRouter,
  invoices: invoicesRouter,
  paymentSchedules: paymentSchedulesRouter,
  creditNotes: creditNotesRouter,
  unbilledCharges: unbilledChargesRouter,
  orders: ordersRouter,
  gifts: giftsRouter,
  transactions: transactionsRouter,
  disputes: disputesRouter,
  hostedPages: hostedPagesRouter,
  estimates: estimatesRouter,
  quotes: quotesRouter,
  coupons: couponsRouter,
  couponSets: couponSetsRouter,
  couponCodes: couponCodesRouter,
  addresses: addressesRouter,
  usages: usagesRouter,
  events: eventsRouter,
  comments: commentsRouter,
  portalSessions: portalSessionsRouter,
  siteMigrationDetails: siteMigrationDetailsRouter,
  resourceMigrations: resourceMigrationsRouter,
  timeMachines: timeMachinesRouter,
  exports: exportsRouter,
  fullExports: fullExportsRouter,
  paymentIntents: paymentIntentsRouter,
  customFieldConfigs: customFieldConfigsRouter,
  itemFamilies: itemFamiliesRouter,
  products: productsRouter,
  variants: variantsRouter,
  items: itemsRouter,
  priceVariants: priceVariantsRouter,
  itemPrices: itemPricesRouter,
  attachedItems: attachedItemsRouter,
  differentialPrices: differentialPricesRouter,
  priceRamps: priceRampsRouter,
  configurations: configurationsRouter,
  features: featuresRouter,
  creditUnits: creditUnitsRouter,
  entitlements: entitlementsRouter,
  inAppSubscriptions: inAppSubscriptionsRouter,
  nonSubscriptions: nonSubscriptionsRouter,
  businessEntities: businessEntitiesRouter,
  purchases: purchasesRouter,
  paymentVouchers: paymentVouchersRouter,
  csvTaxRules: csvTaxRulesRouter,
  organizationDetails: organizationDetailsRouter,
  currencies: currenciesRouter,
  ramps: rampsRouter,
  paymentScheduleSchemes: paymentScheduleSchemesRouter,
  pc2Migrations: pc2MigrationsRouter,
  pc2MigrationItemFamilies: pc2MigrationItemFamiliesRouter,
  pc2MigrationItems: pc2MigrationItemsRouter,
  pc2MigrationItemPrices: pc2MigrationItemPricesRouter,
  pricingPageSessions: pricingPageSessionsRouter,
  sitePcMetaRecords: sitePcMetaRecordsRouter,
  omnichannelSubscriptions: omnichannelSubscriptionsRouter,
  omnichannelSubscriptionItems: omnichannelSubscriptionItemsRouter,
  recordedPurchases: recordedPurchasesRouter,
  omnichannelOneTimeOrders: omnichannelOneTimeOrdersRouter,
  rules: rulesRouter,
  retrySegments: retrySegmentsRouter,
  meters: metersRouter,
  usageEvents: usageEventsRouter,
  batch: batchRouter,
  meteredFeatures: meteredFeaturesRouter,
  usageFiles: usageFilesRouter,
  einvoices: einvoicesRouter,
  personalizedOffers: personalizedOffersRouter,
  offerFulfillments: offerFulfillmentsRouter,
  offerEvents: offerEventsRouter,
  webhookEndpoints: webhookEndpointsRouter,
  businessRules: businessRulesRouter,
  businessRulesets: businessRulesetsRouter,
  alerts: alertsRouter,
  collectionsPaymentPromises: collectionsPaymentPromisesRouter,
  ledgerAccountBalances: ledgerAccountBalancesRouter,
  ledgerOperations: ledgerOperationsRouter,
  grantBlocks: grantBlocksRouter,
  promotionalGrants: promotionalGrantsRouter,
})
