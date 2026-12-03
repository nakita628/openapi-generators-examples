import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BalanceCurrencySchema,
  BalanceCurrencyUpdateSchema,
  CheckoutFeaturesSchema,
  CheckoutFeaturesUpdateSchema,
  CheckoutPaymentMethodSettingsSchema,
  CheckoutPaymentMethodSettingsUpdateSchema,
  CheckoutRecoverySchema,
  CheckoutRecoveryUpdateSchema,
  CheckoutStylesOverlaySchema,
  CheckoutStylesOverlayUpdateSchema,
  CheckoutUrlSchema,
  CheckoutUrlUpdateSchema,
  CurrencyConversionsSchema,
  CurrencyConversionsUpdateSchema,
  MetaSchema,
  StatementDescriptorSettingsSchema,
  StatementDescriptorSettingsUpdateSchema,
  TaxSettingsSchema,
  TaxSettingsUpdateSchema,
} from '../components'

export const getSettingsBalanceCurrency = os
  .route({
    method: 'GET',
    path: '/settings/balance-currency',
    tags: ['Settings'],
    summary: 'Get balance currency settings',
    description:
      "Returns the balance currency settings for your account.\n\nIncludes the currency that your Paddle balance is held in and paid out from (`primary`), the currency that you'd like it to be held in instead (`preferred`), and the currencies enabled for your account (`enabled`).",
    successDescription: 'The request has succeeded.',
  })
  .output(v.object({ data: BalanceCurrencySchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSettingsBalanceCurrency = os
  .route({
    method: 'PATCH',
    path: '/settings/balance-currency',
    tags: ['Settings'],
    summary: 'Update balance currency settings',
    description:
      "Updates the balance currency settings for your account.\n\nYou can only change `preferred`. Paddle then updates `primary` to match, but when depends on your account.\n\nIf more than one currency is in `enabled`, Paddle updates `primary` immediately. `preferred` must be one of the currencies in `enabled`, otherwise the request returns an `invalid_field` error.\n\nOtherwise, Paddle updates `primary` when your balance is zero. That's immediately if it's already zero, or after your next payout if it isn't. Until then, `primary` and `preferred` are different.\n\nIf successful, your response includes a copy of the updated balance currency settings entity.",
    successDescription: 'The request has succeeded.',
  })
  .input(BalanceCurrencyUpdateSchema)
  .output(v.object({ data: BalanceCurrencySchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsCheckoutFeatures = os
  .route({
    method: 'GET',
    path: '/settings/checkout-features',
    tags: ['Settings'],
    summary: 'Get checkout feature settings',
    description:
      'Returns the checkout feature settings for your account.\n\nIncludes whether discount codes (`discounts_enabled`), the marketing consent checkbox (`audience_opt_in`), and saved payment methods (`saved_payment_methods_enabled`) are enabled at checkout.',
    successDescription: 'The request has succeeded.',
  })
  .output(v.object({ data: CheckoutFeaturesSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSettingsCheckoutFeatures = os
  .route({
    method: 'PATCH',
    path: '/settings/checkout-features',
    tags: ['Settings'],
    summary: 'Update checkout feature settings',
    description:
      'Updates the checkout feature settings for your account.\n\nSend only the fields that you want to change. Fields that you omit keep their current value.\n\nIf successful, your response includes a copy of the updated checkout feature settings entity.',
    successDescription: 'The request has succeeded.',
  })
  .input(CheckoutFeaturesUpdateSchema)
  .output(v.object({ data: CheckoutFeaturesSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsCheckoutPaymentMethods = os
  .route({
    method: 'GET',
    path: '/settings/checkout-payment-methods',
    tags: ['Settings'],
    summary: 'Get checkout payment method settings',
    description:
      'Returns the checkout payment method settings for your account.\n\nEvery supported payment method is always present, with your stored preference (`enabled`) and whether Paddle offers it on your account (`available`).',
    successDescription: 'The request has succeeded.',
  })
  .output(v.object({ data: CheckoutPaymentMethodSettingsSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSettingsCheckoutPaymentMethods = os
  .route({
    method: 'PATCH',
    path: '/settings/checkout-payment-methods',
    tags: ['Settings'],
    summary: 'Update checkout payment method settings',
    description:
      "Updates the checkout payment method settings for your account.\n\nSend only the payment methods that you want to change. Payment methods that you omit keep their current value. Paddle sets `available`, so you can't update it.\n\nReturns a `checkout_payment_method_not_available` error if you enable a payment method that isn't available on your account, and a `checkout_payment_method_unknown` error if the request includes a payment method that Paddle doesn't recognize.\n\nIf successful, your response includes a copy of the updated checkout payment method settings entity.",
    successDescription: 'The request has succeeded.',
  })
  .input(CheckoutPaymentMethodSettingsUpdateSchema)
  .output(v.object({ data: CheckoutPaymentMethodSettingsSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsCheckoutRecovery = os
  .route({
    method: 'GET',
    path: '/settings/checkout-recovery',
    tags: ['Settings'],
    summary: 'Get checkout recovery settings',
    description:
      'Returns the checkout recovery settings for your account.\n\nThese control whether Paddle emails customers who abandon a checkout, and the discount that the email offers.',
    successDescription: 'The request has succeeded.',
  })
  .output(v.object({ data: CheckoutRecoverySchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSettingsCheckoutRecovery = os
  .route({
    method: 'PATCH',
    path: '/settings/checkout-recovery',
    tags: ['Settings'],
    summary: 'Update checkout recovery settings',
    description:
      'Updates the checkout recovery settings for your account.\n\nSend only the fields that you want to change. Fields that you omit keep their current value. Pass `null` to clear `discount` and stop offering a discount.\n\nIf successful, your response includes a copy of the updated checkout recovery settings entity.',
    successDescription: 'The request has succeeded.',
  })
  .input(CheckoutRecoveryUpdateSchema)
  .output(v.object({ data: CheckoutRecoverySchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsCheckoutStylesOverlay = os
  .route({
    method: 'GET',
    path: '/settings/checkout-styles-overlay',
    tags: ['Settings'],
    summary: 'Get overlay checkout style settings',
    description:
      'Returns the overlay checkout style settings for your account.\n\nIncludes the brand color (`primary_checkout_color`) used by overlay checkout.',
    successDescription: 'The request has succeeded.',
  })
  .output(v.object({ data: CheckoutStylesOverlaySchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSettingsCheckoutStylesOverlay = os
  .route({
    method: 'PATCH',
    path: '/settings/checkout-styles-overlay',
    tags: ['Settings'],
    summary: 'Update overlay checkout style settings',
    description:
      'Updates the overlay checkout style settings for your account.\n\nSend only the fields that you want to change. Fields that you omit keep their current value. Pass `null` to clear `primary_checkout_color` and use the default checkout color.\n\nIf successful, your response includes a copy of the updated overlay checkout style settings entity.',
    successDescription: 'The request has succeeded.',
  })
  .input(CheckoutStylesOverlayUpdateSchema)
  .output(v.object({ data: CheckoutStylesOverlaySchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsCheckoutUrl = os
  .route({
    method: 'GET',
    path: '/settings/checkout-url',
    tags: ['Settings'],
    summary: 'Get checkout URL settings',
    description:
      'Returns the checkout URL settings for your account.\n\nIncludes your default payment link (`default_url`), which is the URL that Paddle opens when a checkout is created without a URL of its own.',
    successDescription: 'The request has succeeded.',
  })
  .output(v.object({ data: CheckoutUrlSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSettingsCheckoutUrl = os
  .route({
    method: 'PATCH',
    path: '/settings/checkout-url',
    tags: ['Settings'],
    summary: 'Update checkout URL settings',
    description:
      "Updates the checkout URL settings for your account.\n\nPass `null` to clear `default_url`.\n\nIn live accounts, the URL's domain must be an approved checkout domain for your account, or the request returns a `checkout_url_domain_not_approved` error. Sandbox accounts accept any `https` URL.\n\nIf successful, your response includes a copy of the updated checkout URL settings entity.",
    successDescription: 'The request has succeeded.',
  })
  .input(CheckoutUrlUpdateSchema)
  .output(v.object({ data: CheckoutUrlSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsCurrencyConversions = os
  .route({
    method: 'GET',
    path: '/settings/currency-conversions',
    tags: ['Settings'],
    summary: 'Get currency conversion settings',
    description:
      "Returns the currency conversion settings for your account.\n\nWhen a currency is enabled, Paddle automatically converts prices into it at checkout for customers whose local currency it is. A price override for the customer's country takes precedence over the converted price. When a currency isn't enabled, those customers see the price in its base currency instead. These settings don't limit which currencies you can use for prices or price overrides.\n\nThe response is keyed by currency code and includes every supported currency, whether or not you've changed it. It isn't paginated.",
    successDescription: 'The request has succeeded.',
  })
  .output(v.object({ data: CurrencyConversionsSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSettingsCurrencyConversions = os
  .route({
    method: 'PATCH',
    path: '/settings/currency-conversions',
    tags: ['Settings'],
    summary: 'Update currency conversion settings',
    description:
      "Updates the currency conversion settings for your account.\n\nSend only the currency codes that you want to change. Currency codes that you omit keep their current value. You can't add or remove a currency code.\n\nIf successful, your response includes a copy of the updated currency conversion settings entity, with every supported currency, not only the ones that you changed.",
    successDescription: 'The request has succeeded.',
  })
  .input(CurrencyConversionsUpdateSchema)
  .output(v.object({ data: CurrencyConversionsSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsStatementDescriptor = os
  .route({
    method: 'GET',
    path: '/settings/statement-descriptor',
    tags: ['Settings'],
    summary: 'Get statement descriptor settings',
    description:
      "Returns the statement descriptor settings for your account.\n\nThe statement descriptor is the name that appears on a customer's bank or card statement.\n\nReturns a `statement_descriptor_not_found` error if no statement descriptor exists for your account yet.",
    successDescription: 'The request has succeeded.',
  })
  .output(v.object({ data: StatementDescriptorSettingsSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSettingsStatementDescriptor = os
  .route({
    method: 'PATCH',
    path: '/settings/statement-descriptor',
    tags: ['Settings'],
    summary: 'Update statement descriptor settings',
    description:
      "Updates the statement descriptor settings for your account.\n\nPaddle sets `preview` based on `name`, so you can't update it directly.\n\nReturns a `statement_descriptor_invalid_name` error if the supplied name doesn't meet the format requirements, a `statement_descriptor_in_use` error if the supplied name is already in use, and a `statement_descriptor_not_found` error if no statement descriptor exists for your account yet.\n\nIf successful, your response includes a copy of the updated statement descriptor settings entity.",
    successDescription: 'The request has succeeded.',
  })
  .input(StatementDescriptorSettingsUpdateSchema)
  .output(v.object({ data: StatementDescriptorSettingsSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsTax = os
  .route({
    method: 'GET',
    path: '/settings/tax',
    tags: ['Settings'],
    summary: 'Get tax settings',
    description:
      'Returns the tax settings for your account.\n\nIncludes the default tax mode (`default_tax_mode`) that Paddle uses for prices with a `tax_mode` of `account_setting`.',
    successDescription: 'The request has succeeded.',
  })
  .output(v.object({ data: TaxSettingsSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSettingsTax = os
  .route({
    method: 'PATCH',
    path: '/settings/tax',
    tags: ['Settings'],
    summary: 'Update tax settings',
    description:
      'Updates the tax settings for your account.\n\nIf successful, your response includes a copy of the updated tax settings entity.',
    successDescription: 'The request has succeeded.',
  })
  .input(TaxSettingsUpdateSchema)
  .output(v.object({ data: TaxSettingsSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
