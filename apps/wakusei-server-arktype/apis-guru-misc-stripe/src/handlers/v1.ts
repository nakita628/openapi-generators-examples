import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountLinkSchema,
  AccountSchema,
  ApplePayDomainSchema,
  ApplicationFeeSchema,
  AppsSecretSchema,
  BalanceSchema,
  BalanceTransactionSchema,
  BankAccountSchema,
  BillingPortalConfigurationSchema,
  BillingPortalSessionSchema,
  CapabilitySchema,
  CardSchema,
  CashBalanceSchema,
  ChargeSchema,
  CheckoutSessionSchema,
  CountrySpecSchema,
  CouponSchema,
  CreditNoteLineItemSchema,
  CreditNoteSchema,
  CustomerBalanceTransactionSchema,
  CustomerCashBalanceTransactionSchema,
  CustomerSchema,
  DeletedAccountSchema,
  DeletedApplePayDomainSchema,
  DeletedCouponSchema,
  DeletedCustomerSchema,
  DeletedDiscountSchema,
  DeletedExternalAccountSchema,
  DeletedInvoiceSchema,
  DeletedInvoiceitemSchema,
  DeletedPaymentSourceSchema,
  DeletedPersonSchema,
  DeletedPlanSchema,
  DeletedProductSchema,
  DeletedRadarValueListItemSchema,
  DeletedRadarValueListSchema,
  DeletedSubscriptionItemSchema,
  DeletedTaxIdSchema,
  DeletedTerminalConfigurationSchema,
  DeletedTerminalLocationSchema,
  DeletedTerminalReaderSchema,
  DeletedTestHelpersTestClockSchema,
  DeletedWebhookEndpointSchema,
  DiscountSchema,
  DisputeSchema,
  EphemeralKeySchema,
  EventSchema,
  ExchangeRateSchema,
  ExternalAccountSchema,
  FeeRefundSchema,
  FileLinkSchema,
  FileSchema,
  FinancialConnectionsAccountOwnerSchema,
  FinancialConnectionsAccountSchema,
  FinancialConnectionsSessionSchema,
  FundingInstructionsSchema,
  IdentityVerificationReportSchema,
  IdentityVerificationSessionSchema,
  InvoiceSchema,
  InvoiceitemSchema,
  IssuingAuthorizationSchema,
  IssuingCardSchema,
  IssuingCardholderSchema,
  IssuingDisputeSchema,
  IssuingSettlementSchema,
  IssuingTransactionSchema,
  ItemSchema,
  LineItemSchema,
  LoginLinkSchema,
  MandateSchema,
  PaymentIntentSchema,
  PaymentLinkSchema,
  PaymentMethodSchema,
  PaymentSourceSchema,
  PayoutSchema,
  PersonSchema,
  PlanSchema,
  PriceSchema,
  ProductSchema,
  PromotionCodeSchema,
  QuoteSchema,
  RadarEarlyFraudWarningSchema,
  RadarValueListItemSchema,
  RadarValueListSchema,
  RefundSchema,
  ReportingReportRunSchema,
  ReportingReportTypeSchema,
  ReviewSchema,
  ScheduledQueryRunSchema,
  SetupAttemptSchema,
  SetupIntentSchema,
  ShippingRateSchema,
  SourceMandateNotificationSchema,
  SourceSchema,
  SourceTransactionSchema,
  SubscriptionItemSchema,
  SubscriptionScheduleSchema,
  SubscriptionSchema,
  TaxCodeSchema,
  TaxIdSchema,
  TaxRateSchema,
  TerminalConfigurationSchema,
  TerminalConnectionTokenSchema,
  TerminalLocationSchema,
  TerminalReaderSchema,
  TestHelpersTestClockSchema,
  TokenSchema,
  TopupSchema,
  TransferReversalSchema,
  TransferSchema,
  TreasuryCreditReversalSchema,
  TreasuryDebitReversalSchema,
  TreasuryFinancialAccountFeaturesSchema,
  TreasuryFinancialAccountSchema,
  TreasuryInboundTransferSchema,
  TreasuryOutboundPaymentSchema,
  TreasuryOutboundTransferSchema,
  TreasuryReceivedCreditSchema,
  TreasuryReceivedDebitSchema,
  TreasuryTransactionEntrySchema,
  TreasuryTransactionSchema,
  UsageRecordSchema,
  UsageRecordSummarySchema,
  WebhookEndpointSchema,
} from '../components'

export const getV1Account = os
  .route({
    method: 'GET',
    path: '/v1/account',
    description: '<p>Retrieves the details of an account.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountLinks = os
  .route({
    method: 'POST',
    path: '/v1/account_links',
    description:
      '<p>Creates an AccountLink object that includes a single-use Stripe URL that the platform can redirect their user to in order to take them through the Connect Onboarding flow.</p>',
    successDescription: 'Successful response.',
  })
  .output(AccountLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Accounts = os
  .route({
    method: 'GET',
    path: '/v1/accounts',
    description:
      '<p>Returns a list of accounts connected to your platform via <a href="/docs/connect">Connect</a>. If you’re not a platform, the list is empty.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string'),
    }),
  )
  .output(
    type({
      data: type(AccountSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/accounts/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Accounts = os
  .route({
    method: 'POST',
    path: '/v1/accounts',
    description:
      '<p>With <a href="/docs/connect">Connect</a>, you can create Stripe accounts for your users.\nTo do this, you’ll first need to <a href="https://dashboard.stripe.com/account/applications/settings">register your platform</a>.</p>\n\n<p>If you’ve already collected information for your connected accounts, you <a href="/docs/connect/best-practices#onboarding">can pre-fill that information</a> when\ncreating the account. Connect Onboarding won’t ask for the pre-filled information during account onboarding.\nYou can pre-fill any information on the account.</p>',
    successDescription: 'Successful response.',
  })
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccount = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{account}',
    description: '<p>Retrieves the details of an account.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountsAccount = os
  .route({
    method: 'POST',
    path: '/v1/accounts/{account}',
    description:
      '<p>Updates a <a href="/docs/connect/accounts">connected account</a> by setting the values of the parameters passed. Any parameters not provided are\nleft unchanged.</p>\n\n<p>For Custom accounts, you can update any information on the account. For other accounts, you can update all information until that\naccount has started to go through Connect Onboarding. Once you create an <a href="/docs/api/account_links">Account Link</a>\nfor a Standard or Express account, some parameters can no longer be changed. These are marked as <strong>Custom Only</strong> or <strong>Custom and Express</strong>\nbelow.</p>\n\n<p>To update your own account, use the <a href="https://dashboard.stripe.com/account">Dashboard</a>. Refer to our\n<a href="/docs/connect/updating-accounts">Connect</a> documentation to learn more about updating accounts.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AccountsAccount = os
  .route({
    method: 'DELETE',
    path: '/v1/accounts/{account}',
    description:
      '<p>With <a href="/docs/connect">Connect</a>, you can delete accounts you manage.</p>\n\n<p>Accounts created using test-mode keys can be deleted at any time. Standard accounts created using live-mode keys cannot be deleted. Custom or Express accounts created using live-mode keys can only be deleted once all balances are zero.</p>\n\n<p>If you want to delete your own account, use the <a href="https://dashboard.stripe.com/account">account information tab in your account settings</a> instead.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountsAccountBankAccounts = os
  .route({
    method: 'POST',
    path: '/v1/accounts/{account}/bank_accounts',
    description: '<p>Create an external account for a given account.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(ExternalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountBankAccountsId = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{account}/bank_accounts/{id}',
    description: '<p>Retrieve a specified external account for a given account.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(ExternalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountsAccountBankAccountsId = os
  .route({
    method: 'POST',
    path: '/v1/accounts/{account}/bank_accounts/{id}',
    description:
      '<p>Updates the metadata, account holder name, account holder type of a bank account belonging to a <a href="/docs/connect/custom-accounts">Custom account</a>, and optionally sets it as the default for its currency. Other bank account details are not editable by design.</p>\n\n<p>You can re-enable a disabled bank account by performing an update call without providing any arguments or changes.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string'),
    }),
  )
  .output(ExternalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AccountsAccountBankAccountsId = os
  .route({
    method: 'DELETE',
    path: '/v1/accounts/{account}/bank_accounts/{id}',
    description: '<p>Delete a specified external account for a given account.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string'),
    }),
  )
  .output(DeletedExternalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountCapabilities = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{account}/capabilities',
    description:
      '<p>Returns a list of capabilities associated with the account. The capabilities are returned sorted by creation date, with the most recent capability appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(
    type({
      data: type(CapabilitySchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountCapabilitiesCapability = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{account}/capabilities/{capability}',
    description: '<p>Retrieves information about the specified Account Capability.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      capability: type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(CapabilitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountsAccountCapabilitiesCapability = os
  .route({
    method: 'POST',
    path: '/v1/accounts/{account}/capabilities/{capability}',
    description: '<p>Updates an existing Account Capability.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      capability: type('string'),
    }),
  )
  .output(CapabilitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountExternalAccounts = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{account}/external_accounts',
    description: '<p>List external accounts for an account.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string'),
    }),
  )
  .output(
    type({
      data: type(type(BankAccountSchema).or(CardSchema))
        .array()
        .describe(
          'The list contains all external accounts that have been attached to the Stripe account. These may be bank accounts or cards.',
        ),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountsAccountExternalAccounts = os
  .route({
    method: 'POST',
    path: '/v1/accounts/{account}/external_accounts',
    description: '<p>Create an external account for a given account.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(ExternalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountExternalAccountsId = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{account}/external_accounts/{id}',
    description: '<p>Retrieve a specified external account for a given account.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(ExternalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountsAccountExternalAccountsId = os
  .route({
    method: 'POST',
    path: '/v1/accounts/{account}/external_accounts/{id}',
    description:
      '<p>Updates the metadata, account holder name, account holder type of a bank account belonging to a <a href="/docs/connect/custom-accounts">Custom account</a>, and optionally sets it as the default for its currency. Other bank account details are not editable by design.</p>\n\n<p>You can re-enable a disabled bank account by performing an update call without providing any arguments or changes.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string'),
    }),
  )
  .output(ExternalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AccountsAccountExternalAccountsId = os
  .route({
    method: 'DELETE',
    path: '/v1/accounts/{account}/external_accounts/{id}',
    description: '<p>Delete a specified external account for a given account.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string'),
    }),
  )
  .output(DeletedExternalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountsAccountLoginLinks = os
  .route({
    method: 'POST',
    path: '/v1/accounts/{account}/login_links',
    description:
      '<p>Creates a single-use login link for an Express account to access their Stripe dashboard.</p>\n\n<p><strong>You may only create login links for <a href="/docs/connect/express-accounts">Express accounts</a> connected to your platform</strong>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(LoginLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountPeople = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{account}/people',
    description:
      '<p>Returns a list of people associated with the account’s legal entity. The people are returned sorted by creation date, with the most recent people appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'relationship?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'director?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'executive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'owner?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'representative?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        }),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(PersonSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountsAccountPeople = os
  .route({
    method: 'POST',
    path: '/v1/accounts/{account}/people',
    description: '<p>Creates a new person.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PersonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountPeoplePerson = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{account}/people/{person}',
    description: '<p>Retrieves an existing person.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      person: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(PersonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountsAccountPeoplePerson = os
  .route({
    method: 'POST',
    path: '/v1/accounts/{account}/people/{person}',
    description: '<p>Updates an existing person.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      person: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PersonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AccountsAccountPeoplePerson = os
  .route({
    method: 'DELETE',
    path: '/v1/accounts/{account}/people/{person}',
    description:
      '<p>Deletes an existing person’s relationship to the account’s legal entity. Any person with a relationship for an account can be deleted through the API, except if the person is the <code>account_opener</code>. If your integration is using the <code>executive</code> parameter, you cannot delete the only verified <code>executive</code> on file.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      person: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedPersonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountPersons = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{account}/persons',
    description:
      '<p>Returns a list of people associated with the account’s legal entity. The people are returned sorted by creation date, with the most recent people appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'relationship?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'director?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'executive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'owner?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'representative?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        }),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(PersonSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountsAccountPersons = os
  .route({
    method: 'POST',
    path: '/v1/accounts/{account}/persons',
    description: '<p>Creates a new person.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PersonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountPersonsPerson = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{account}/persons/{person}',
    description: '<p>Retrieves an existing person.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      person: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(PersonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountsAccountPersonsPerson = os
  .route({
    method: 'POST',
    path: '/v1/accounts/{account}/persons/{person}',
    description: '<p>Updates an existing person.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      person: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PersonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AccountsAccountPersonsPerson = os
  .route({
    method: 'DELETE',
    path: '/v1/accounts/{account}/persons/{person}',
    description:
      '<p>Deletes an existing person’s relationship to the account’s legal entity. Any person with a relationship for an account can be deleted through the API, except if the person is the <code>account_opener</code>. If your integration is using the <code>executive</code> parameter, you cannot delete the only verified <code>executive</code> on file.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      person: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedPersonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountsAccountReject = os
  .route({
    method: 'POST',
    path: '/v1/accounts/{account}/reject',
    description:
      '<p>With <a href="/docs/connect">Connect</a>, you may flag accounts as suspicious.</p>\n\n<p>Test-mode Custom and Express accounts can be rejected at any time. Accounts created using live-mode keys may only be rejected once all balances are zero.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApplePayDomains = os
  .route({
    method: 'GET',
    path: '/v1/apple_pay/domains',
    description: '<p>List apple pay domains.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'domain_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(ApplePayDomainSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/apple_pay\/domains/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApplePayDomains = os
  .route({
    method: 'POST',
    path: '/v1/apple_pay/domains',
    description: '<p>Create an apple pay domain.</p>',
    successDescription: 'Successful response.',
  })
  .output(ApplePayDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApplePayDomainsDomain = os
  .route({
    method: 'GET',
    path: '/v1/apple_pay/domains/{domain}',
    description: '<p>Retrieve an apple pay domain.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      domain: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(ApplePayDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ApplePayDomainsDomain = os
  .route({
    method: 'DELETE',
    path: '/v1/apple_pay/domains/{domain}',
    description: '<p>Delete an apple pay domain.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      domain: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedApplePayDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApplicationFees = os
  .route({
    method: 'GET',
    path: '/v1/application_fees',
    description:
      '<p>Returns a list of application fees you’ve previously collected. The application fees are returned in sorted order, with the most recent fees appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'charge?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(ApplicationFeeSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/application_fees/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApplicationFeesFeeRefundsId = os
  .route({
    method: 'GET',
    path: '/v1/application_fees/{fee}/refunds/{id}',
    description:
      '<p>By default, you can see the 10 most recent refunds stored directly on the application fee object, but you can also retrieve details about a specific refund stored on the application fee.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      fee: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(FeeRefundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApplicationFeesFeeRefundsId = os
  .route({
    method: 'POST',
    path: '/v1/application_fees/{fee}/refunds/{id}',
    description:
      '<p>Updates the specified application fee refund by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>\n\n<p>This request only accepts metadata as an argument.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      fee: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(FeeRefundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApplicationFeesId = os
  .route({
    method: 'GET',
    path: '/v1/application_fees/{id}',
    description:
      '<p>Retrieves the details of an application fee that your account has collected. The same information is returned when refunding the application fee.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(ApplicationFeeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApplicationFeesIdRefund = os
  .route({
    method: 'POST',
    path: '/v1/application_fees/{id}/refund',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(ApplicationFeeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ApplicationFeesIdRefunds = os
  .route({
    method: 'GET',
    path: '/v1/application_fees/{id}/refunds',
    description:
      '<p>You can see a list of the refunds belonging to a specific application fee. Note that the 10 most recent refunds are always available by default on the application fee object. If you need more than those 10, you can use this API method and the <code>limit</code> and <code>starting_after</code> parameters to page through additional refunds.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(FeeRefundSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ApplicationFeesIdRefunds = os
  .route({
    method: 'POST',
    path: '/v1/application_fees/{id}/refunds',
    description:
      '<p>Refunds an application fee that has previously been collected but not yet refunded.\nFunds will be refunded to the Stripe account from which the fee was originally collected.</p>\n\n<p>You can optionally refund only part of an application fee.\nYou can do so multiple times, until the entire fee has been refunded.</p>\n\n<p>Once entirely refunded, an application fee can’t be refunded again.\nThis method will raise an error when called on an already-refunded application fee,\nor when trying to refund more money than is left on an application fee.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(FeeRefundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsSecrets = os
  .route({
    method: 'GET',
    path: '/v1/apps/secrets',
    description: '<p>List all secrets stored on the given scope.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      scope: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          type: "'account' | 'user'",
          'user?': type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        }),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(AppsSecretSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/apps\/secrets/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppsSecrets = os
  .route({
    method: 'POST',
    path: '/v1/apps/secrets',
    description: '<p>Create or replace a secret in the secret store.</p>',
    successDescription: 'Successful response.',
  })
  .output(AppsSecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppsSecretsDelete = os
  .route({
    method: 'POST',
    path: '/v1/apps/secrets/delete',
    description: '<p>Deletes a secret from the secret store by name and scope.</p>',
    successDescription: 'Successful response.',
  })
  .output(AppsSecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsSecretsFind = os
  .route({
    method: 'GET',
    path: '/v1/apps/secrets/find',
    description: '<p>Finds a secret in the secret store by name and scope.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      scope: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          type: "'account' | 'user'",
          'user?': type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        }),
      ),
    }),
  )
  .output(AppsSecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Balance = os
  .route({
    method: 'GET',
    path: '/v1/balance',
    description:
      '<p>Retrieves the current account balance, based on the authentication that was used to make the request.\n For a sample request, see <a href="/docs/connect/account-balances#accounting-for-negative-balances">Accounting for negative balances</a>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(BalanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BalanceHistory = os
  .route({
    method: 'GET',
    path: '/v1/balance/history',
    description:
      '<p>Returns a list of transactions that have contributed to the Stripe account balance (e.g., charges, transfers, and so forth). The transactions are returned in sorted order, with the most recent transactions appearing first.</p>\n\n<p>Note that this endpoint was previously called “Balance history” and used the path <code>/v1/balance/history</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'currency?': type('string'),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'payout?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'source?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'type?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(BalanceTransactionSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/balance_transactions/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BalanceHistoryId = os
  .route({
    method: 'GET',
    path: '/v1/balance/history/{id}',
    description:
      '<p>Retrieves the balance transaction with the given ID.</p>\n\n<p>Note that this endpoint previously used the path <code>/v1/balance/history/:id</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(BalanceTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BalanceTransactions = os
  .route({
    method: 'GET',
    path: '/v1/balance_transactions',
    description:
      '<p>Returns a list of transactions that have contributed to the Stripe account balance (e.g., charges, transfers, and so forth). The transactions are returned in sorted order, with the most recent transactions appearing first.</p>\n\n<p>Note that this endpoint was previously called “Balance history” and used the path <code>/v1/balance/history</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'currency?': type('string'),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'payout?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'source?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'type?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(BalanceTransactionSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/balance_transactions/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BalanceTransactionsId = os
  .route({
    method: 'GET',
    path: '/v1/balance_transactions/{id}',
    description:
      '<p>Retrieves the balance transaction with the given ID.</p>\n\n<p>Note that this endpoint previously used the path <code>/v1/balance/history/:id</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(BalanceTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BillingPortalConfigurations = os
  .route({
    method: 'GET',
    path: '/v1/billing_portal/configurations',
    description:
      '<p>Returns a list of configurations that describe the functionality of the customer portal.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'is_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(BillingPortalConfigurationSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/billing_portal\/configurations/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingPortalConfigurations = os
  .route({
    method: 'POST',
    path: '/v1/billing_portal/configurations',
    description:
      '<p>Creates a configuration that describes the functionality and behavior of a PortalSession</p>',
    successDescription: 'Successful response.',
  })
  .output(BillingPortalConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BillingPortalConfigurationsConfiguration = os
  .route({
    method: 'GET',
    path: '/v1/billing_portal/configurations/{configuration}',
    description:
      '<p>Retrieves a configuration that describes the functionality of the customer portal.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      configuration: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(BillingPortalConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingPortalConfigurationsConfiguration = os
  .route({
    method: 'POST',
    path: '/v1/billing_portal/configurations/{configuration}',
    description:
      '<p>Updates a configuration that describes the functionality of the customer portal.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      configuration: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(BillingPortalConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BillingPortalSessions = os
  .route({
    method: 'POST',
    path: '/v1/billing_portal/sessions',
    description: '<p>Creates a session of the customer portal.</p>',
    successDescription: 'Successful response.',
  })
  .output(BillingPortalSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Charges = os
  .route({
    method: 'GET',
    path: '/v1/charges',
    description:
      '<p>Returns a list of charges you’ve previously created. The charges are returned in sorted order, with the most recent charges appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'customer?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'payment_intent?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string'),
      'transfer_group?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(ChargeSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/charges/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Charges = os
  .route({
    method: 'POST',
    path: '/v1/charges',
    description:
      '<p>To charge a credit card or other payment source, you create a <code>Charge</code> object. If your API key is in test mode, the supplied payment source (e.g., card) won’t actually be charged, although everything else will occur as if in live mode. (Stripe assumes that the charge would have completed successfully).</p>',
    successDescription: 'Successful response.',
  })
  .output(ChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ChargesSearch = os
  .route({
    method: 'GET',
    path: '/v1/charges/search',
    description:
      '<p>Search for charges you’ve previously created using Stripe’s <a href="/docs/search#search-query-language">Search Query Language</a>.\nDon’t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      query: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(ChargeSchema).array(),
      has_more: 'boolean',
      'next_page?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      ).or('null'),
      object: type("'search_result'").describe(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
      'total_count?': type('number.integer').describe(
        'The total number of objects that match the query, only accurate up to 10,000.',
      ),
      url: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ChargesCharge = os
  .route({
    method: 'GET',
    path: '/v1/charges/{charge}',
    description:
      '<p>Retrieves the details of a charge that has previously been created. Supply the unique charge ID that was returned from your previous request, and Stripe will return the corresponding charge information. The same information is returned when creating or refunding the charge.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      charge: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(ChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ChargesCharge = os
  .route({
    method: 'POST',
    path: '/v1/charges/{charge}',
    description:
      '<p>Updates the specified charge by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      charge: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(ChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ChargesChargeCapture = os
  .route({
    method: 'POST',
    path: '/v1/charges/{charge}/capture',
    description:
      '<p>Capture the payment of an existing, uncaptured, charge. This is the second half of the two-step payment flow, where first you <a href="#create_charge">created a charge</a> with the capture option set to false.</p>\n\n<p>Uncaptured payments expire a set number of days after they are created (<a href="/docs/charges/placing-a-hold">7 by default</a>). If they are not captured by that point in time, they will be marked as refunded and will no longer be capturable.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      charge: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(ChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ChargesChargeDispute = os
  .route({
    method: 'GET',
    path: '/v1/charges/{charge}/dispute',
    description: '<p>Retrieve a dispute for a specified charge.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      charge: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(DisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ChargesChargeDispute = os
  .route({
    method: 'POST',
    path: '/v1/charges/{charge}/dispute',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      charge: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ChargesChargeDisputeClose = os
  .route({
    method: 'POST',
    path: '/v1/charges/{charge}/dispute/close',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      charge: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ChargesChargeRefund = os
  .route({
    method: 'POST',
    path: '/v1/charges/{charge}/refund',
    description:
      '<p>When you create a new refund, you must specify a Charge or a PaymentIntent object on which to create it.</p>\n\n<p>Creating a new refund will refund a charge that has previously been created but not yet refunded.\nFunds will be refunded to the credit or debit card that was originally charged.</p>\n\n<p>You can optionally refund only part of a charge.\nYou can do so multiple times, until the entire charge has been refunded.</p>\n\n<p>Once entirely refunded, a charge can’t be refunded again.\nThis method will raise an error when called on an already-refunded charge,\nor when trying to refund more money than is left on a charge.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      charge: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(ChargeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ChargesChargeRefunds = os
  .route({
    method: 'GET',
    path: '/v1/charges/{charge}/refunds',
    description:
      '<p>You can see a list of the refunds belonging to a specific charge. Note that the 10 most recent refunds are always available by default on the charge object. If you need more than those 10, you can use this API method and the <code>limit</code> and <code>starting_after</code> parameters to page through additional refunds.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      charge: type('string'),
      'ending_before?': type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string'),
    }),
  )
  .output(
    type({
      data: type(RefundSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ChargesChargeRefunds = os
  .route({
    method: 'POST',
    path: '/v1/charges/{charge}/refunds',
    description: '<p>Create a refund.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      charge: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(RefundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ChargesChargeRefundsRefund = os
  .route({
    method: 'GET',
    path: '/v1/charges/{charge}/refunds/{refund}',
    description: '<p>Retrieves the details of an existing refund.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      charge: type('string'),
      refund: type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(RefundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ChargesChargeRefundsRefund = os
  .route({
    method: 'POST',
    path: '/v1/charges/{charge}/refunds/{refund}',
    description: '<p>Update a specified refund.</p>',
    successDescription: 'Successful response.',
  })
  .input(type({ charge: type('string'), refund: type('string') }))
  .output(RefundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CheckoutSessions = os
  .route({
    method: 'GET',
    path: '/v1/checkout/sessions',
    description: '<p>Returns a list of Checkout Sessions.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'customer?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'customer_details?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({ email: 'string' }),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'payment_intent?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'payment_link?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'subscription?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(CheckoutSessionSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CheckoutSessions = os
  .route({
    method: 'POST',
    path: '/v1/checkout/sessions',
    description: '<p>Creates a Session object.</p>',
    successDescription: 'Successful response.',
  })
  .output(CheckoutSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CheckoutSessionsSession = os
  .route({
    method: 'GET',
    path: '/v1/checkout/sessions/{session}',
    description: '<p>Retrieves a Session object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      session: type('string').narrow(
        (data, ctx) => [...data].length <= 66 || ctx.mustBe('at most 66 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(CheckoutSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CheckoutSessionsSessionExpire = os
  .route({
    method: 'POST',
    path: '/v1/checkout/sessions/{session}/expire',
    description:
      '<p>A Session can be expired when it is in one of these statuses: <code>open</code> </p>\n\n<p>After it expires, a customer can’t complete a Session and customers loading the Session see a message saying the Session is expired.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      session: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(CheckoutSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CheckoutSessionsSessionLineItems = os
  .route({
    method: 'GET',
    path: '/v1/checkout/sessions/{session}/line_items',
    description:
      '<p>When retrieving a Checkout Session, there is an includable <strong>line_items</strong> property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      session: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(ItemSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CountrySpecs = os
  .route({
    method: 'GET',
    path: '/v1/country_specs',
    description: '<p>Lists all Country Spec objects available in the API.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(CountrySpecSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/country_specs/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CountrySpecsCountry = os
  .route({
    method: 'GET',
    path: '/v1/country_specs/{country}',
    description: '<p>Returns a Country Spec for a given Country code.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      country: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(CountrySpecSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Coupons = os
  .route({
    method: 'GET',
    path: '/v1/coupons',
    description: '<p>Returns a list of your coupons.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(CouponSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/coupons/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Coupons = os
  .route({
    method: 'POST',
    path: '/v1/coupons',
    description:
      '<p>You can create coupons easily via the <a href="https://dashboard.stripe.com/coupons">coupon management</a> page of the Stripe dashboard. Coupon creation is also accessible via the API if you need to create coupons on the fly.</p>\n\n<p>A coupon has either a <code>percent_off</code> or an <code>amount_off</code> and <code>currency</code>. If you set an <code>amount_off</code>, that amount will be subtracted from any invoice’s subtotal. For example, an invoice with a subtotal of <currency>100</currency> will have a final total of <currency>0</currency> if a coupon with an <code>amount_off</code> of <amount>200</amount> is applied to it and an invoice with a subtotal of <currency>300</currency> will have a final total of <currency>100</currency> if a coupon with an <code>amount_off</code> of <amount>200</amount> is applied to it.</p>',
    successDescription: 'Successful response.',
  })
  .output(CouponSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CouponsCoupon = os
  .route({
    method: 'GET',
    path: '/v1/coupons/{coupon}',
    description: '<p>Retrieves the coupon with the given ID.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      coupon: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(CouponSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CouponsCoupon = os
  .route({
    method: 'POST',
    path: '/v1/coupons/{coupon}',
    description:
      '<p>Updates the metadata of a coupon. Other coupon details (currency, duration, amount_off) are, by design, not editable.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      coupon: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(CouponSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CouponsCoupon = os
  .route({
    method: 'DELETE',
    path: '/v1/coupons/{coupon}',
    description:
      '<p>You can delete coupons via the <a href="https://dashboard.stripe.com/coupons">coupon management</a> page of the Stripe dashboard. However, deleting a coupon does not affect any customers who have already applied the coupon; it means that new customers can’t redeem the coupon. You can also delete coupons via the API.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      coupon: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedCouponSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CreditNotes = os
  .route({
    method: 'GET',
    path: '/v1/credit_notes',
    description: '<p>Returns a list of credit notes.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'customer?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'invoice?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(CreditNoteSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CreditNotes = os
  .route({
    method: 'POST',
    path: '/v1/credit_notes',
    description:
      '<p>Issue a credit note to adjust the amount of a finalized invoice. For a <code>status=open</code> invoice, a credit note reduces\nits <code>amount_due</code>. For a <code>status=paid</code> invoice, a credit note does not affect its <code>amount_due</code>. Instead, it can result\nin any combination of the following:</p>\n\n<ul>\n<li>Refund: create a new refund (using <code>refund_amount</code>) or link an existing refund (using <code>refund</code>).</li>\n<li>Customer balance credit: credit the customer’s balance (using <code>credit_amount</code>) which will be automatically applied to their next invoice when it’s finalized.</li>\n<li>Outside of Stripe credit: record the amount that is or will be credited outside of Stripe (using <code>out_of_band_amount</code>).</li>\n</ul>\n\n<p>For post-payment credit notes the sum of the refund, credit and outside of Stripe amounts must equal the credit note total.</p>\n\n<p>You may issue multiple credit notes for an invoice. Each credit note will increment the invoice’s <code>pre_payment_credit_notes_amount</code>\nor <code>post_payment_credit_notes_amount</code> depending on its <code>status</code> at the time of credit note creation.</p>',
    successDescription: 'Successful response.',
  })
  .output(CreditNoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CreditNotesPreview = os
  .route({
    method: 'GET',
    path: '/v1/credit_notes/preview',
    description: '<p>Get a preview of a credit note without creating it.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'amount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'credit_amount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      invoice: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'lines?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'amount?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'description?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'invoice_line_item?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'quantity?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'tax_rates?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                    ),
                  ).array(),
                ),
                type("''"),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            type: "'custom_line_item' | 'invoice_line_item'",
            'unit_amount?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'unit_amount_decimal?': 'string',
          }),
        ).array(),
      ),
      'memo?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'metadata?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({ '[string]': 'string' }),
      ),
      'out_of_band_amount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'reason?': type("'duplicate' | 'fraudulent' | 'order_change' | 'product_unsatisfactory'"),
      'refund?': type('string'),
      'refund_amount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'shipping_cost?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'shipping_rate?': type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        }),
      ),
    }),
  )
  .output(CreditNoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CreditNotesPreviewLines = os
  .route({
    method: 'GET',
    path: '/v1/credit_notes/preview/lines',
    description:
      '<p>When retrieving a credit note preview, you’ll get a <strong>lines</strong> property containing the first handful of those items. This URL you can retrieve the full (paginated) list of line items.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'amount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'credit_amount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      invoice: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lines?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'amount?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'description?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'invoice_line_item?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'quantity?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'tax_rates?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                    ),
                  ).array(),
                ),
                type("''"),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            type: "'custom_line_item' | 'invoice_line_item'",
            'unit_amount?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'unit_amount_decimal?': 'string',
          }),
        ).array(),
      ),
      'memo?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'metadata?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({ '[string]': 'string' }),
      ),
      'out_of_band_amount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'reason?': type("'duplicate' | 'fraudulent' | 'order_change' | 'product_unsatisfactory'"),
      'refund?': type('string'),
      'refund_amount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'shipping_cost?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'shipping_rate?': type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        }),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(CreditNoteLineItemSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CreditNotesCreditNoteLines = os
  .route({
    method: 'GET',
    path: '/v1/credit_notes/{credit_note}/lines',
    description:
      '<p>When retrieving a credit note, you’ll get a <strong>lines</strong> property containing the the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      credit_note: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(CreditNoteLineItemSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CreditNotesId = os
  .route({
    method: 'GET',
    path: '/v1/credit_notes/{id}',
    description: '<p>Retrieves the credit note object with the given identifier.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(CreditNoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CreditNotesId = os
  .route({
    method: 'POST',
    path: '/v1/credit_notes/{id}',
    description: '<p>Updates an existing credit note.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(CreditNoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CreditNotesIdVoid = os
  .route({
    method: 'POST',
    path: '/v1/credit_notes/{id}/void',
    description:
      '<p>Marks a credit note as void. Learn more about <a href="/docs/billing/invoices/credit-notes#voiding">voiding credit notes</a>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(CreditNoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Customers = os
  .route({
    method: 'GET',
    path: '/v1/customers',
    description:
      '<p>Returns a list of your customers. The customers are returned sorted by creation date, with the most recent customers appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'email?': type('string').narrow(
        (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'test_clock?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(CustomerSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/customers/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Customers = os
  .route({
    method: 'POST',
    path: '/v1/customers',
    description: '<p>Creates a new customer object.</p>',
    successDescription: 'Successful response.',
  })
  .output(CustomerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersSearch = os
  .route({
    method: 'GET',
    path: '/v1/customers/search',
    description:
      '<p>Search for customers you’ve previously created using Stripe’s <a href="/docs/search#search-query-language">Search Query Language</a>.\nDon’t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      query: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(CustomerSchema).array(),
      has_more: 'boolean',
      'next_page?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      ).or('null'),
      object: type("'search_result'").describe(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
      'total_count?': type('number.integer').describe(
        'The total number of objects that match the query, only accurate up to 10,000.',
      ),
      url: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomer = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}',
    description: '<p>Retrieves a Customer object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(type(CustomerSchema).or(DeletedCustomerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersCustomer = os
  .route({
    method: 'POST',
    path: '/v1/customers/{customer}',
    description:
      '<p>Updates the specified customer by setting the values of the parameters passed. Any parameters not provided will be left unchanged. For example, if you pass the <strong>source</strong> parameter, that becomes the customer’s active source (e.g., a card) to be used for all charges in the future. When you update a customer to a new valid card source by passing the <strong>source</strong> parameter: for each of the customer’s current subscriptions, if the subscription bills automatically and is in the <code>past_due</code> state, then the latest open invoice for the subscription with automatic collection enabled will be retried. This retry will not count as an automatic retry, and will not affect the next regularly scheduled payment for the invoice. Changing the <strong>default_source</strong> for a customer will not trigger this behavior.</p>\n\n<p>This request accepts mostly the same arguments as the customer creation call.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(CustomerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CustomersCustomer = os
  .route({
    method: 'DELETE',
    path: '/v1/customers/{customer}',
    description:
      '<p>Permanently deletes a customer. It cannot be undone. Also immediately cancels any active subscriptions on the customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedCustomerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerBalanceTransactions = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/balance_transactions',
    description:
      '<p>Returns a list of transactions that updated the customer’s <a href="/docs/billing/customer/balance">balances</a>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(CustomerBalanceTransactionSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersCustomerBalanceTransactions = os
  .route({
    method: 'POST',
    path: '/v1/customers/{customer}/balance_transactions',
    description:
      '<p>Creates an immutable transaction that updates the customer’s credit <a href="/docs/billing/customer/balance">balance</a>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(CustomerBalanceTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerBalanceTransactionsTransaction = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/balance_transactions/{transaction}',
    description:
      '<p>Retrieves a specific customer balance transaction that updated the customer’s <a href="/docs/billing/customer/balance">balances</a>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      transaction: type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(CustomerBalanceTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersCustomerBalanceTransactionsTransaction = os
  .route({
    method: 'POST',
    path: '/v1/customers/{customer}/balance_transactions/{transaction}',
    description:
      '<p>Most credit balance transaction fields are immutable, but you may update its <code>description</code> and <code>metadata</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      transaction: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(CustomerBalanceTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerBankAccounts = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/bank_accounts',
    description:
      '<p>You can see a list of the bank accounts belonging to a Customer. Note that the 10 most recent sources are always available by default on the Customer. If you need more than those 10, you can use this API method and the <code>limit</code> and <code>starting_after</code> parameters to page through additional bank accounts.</p>',
    deprecated: true,
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string'),
    }),
  )
  .output(
    type({
      data: type(BankAccountSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersCustomerBankAccounts = os
  .route({
    method: 'POST',
    path: '/v1/customers/{customer}/bank_accounts',
    description:
      '<p>When you create a new credit card, you must specify a customer or recipient on which to create it.</p>\n\n<p>If the card’s owner has no default card, then the new card will become the default.\nHowever, if the owner already has a default, then it will not change.\nTo change the default, you should <a href="/docs/api#update_customer">update the customer</a> to have a new <code>default_source</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PaymentSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerBankAccountsId = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/bank_accounts/{id}',
    description:
      '<p>By default, you can see the 10 most recent sources stored on a Customer directly on the object, but you can also retrieve details about a specific bank account stored on the Stripe account.</p>',
    deprecated: true,
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(BankAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersCustomerBankAccountsId = os
  .route({
    method: 'POST',
    path: '/v1/customers/{customer}/bank_accounts/{id}',
    description: '<p>Update a specified source for a given customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(type(type(CardSchema).or(BankAccountSchema)).or(SourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CustomersCustomerBankAccountsId = os
  .route({
    method: 'DELETE',
    path: '/v1/customers/{customer}/bank_accounts/{id}',
    description: '<p>Delete a specified source for a given customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string'),
    }),
  )
  .output(type(PaymentSourceSchema).or(DeletedPaymentSourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersCustomerBankAccountsIdVerify = os
  .route({
    method: 'POST',
    path: '/v1/customers/{customer}/bank_accounts/{id}/verify',
    description: '<p>Verify a specified bank account for a given customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(BankAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerCards = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/cards',
    description:
      '<p>You can see a list of the cards belonging to a customer.\nNote that the 10 most recent sources are always available on the <code>Customer</code> object.\nIf you need more than those 10, you can use this API method and the <code>limit</code> and <code>starting_after</code> parameters to page through additional cards.</p>',
    deprecated: true,
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string'),
    }),
  )
  .output(
    type({
      data: type(CardSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersCustomerCards = os
  .route({
    method: 'POST',
    path: '/v1/customers/{customer}/cards',
    description:
      '<p>When you create a new credit card, you must specify a customer or recipient on which to create it.</p>\n\n<p>If the card’s owner has no default card, then the new card will become the default.\nHowever, if the owner already has a default, then it will not change.\nTo change the default, you should <a href="/docs/api#update_customer">update the customer</a> to have a new <code>default_source</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PaymentSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerCardsId = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/cards/{id}',
    description:
      '<p>You can always see the 10 most recent cards directly on a customer; this method lets you retrieve details about a specific card stored on the customer.</p>',
    deprecated: true,
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(CardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersCustomerCardsId = os
  .route({
    method: 'POST',
    path: '/v1/customers/{customer}/cards/{id}',
    description: '<p>Update a specified source for a given customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(type(type(CardSchema).or(BankAccountSchema)).or(SourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CustomersCustomerCardsId = os
  .route({
    method: 'DELETE',
    path: '/v1/customers/{customer}/cards/{id}',
    description: '<p>Delete a specified source for a given customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string'),
    }),
  )
  .output(type(PaymentSourceSchema).or(DeletedPaymentSourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerCashBalance = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/cash_balance',
    description: '<p>Retrieves a customer’s cash balance.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(CashBalanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersCustomerCashBalance = os
  .route({
    method: 'POST',
    path: '/v1/customers/{customer}/cash_balance',
    description: '<p>Changes the settings on a customer’s cash balance.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(CashBalanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerCashBalanceTransactions = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/cash_balance_transactions',
    description:
      '<p>Returns a list of transactions that modified the customer’s <a href="/docs/payments/customer-balance">cash balance</a>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(CustomerCashBalanceTransactionSchema)
        .array()
        .describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(
      'Customers with certain payments enabled have a cash balance, representing funds that were paid\nby the customer to a merchant, but have not yet been allocated to a payment. Cash Balance Transactions\nrepresent when funds are moved into or out of this balance. This includes funding by the customer, allocation\nto payments, and refunds to the customer.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerCashBalanceTransactionsTransaction = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/cash_balance_transactions/{transaction}',
    description:
      '<p>Retrieves a specific cash balance transaction, which updated the customer’s <a href="/docs/payments/customer-balance">cash balance</a>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      transaction: type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(CustomerCashBalanceTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerDiscount = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/discount',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(DiscountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CustomersCustomerDiscount = os
  .route({
    method: 'DELETE',
    path: '/v1/customers/{customer}/discount',
    description: '<p>Removes the currently applied discount on a customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedDiscountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersCustomerFundingInstructions = os
  .route({
    method: 'POST',
    path: '/v1/customers/{customer}/funding_instructions',
    description:
      '<p>Retrieve funding instructions for a customer cash balance. If funding instructions do not yet exist for the customer, new\nfunding instructions will be created. If funding instructions have already been created for a given customer, the same\nfunding instructions will be retrieved. In other words, we will return the same funding instructions each time.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(FundingInstructionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerPaymentMethods = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/payment_methods',
    description: '<p>Returns a list of PaymentMethods for a given Customer</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string'),
      'type?': type.enumerated(
        'acss_debit',
        'affirm',
        'afterpay_clearpay',
        'alipay',
        'au_becs_debit',
        'bacs_debit',
        'bancontact',
        'blik',
        'boleto',
        'card',
        'customer_balance',
        'eps',
        'fpx',
        'giropay',
        'grabpay',
        'ideal',
        'klarna',
        'konbini',
        'link',
        'oxxo',
        'p24',
        'paynow',
        'pix',
        'promptpay',
        'sepa_debit',
        'sofort',
        'us_bank_account',
        'wechat_pay',
      ),
    }),
  )
  .output(
    type({
      data: type(PaymentMethodSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerPaymentMethodsPaymentMethod = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/payment_methods/{payment_method}',
    description: '<p>Retrieves a PaymentMethod object for a given Customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      payment_method: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerSources = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/sources',
    description: '<p>List sources for a specified customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'object?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string'),
    }),
  )
  .output(
    type({
      data: type(type(type(BankAccountSchema).or(CardSchema)).or(SourceSchema))
        .array()
        .describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersCustomerSources = os
  .route({
    method: 'POST',
    path: '/v1/customers/{customer}/sources',
    description:
      '<p>When you create a new credit card, you must specify a customer or recipient on which to create it.</p>\n\n<p>If the card’s owner has no default card, then the new card will become the default.\nHowever, if the owner already has a default, then it will not change.\nTo change the default, you should <a href="/docs/api#update_customer">update the customer</a> to have a new <code>default_source</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PaymentSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerSourcesId = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/sources/{id}',
    description: '<p>Retrieve a specified source for a given customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(PaymentSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersCustomerSourcesId = os
  .route({
    method: 'POST',
    path: '/v1/customers/{customer}/sources/{id}',
    description: '<p>Update a specified source for a given customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(type(type(CardSchema).or(BankAccountSchema)).or(SourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CustomersCustomerSourcesId = os
  .route({
    method: 'DELETE',
    path: '/v1/customers/{customer}/sources/{id}',
    description: '<p>Delete a specified source for a given customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string'),
    }),
  )
  .output(type(PaymentSourceSchema).or(DeletedPaymentSourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersCustomerSourcesIdVerify = os
  .route({
    method: 'POST',
    path: '/v1/customers/{customer}/sources/{id}/verify',
    description: '<p>Verify a specified bank account for a given customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(BankAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerSubscriptions = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/subscriptions',
    description:
      '<p>You can see a list of the customer’s active subscriptions. Note that the 10 most recent active subscriptions are always available by default on the customer object. If you need more than those 10, you can use the limit and starting_after parameters to page through additional subscriptions.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(SubscriptionSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersCustomerSubscriptions = os
  .route({
    method: 'POST',
    path: '/v1/customers/{customer}/subscriptions',
    description: '<p>Creates a new subscription on an existing customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerSubscriptionsSubscriptionExposedId = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/subscriptions/{subscription_exposed_id}',
    description: '<p>Retrieves the subscription with the given ID.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      subscription_exposed_id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersCustomerSubscriptionsSubscriptionExposedId = os
  .route({
    method: 'POST',
    path: '/v1/customers/{customer}/subscriptions/{subscription_exposed_id}',
    description:
      '<p>Updates an existing subscription on a customer to match the specified parameters. When changing plans or quantities, we will optionally prorate the price we charge next month to make up for any price changes. To preview how the proration will be calculated, use the <a href="#upcoming_invoice">upcoming invoice</a> endpoint.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      subscription_exposed_id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CustomersCustomerSubscriptionsSubscriptionExposedId = os
  .route({
    method: 'DELETE',
    path: '/v1/customers/{customer}/subscriptions/{subscription_exposed_id}',
    description:
      '<p>Cancels a customer’s subscription. If you set the <code>at_period_end</code> parameter to <code>true</code>, the subscription will remain active until the end of the period, at which point it will be canceled and not renewed. Otherwise, with the default <code>false</code> value, the subscription is terminated immediately. In either case, the customer will not be charged again for the subscription.</p>\n\n<p>Note, however, that any pending invoice items that you’ve created will still be charged for at the end of the period, unless manually <a href="#delete_invoiceitem">deleted</a>. If you’ve set the subscription to cancel at the end of the period, any pending prorations will also be left in place and collected at the end of the period. But if the subscription is set to cancel immediately, pending prorations will be removed.</p>\n\n<p>By default, upon subscription cancellation, Stripe will stop automatic collection of all finalized invoices for the customer. This is intended to prevent unexpected payment attempts after the customer has canceled a subscription. However, you can resume automatic collection of the invoices manually after subscription cancellation to have us proceed. Or, you could check for unpaid invoices before allowing the customer to cancel the subscription at all.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      subscription_exposed_id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerSubscriptionsSubscriptionExposedIdDiscount = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/subscriptions/{subscription_exposed_id}/discount',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      subscription_exposed_id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(DiscountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CustomersCustomerSubscriptionsSubscriptionExposedIdDiscount = os
  .route({
    method: 'DELETE',
    path: '/v1/customers/{customer}/subscriptions/{subscription_exposed_id}/discount',
    description: '<p>Removes the currently applied discount on a customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      subscription_exposed_id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedDiscountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerTaxIds = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/tax_ids',
    description: '<p>Returns a list of tax IDs for a customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(TaxIdSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomersCustomerTaxIds = os
  .route({
    method: 'POST',
    path: '/v1/customers/{customer}/tax_ids',
    description: '<p>Creates a new <code>TaxID</code> object for a customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TaxIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomersCustomerTaxIdsId = os
  .route({
    method: 'GET',
    path: '/v1/customers/{customer}/tax_ids/{id}',
    description: '<p>Retrieves the <code>TaxID</code> object with the given identifier.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TaxIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1CustomersCustomerTaxIdsId = os
  .route({
    method: 'DELETE',
    path: '/v1/customers/{customer}/tax_ids/{id}',
    description: '<p>Deletes an existing <code>TaxID</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      id: type('string'),
    }),
  )
  .output(DeletedTaxIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Disputes = os
  .route({
    method: 'GET',
    path: '/v1/disputes',
    description: '<p>Returns a list of your disputes.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'charge?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'payment_intent?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(DisputeSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/disputes/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DisputesDispute = os
  .route({
    method: 'GET',
    path: '/v1/disputes/{dispute}',
    description: '<p>Retrieves the dispute with the given ID.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      dispute: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(DisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DisputesDispute = os
  .route({
    method: 'POST',
    path: '/v1/disputes/{dispute}',
    description:
      '<p>When you get a dispute, contacting your customer is always the best first step. If that doesn’t work, you can submit evidence to help us resolve the dispute in your favor. You can do this in your <a href="https://dashboard.stripe.com/disputes">dashboard</a>, but if you prefer, you can use the API to submit evidence programmatically.</p>\n\n<p>Depending on your dispute type, different evidence fields will give you a better chance of winning your dispute. To figure out which evidence fields to provide, see our <a href="/docs/disputes/categories">guide to dispute types</a>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      dispute: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DisputesDisputeClose = os
  .route({
    method: 'POST',
    path: '/v1/disputes/{dispute}/close',
    description:
      '<p>Closing the dispute for a charge indicates that you do not have any evidence to submit and are essentially dismissing the dispute, acknowledging it as lost.</p>\n\n<p>The status of the dispute will change from <code>needs_response</code> to <code>lost</code>. <em>Closing a dispute is irreversible</em>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      dispute: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EphemeralKeys = os
  .route({
    method: 'POST',
    path: '/v1/ephemeral_keys',
    description: '<p>Creates a short-lived API key for a given resource.</p>',
    successDescription: 'Successful response.',
  })
  .output(EphemeralKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1EphemeralKeysKey = os
  .route({
    method: 'DELETE',
    path: '/v1/ephemeral_keys/{key}',
    description: '<p>Invalidates a short-lived API key for a given resource.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      key: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(EphemeralKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Events = os
  .route({
    method: 'GET',
    path: '/v1/events',
    description:
      '<p>List events, going back up to 30 days. Each event data is rendered according to Stripe API version at its creation time, specified in <a href="/docs/api/events/object">event object</a> <code>api_version</code> attribute (not according to your current Stripe API version or <code>Stripe-Version</code> header).</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'delivery_success?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'type?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(
    type({
      data: type(EventSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/events/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EventsId = os
  .route({
    method: 'GET',
    path: '/v1/events/{id}',
    description:
      '<p>Retrieves the details of an event. Supply the unique identifier of the event, which you might have received in a webhook.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ExchangeRates = os
  .route({
    method: 'GET',
    path: '/v1/exchange_rates',
    description:
      '<p>Returns a list of objects that contain the rates at which foreign currencies are converted to one another. Only shows the currencies for which Stripe supports.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(ExchangeRateSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/exchange_rates/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ExchangeRatesRateId = os
  .route({
    method: 'GET',
    path: '/v1/exchange_rates/{rate_id}',
    description:
      '<p>Retrieves the exchange rates from the given currency to every supported currency.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      rate_id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(ExchangeRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FileLinks = os
  .route({
    method: 'GET',
    path: '/v1/file_links',
    description: '<p>Returns a list of file links.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'expired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'file?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string'),
    }),
  )
  .output(
    type({
      data: type(FileLinkSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/file_links/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FileLinks = os
  .route({
    method: 'POST',
    path: '/v1/file_links',
    description: '<p>Creates a new file link object.</p>',
    successDescription: 'Successful response.',
  })
  .output(FileLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FileLinksLink = os
  .route({
    method: 'GET',
    path: '/v1/file_links/{link}',
    description: '<p>Retrieves the file link with the given ID.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      link: type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(FileLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FileLinksLink = os
  .route({
    method: 'POST',
    path: '/v1/file_links/{link}',
    description:
      '<p>Updates an existing file link object. Expired links can no longer be updated.</p>',
    successDescription: 'Successful response.',
  })
  .input(type({ link: type('string') }))
  .output(FileLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Files = os
  .route({
    method: 'GET',
    path: '/v1/files',
    description:
      '<p>Returns a list of the files that your account has access to. The files are returned sorted by creation date, with the most recently created files appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'purpose?': type(
        "'account_requirement' | 'additional_verification' | 'business_icon' | 'business_logo' | 'customer_signature' | 'dispute_evidence' | 'document_provider_identity_document' | 'finance_report_run' | 'identity_document' | 'identity_document_downloadable' | 'pci_document' | 'selfie' | 'sigma_scheduled_query' | 'tax_document_user_upload' | 'terminal_reader_splashscreen'",
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(FileSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/files/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Files = os
  .route({
    method: 'POST',
    path: '/v1/files',
    description:
      '<p>To upload a file to Stripe, you’ll need to send a request of type <code>multipart/form-data</code>. The request should contain the file you would like to upload, as well as the parameters for creating a file.</p>\n\n<p>All of Stripe’s officially supported Client libraries should have support for sending <code>multipart/form-data</code>.</p>',
    successDescription: 'Successful response.',
  })
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FilesFile = os
  .route({
    method: 'GET',
    path: '/v1/files/{file}',
    description:
      '<p>Retrieves the details of an existing file object. Supply the unique file ID from a file, and Stripe will return the corresponding file object. To access file contents, see the <a href="/docs/file-upload#download-file-contents">File Upload Guide</a>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      file: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FinancialConnectionsAccounts = os
  .route({
    method: 'GET',
    path: '/v1/financial_connections/accounts',
    description: '<p>Returns a list of Financial Connections <code>Account</code> objects.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'account_holder?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'account?': type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
          'customer?': type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        }),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'session?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(FinancialConnectionsAccountSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/financial_connections\/accounts/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FinancialConnectionsAccountsAccount = os
  .route({
    method: 'GET',
    path: '/v1/financial_connections/accounts/{account}',
    description: '<p>Retrieves the details of an Financial Connections <code>Account</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(FinancialConnectionsAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FinancialConnectionsAccountsAccountDisconnect = os
  .route({
    method: 'POST',
    path: '/v1/financial_connections/accounts/{account}/disconnect',
    description:
      '<p>Disables your access to a Financial Connections <code>Account</code>. You will no longer be able to access data associated with the account (e.g. balances, transactions).</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(FinancialConnectionsAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FinancialConnectionsAccountsAccountOwners = os
  .route({
    method: 'GET',
    path: '/v1/financial_connections/accounts/{account}/owners',
    description: '<p>Lists all owners for a given <code>Account</code></p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      ownership: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(FinancialConnectionsAccountOwnerSchema)
        .array()
        .describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FinancialConnectionsAccountsAccountRefresh = os
  .route({
    method: 'POST',
    path: '/v1/financial_connections/accounts/{account}/refresh',
    description:
      '<p>Refreshes the data associated with a Financial Connections <code>Account</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(FinancialConnectionsAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FinancialConnectionsSessions = os
  .route({
    method: 'POST',
    path: '/v1/financial_connections/sessions',
    description:
      '<p>To launch the Financial Connections authorization flow, create a <code>Session</code>. The session’s <code>client_secret</code> can be used to launch the flow using Stripe.js.</p>',
    successDescription: 'Successful response.',
  })
  .output(FinancialConnectionsSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FinancialConnectionsSessionsSession = os
  .route({
    method: 'GET',
    path: '/v1/financial_connections/sessions/{session}',
    description: '<p>Retrieves the details of a Financial Connections <code>Session</code></p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      session: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(FinancialConnectionsSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IdentityVerificationReports = os
  .route({
    method: 'GET',
    path: '/v1/identity/verification_reports',
    description: '<p>List all verification reports.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'type?': type("'document' | 'id_number'"),
      'verification_session?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(IdentityVerificationReportSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/identity\/verification_reports/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IdentityVerificationReportsReport = os
  .route({
    method: 'GET',
    path: '/v1/identity/verification_reports/{report}',
    description: '<p>Retrieves an existing VerificationReport</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      report: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(IdentityVerificationReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IdentityVerificationSessions = os
  .route({
    method: 'GET',
    path: '/v1/identity/verification_sessions',
    description: '<p>Returns a list of VerificationSessions</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type("'canceled' | 'processing' | 'requires_input' | 'verified'"),
    }),
  )
  .output(
    type({
      data: type(IdentityVerificationSessionSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/identity\/verification_sessions/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IdentityVerificationSessions = os
  .route({
    method: 'POST',
    path: '/v1/identity/verification_sessions',
    description:
      '<p>Creates a VerificationSession object.</p>\n\n<p>After the VerificationSession is created, display a verification modal using the session <code>client_secret</code> or send your users to the session’s <code>url</code>.</p>\n\n<p>If your API key is in test mode, verification checks won’t actually process, though everything else will occur as if in live mode.</p>\n\n<p>Related guide: <a href="/docs/identity/verify-identity-documents">Verify your users’ identity documents</a>.</p>',
    successDescription: 'Successful response.',
  })
  .output(IdentityVerificationSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IdentityVerificationSessionsSession = os
  .route({
    method: 'GET',
    path: '/v1/identity/verification_sessions/{session}',
    description:
      '<p>Retrieves the details of a VerificationSession that was previously created.</p>\n\n<p>When the session status is <code>requires_input</code>, you can use this method to retrieve a valid\n<code>client_secret</code> or <code>url</code> to allow re-submission.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      session: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(IdentityVerificationSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IdentityVerificationSessionsSession = os
  .route({
    method: 'POST',
    path: '/v1/identity/verification_sessions/{session}',
    description:
      '<p>Updates a VerificationSession object.</p>\n\n<p>When the session status is <code>requires_input</code>, you can use this method to update the\nverification check and options.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      session: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(IdentityVerificationSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IdentityVerificationSessionsSessionCancel = os
  .route({
    method: 'POST',
    path: '/v1/identity/verification_sessions/{session}/cancel',
    description:
      '<p>A VerificationSession object can be canceled when it is in <code>requires_input</code> <a href="/docs/identity/how-sessions-work">status</a>.</p>\n\n<p>Once canceled, future submission attempts are disabled. This cannot be undone. <a href="/docs/identity/verification-sessions#cancel">Learn more</a>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      session: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(IdentityVerificationSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IdentityVerificationSessionsSessionRedact = os
  .route({
    method: 'POST',
    path: '/v1/identity/verification_sessions/{session}/redact',
    description:
      '<p>Redact a VerificationSession to remove all collected information from Stripe. This will redact\nthe VerificationSession and all objects related to it, including VerificationReports, Events,\nrequest logs, etc.</p>\n\n<p>A VerificationSession object can be redacted when it is in <code>requires_input</code> or <code>verified</code>\n<a href="/docs/identity/how-sessions-work">status</a>. Redacting a VerificationSession in <code>requires_action</code>\nstate will automatically cancel it.</p>\n\n<p>The redaction process may take up to four days. When the redaction process is in progress, the\nVerificationSession’s <code>redaction.status</code> field will be set to <code>processing</code>; when the process is\nfinished, it will change to <code>redacted</code> and an <code>identity.verification_session.redacted</code> event\nwill be emitted.</p>\n\n<p>Redaction is irreversible. Redacted objects are still accessible in the Stripe API, but all the\nfields that contain personal data will be replaced by the string <code>[redacted]</code> or a similar\nplaceholder. The <code>metadata</code> field will also be erased. Redacted objects cannot be updated or\nused for any purpose.</p>\n\n<p><a href="/docs/identity/verification-sessions#redact">Learn more</a>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      session: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(IdentityVerificationSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Invoiceitems = os
  .route({
    method: 'GET',
    path: '/v1/invoiceitems',
    description:
      '<p>Returns a list of your invoice items. Invoice items are returned sorted by creation date, with the most recently created invoice items appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'customer?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'invoice?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(InvoiceitemSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/invoiceitems/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Invoiceitems = os
  .route({
    method: 'POST',
    path: '/v1/invoiceitems',
    description:
      '<p>Creates an item to be added to a draft invoice (up to 250 items per invoice). If no invoice is specified, the item will be on the next invoice created for the customer specified.</p>',
    successDescription: 'Successful response.',
  })
  .output(InvoiceitemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1InvoiceitemsInvoiceitem = os
  .route({
    method: 'GET',
    path: '/v1/invoiceitems/{invoiceitem}',
    description: '<p>Retrieves the invoice item with the given ID.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      invoiceitem: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(InvoiceitemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1InvoiceitemsInvoiceitem = os
  .route({
    method: 'POST',
    path: '/v1/invoiceitems/{invoiceitem}',
    description:
      '<p>Updates the amount or description of an invoice item on an upcoming invoice. Updating an invoice item is only possible before the invoice it’s attached to is closed.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      invoiceitem: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(InvoiceitemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1InvoiceitemsInvoiceitem = os
  .route({
    method: 'DELETE',
    path: '/v1/invoiceitems/{invoiceitem}',
    description:
      '<p>Deletes an invoice item, removing it from an invoice. Deleting invoice items is only possible when they’re not attached to invoices, or if it’s attached to a draft invoice.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      invoiceitem: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedInvoiceitemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Invoices = os
  .route({
    method: 'GET',
    path: '/v1/invoices',
    description:
      '<p>You can list all invoices, or list the invoices for a specific customer. The invoices are returned sorted by creation date, with the most recently created invoices appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'collection_method?': type("'charge_automatically' | 'send_invoice'"),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'customer?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'due_date?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type("'draft' | 'open' | 'paid' | 'uncollectible' | 'void'"),
      'subscription?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(InvoiceSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/invoices/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Invoices = os
  .route({
    method: 'POST',
    path: '/v1/invoices',
    description:
      '<p>This endpoint creates a draft invoice for a given customer. The invoice remains a draft until you <a href="#finalize_invoice">finalize</a> the invoice, which allows you to <a href="#pay_invoice">pay</a> or <a href="#send_invoice">send</a> the invoice to your customers.</p>',
    successDescription: 'Successful response.',
  })
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1InvoicesSearch = os
  .route({
    method: 'GET',
    path: '/v1/invoices/search',
    description:
      '<p>Search for invoices you’ve previously created using Stripe’s <a href="/docs/search#search-query-language">Search Query Language</a>.\nDon’t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      query: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(InvoiceSchema).array(),
      has_more: 'boolean',
      'next_page?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      ).or('null'),
      object: type("'search_result'").describe(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
      'total_count?': type('number.integer').describe(
        'The total number of objects that match the query, only accurate up to 10,000.',
      ),
      url: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1InvoicesUpcoming = os
  .route({
    method: 'GET',
    path: '/v1/invoices/upcoming',
    description:
      '<p>At any time, you can preview the upcoming invoice for a customer. This will show you all the charges that are pending, including subscription renewal charges, invoice item charges, etc. It will also show you any discounts that are applicable to the invoice.</p>\n\n<p>Note that when you are viewing an upcoming invoice, you are simply viewing a preview – the invoice has not yet been created. As such, the upcoming invoice will not show up in invoice listing calls, and you cannot use the API to pay or edit the invoice. If you want to change the amount that your customer will be billed, you can add, remove, or update pending invoice items, or update the customer’s discount.</p>\n\n<p>You can preview the effects of updating a subscription, including a preview of what proration will take place. To ensure that the actual proration is calculated exactly the same as the previewed proration, you should pass a <code>proration_date</code> parameter when doing the actual subscription update. The value passed in should be the same as the <code>subscription_proration_date</code> returned on the upcoming invoice resource. The recommended way to get only the prorations being previewed is to consider only proration line items where <code>period[start]</code> is equal to the <code>subscription_proration_date</code> on the upcoming invoice resource.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'automatic_tax?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          enabled: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        }),
      ),
      'coupon?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'currency?': type('string'),
      'customer?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'customer_details?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'address?': type(
            type({
              'city?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'country?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'line1?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'line2?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'postal_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'state?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
            }),
          ).or("''"),
          'shipping?': type(
            type({
              address: type({
                'city?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'country?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'line1?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'line2?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'postal_code?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'state?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
              }),
              name: type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'phone?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
            }),
          ).or("''"),
          'tax?': type({ 'ip_address?': "string | ''" }),
          'tax_exempt?': "'' | 'exempt' | 'none' | 'reverse'",
          'tax_ids?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                type: type.enumerated(
                  'ae_trn',
                  'au_abn',
                  'au_arn',
                  'bg_uic',
                  'br_cnpj',
                  'br_cpf',
                  'ca_bn',
                  'ca_gst_hst',
                  'ca_pst_bc',
                  'ca_pst_mb',
                  'ca_pst_sk',
                  'ca_qst',
                  'ch_vat',
                  'cl_tin',
                  'eg_tin',
                  'es_cif',
                  'eu_oss_vat',
                  'eu_vat',
                  'gb_vat',
                  'ge_vat',
                  'hk_br',
                  'hu_tin',
                  'id_npwp',
                  'il_vat',
                  'in_gst',
                  'is_vat',
                  'jp_cn',
                  'jp_rn',
                  'jp_trn',
                  'ke_pin',
                  'kr_brn',
                  'li_uid',
                  'mx_rfc',
                  'my_frp',
                  'my_itn',
                  'my_sst',
                  'no_vat',
                  'nz_gst',
                  'ph_tin',
                  'ru_inn',
                  'ru_kpp',
                  'sa_vat',
                  'sg_gst',
                  'sg_uen',
                  'si_tin',
                  'th_vat',
                  'tr_tin',
                  'tw_vat',
                  'ua_vat',
                  'us_ein',
                  'za_vat',
                ),
                value: 'string',
              }),
            ).array(),
          ),
        }),
      ),
      'discounts?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'coupon?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'discount?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
              }),
            ).array(),
          ),
          type("''"),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'invoice_items?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'amount?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'currency?': 'string',
            'description?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'discountable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'discounts?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'coupon?': type('string').narrow(
                        (data, ctx) =>
                          [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                      ),
                      'discount?': type('string').narrow(
                        (data, ctx) =>
                          [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                      ),
                    }),
                  ).array(),
                ),
                type("''"),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'invoiceitem?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'metadata?': type(type({ '[string]': 'string' })).or("''"),
            'period?': type({
              end: type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              start: type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            }),
            'price?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'price_data?': type({
              currency: 'string',
              product: type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'tax_behavior?': "'exclusive' | 'inclusive' | 'unspecified'",
              'unit_amount?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'unit_amount_decimal?': 'string',
            }),
            'quantity?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'tax_behavior?': "'exclusive' | 'inclusive' | 'unspecified'",
            'tax_code?': "string | ''",
            'tax_rates?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                    ),
                  ).array(),
                ),
                type("''"),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'unit_amount?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'unit_amount_decimal?': 'string',
          }),
        ).array(),
      ),
      'schedule?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'subscription?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'subscription_billing_cycle_anchor?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'now' | 'unchanged'"),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'subscription_cancel_at?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          type("''"),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'subscription_cancel_at_period_end?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'subscription_cancel_now?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'subscription_default_tax_rates?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
            ).array(),
          ),
          type("''"),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'subscription_items?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'billing_thresholds?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type({
                  usage_gte: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                }),
                type("''"),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'clear_usage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'id?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'metadata?': type(type({ '[string]': 'string' })).or("''"),
            'price?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'price_data?': type({
              currency: 'string',
              product: type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              recurring: type({
                interval: "'day' | 'month' | 'week' | 'year'",
                'interval_count?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              }),
              'tax_behavior?': "'exclusive' | 'inclusive' | 'unspecified'",
              'unit_amount?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'unit_amount_decimal?': 'string',
            }),
            'quantity?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'tax_rates?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                    ),
                  ).array(),
                ),
                type("''"),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          }),
        ).array(),
      ),
      'subscription_proration_behavior?': type("'always_invoice' | 'create_prorations' | 'none'"),
      'subscription_proration_date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'subscription_resume_at?': type("'now'"),
      'subscription_start_date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'subscription_trial_end?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'now'"),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'subscription_trial_from_plan?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1InvoicesUpcomingLines = os
  .route({
    method: 'GET',
    path: '/v1/invoices/upcoming/lines',
    description:
      '<p>When retrieving an upcoming invoice, you’ll get a <strong>lines</strong> property containing the total count of line items and the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'automatic_tax?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          enabled: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        }),
      ),
      'coupon?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'currency?': type('string'),
      'customer?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'customer_details?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'address?': type(
            type({
              'city?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'country?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'line1?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'line2?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'postal_code?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'state?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
            }),
          ).or("''"),
          'shipping?': type(
            type({
              address: type({
                'city?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'country?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'line1?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'line2?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'postal_code?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'state?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
              }),
              name: type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'phone?': type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
            }),
          ).or("''"),
          'tax?': type({ 'ip_address?': "string | ''" }),
          'tax_exempt?': "'' | 'exempt' | 'none' | 'reverse'",
          'tax_ids?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                type: type.enumerated(
                  'ae_trn',
                  'au_abn',
                  'au_arn',
                  'bg_uic',
                  'br_cnpj',
                  'br_cpf',
                  'ca_bn',
                  'ca_gst_hst',
                  'ca_pst_bc',
                  'ca_pst_mb',
                  'ca_pst_sk',
                  'ca_qst',
                  'ch_vat',
                  'cl_tin',
                  'eg_tin',
                  'es_cif',
                  'eu_oss_vat',
                  'eu_vat',
                  'gb_vat',
                  'ge_vat',
                  'hk_br',
                  'hu_tin',
                  'id_npwp',
                  'il_vat',
                  'in_gst',
                  'is_vat',
                  'jp_cn',
                  'jp_rn',
                  'jp_trn',
                  'ke_pin',
                  'kr_brn',
                  'li_uid',
                  'mx_rfc',
                  'my_frp',
                  'my_itn',
                  'my_sst',
                  'no_vat',
                  'nz_gst',
                  'ph_tin',
                  'ru_inn',
                  'ru_kpp',
                  'sa_vat',
                  'sg_gst',
                  'sg_uen',
                  'si_tin',
                  'th_vat',
                  'tr_tin',
                  'tw_vat',
                  'ua_vat',
                  'us_ein',
                  'za_vat',
                ),
                value: 'string',
              }),
            ).array(),
          ),
        }),
      ),
      'discounts?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'coupon?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
                'discount?': type('string').narrow(
                  (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                ),
              }),
            ).array(),
          ),
          type("''"),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'invoice_items?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'amount?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'currency?': 'string',
            'description?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'discountable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'discounts?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'coupon?': type('string').narrow(
                        (data, ctx) =>
                          [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                      ),
                      'discount?': type('string').narrow(
                        (data, ctx) =>
                          [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                      ),
                    }),
                  ).array(),
                ),
                type("''"),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'invoiceitem?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'metadata?': type(type({ '[string]': 'string' })).or("''"),
            'period?': type({
              end: type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              start: type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            }),
            'price?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'price_data?': type({
              currency: 'string',
              product: type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              'tax_behavior?': "'exclusive' | 'inclusive' | 'unspecified'",
              'unit_amount?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'unit_amount_decimal?': 'string',
            }),
            'quantity?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'tax_behavior?': "'exclusive' | 'inclusive' | 'unspecified'",
            'tax_code?': "string | ''",
            'tax_rates?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                    ),
                  ).array(),
                ),
                type("''"),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'unit_amount?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'unit_amount_decimal?': 'string',
          }),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'schedule?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'subscription?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'subscription_billing_cycle_anchor?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'now' | 'unchanged'"),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'subscription_cancel_at?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          type("''"),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'subscription_cancel_at_period_end?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'subscription_cancel_now?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'subscription_default_tax_rates?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
            ).array(),
          ),
          type("''"),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'subscription_items?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'billing_thresholds?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type({
                  usage_gte: type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                }),
                type("''"),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'clear_usage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'id?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'metadata?': type(type({ '[string]': 'string' })).or("''"),
            'price?': type('string').narrow(
              (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
            ),
            'price_data?': type({
              currency: 'string',
              product: type('string').narrow(
                (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
              ),
              recurring: type({
                interval: "'day' | 'month' | 'week' | 'year'",
                'interval_count?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              }),
              'tax_behavior?': "'exclusive' | 'inclusive' | 'unspecified'",
              'unit_amount?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'unit_amount_decimal?': 'string',
            }),
            'quantity?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'tax_rates?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
                    ),
                  ).array(),
                ),
                type("''"),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          }),
        ).array(),
      ),
      'subscription_proration_behavior?': type("'always_invoice' | 'create_prorations' | 'none'"),
      'subscription_proration_date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'subscription_resume_at?': type("'now'"),
      'subscription_start_date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'subscription_trial_end?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'now'"),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'subscription_trial_from_plan?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(
    type({
      data: type(LineItemSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1InvoicesInvoice = os
  .route({
    method: 'GET',
    path: '/v1/invoices/{invoice}',
    description: '<p>Retrieves the invoice with the given ID.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      invoice: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1InvoicesInvoice = os
  .route({
    method: 'POST',
    path: '/v1/invoices/{invoice}',
    description:
      '<p>Draft invoices are fully editable. Once an invoice is <a href="/docs/billing/invoices/workflow#finalized">finalized</a>,\nmonetary values, as well as <code>collection_method</code>, become uneditable.</p>\n\n<p>If you would like to stop the Stripe Billing engine from automatically finalizing, reattempting payments on,\nsending reminders for, or <a href="/docs/billing/invoices/reconciliation">automatically reconciling</a> invoices, pass\n<code>auto_advance=false</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      invoice: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1InvoicesInvoice = os
  .route({
    method: 'DELETE',
    path: '/v1/invoices/{invoice}',
    description:
      '<p>Permanently deletes a one-off invoice draft. This cannot be undone. Attempts to delete invoices that are no longer in a draft state will fail; once an invoice has been finalized or if an invoice is for a subscription, it must be <a href="#void_invoice">voided</a>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      invoice: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedInvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1InvoicesInvoiceFinalize = os
  .route({
    method: 'POST',
    path: '/v1/invoices/{invoice}/finalize',
    description:
      '<p>Stripe automatically finalizes drafts before sending and attempting payment on invoices. However, if you’d like to finalize a draft invoice manually, you can do so using this method.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      invoice: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1InvoicesInvoiceLines = os
  .route({
    method: 'GET',
    path: '/v1/invoices/{invoice}/lines',
    description:
      '<p>When retrieving an invoice, you’ll get a <strong>lines</strong> property containing the total count of line items and the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      invoice: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(LineItemSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1InvoicesInvoiceMarkUncollectible = os
  .route({
    method: 'POST',
    path: '/v1/invoices/{invoice}/mark_uncollectible',
    description:
      '<p>Marking an invoice as uncollectible is useful for keeping track of bad debts that can be written off for accounting purposes.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      invoice: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1InvoicesInvoicePay = os
  .route({
    method: 'POST',
    path: '/v1/invoices/{invoice}/pay',
    description:
      '<p>Stripe automatically creates and then attempts to collect payment on invoices for customers on subscriptions according to your <a href="https://dashboard.stripe.com/account/billing/automatic">subscriptions settings</a>. However, if you’d like to attempt payment on an invoice out of the normal collection schedule or for some other reason, you can do so.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      invoice: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1InvoicesInvoiceSend = os
  .route({
    method: 'POST',
    path: '/v1/invoices/{invoice}/send',
    description:
      '<p>Stripe will automatically send invoices to customers according to your <a href="https://dashboard.stripe.com/account/billing/automatic">subscriptions settings</a>. However, if you’d like to manually send an invoice to your customer out of the normal schedule, you can do so. When sending invoices that have already been paid, there will be no reference to the payment in the email.</p>\n\n<p>Requests made in test-mode result in no emails being sent, despite sending an <code>invoice.sent</code> event.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      invoice: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1InvoicesInvoiceVoid = os
  .route({
    method: 'POST',
    path: '/v1/invoices/{invoice}/void',
    description:
      '<p>Mark a finalized invoice as void. This cannot be undone. Voiding an invoice is similar to <a href="#delete_invoice">deletion</a>, however it only applies to finalized invoices and maintains a papertrail where the invoice can still be found.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      invoice: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IssuingAuthorizations = os
  .route({
    method: 'GET',
    path: '/v1/issuing/authorizations',
    description:
      '<p>Returns a list of Issuing <code>Authorization</code> objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'card?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'cardholder?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type("'closed' | 'pending' | 'reversed'"),
    }),
  )
  .output(
    type({
      data: type(IssuingAuthorizationSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/issuing\/authorizations/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IssuingAuthorizationsAuthorization = os
  .route({
    method: 'GET',
    path: '/v1/issuing/authorizations/{authorization}',
    description: '<p>Retrieves an Issuing <code>Authorization</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      authorization: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(IssuingAuthorizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IssuingAuthorizationsAuthorization = os
  .route({
    method: 'POST',
    path: '/v1/issuing/authorizations/{authorization}',
    description:
      '<p>Updates the specified Issuing <code>Authorization</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      authorization: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(IssuingAuthorizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IssuingAuthorizationsAuthorizationApprove = os
  .route({
    method: 'POST',
    path: '/v1/issuing/authorizations/{authorization}/approve',
    description:
      '<p>Approves a pending Issuing <code>Authorization</code> object. This request should be made within the timeout window of the <a href="/docs/issuing/controls/real-time-authorizations">real-time authorization</a> flow. \nYou can also respond directly to the webhook request to approve an authorization (preferred). More details can be found <a href="https://site-admin.stripe.com/docs/issuing/controls/real-time-authorizations#authorization-handling">here</a>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      authorization: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(IssuingAuthorizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IssuingAuthorizationsAuthorizationDecline = os
  .route({
    method: 'POST',
    path: '/v1/issuing/authorizations/{authorization}/decline',
    description:
      '<p>Declines a pending Issuing <code>Authorization</code> object. This request should be made within the timeout window of the <a href="/docs/issuing/controls/real-time-authorizations">real time authorization</a> flow.\nYou can also respond directly to the webhook request to decline an authorization (preferred). More details can be found <a href="https://site-admin.stripe.com/docs/issuing/controls/real-time-authorizations#authorization-handling">here</a>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      authorization: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(IssuingAuthorizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IssuingCardholders = os
  .route({
    method: 'GET',
    path: '/v1/issuing/cardholders',
    description:
      '<p>Returns a list of Issuing <code>Cardholder</code> objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'email?': type('string'),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'phone_number?': type('string'),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type("'active' | 'blocked' | 'inactive'"),
      'type?': type("'company' | 'individual'"),
    }),
  )
  .output(
    type({
      data: type(IssuingCardholderSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/issuing\/cardholders/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IssuingCardholders = os
  .route({
    method: 'POST',
    path: '/v1/issuing/cardholders',
    description:
      '<p>Creates a new Issuing <code>Cardholder</code> object that can be issued cards.</p>',
    successDescription: 'Successful response.',
  })
  .output(IssuingCardholderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IssuingCardholdersCardholder = os
  .route({
    method: 'GET',
    path: '/v1/issuing/cardholders/{cardholder}',
    description: '<p>Retrieves an Issuing <code>Cardholder</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      cardholder: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(IssuingCardholderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IssuingCardholdersCardholder = os
  .route({
    method: 'POST',
    path: '/v1/issuing/cardholders/{cardholder}',
    description:
      '<p>Updates the specified Issuing <code>Cardholder</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      cardholder: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(IssuingCardholderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IssuingCards = os
  .route({
    method: 'GET',
    path: '/v1/issuing/cards',
    description:
      '<p>Returns a list of Issuing <code>Card</code> objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'cardholder?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'exp_month?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'exp_year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'last4?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type("'active' | 'canceled' | 'inactive'"),
      'type?': type("'physical' | 'virtual'"),
    }),
  )
  .output(
    type({
      data: type(IssuingCardSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/issuing\/cards/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IssuingCards = os
  .route({
    method: 'POST',
    path: '/v1/issuing/cards',
    description: '<p>Creates an Issuing <code>Card</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .output(IssuingCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IssuingCardsCard = os
  .route({
    method: 'GET',
    path: '/v1/issuing/cards/{card}',
    description: '<p>Retrieves an Issuing <code>Card</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      card: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(IssuingCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IssuingCardsCard = os
  .route({
    method: 'POST',
    path: '/v1/issuing/cards/{card}',
    description:
      '<p>Updates the specified Issuing <code>Card</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      card: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(IssuingCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IssuingDisputes = os
  .route({
    method: 'GET',
    path: '/v1/issuing/disputes',
    description:
      '<p>Returns a list of Issuing <code>Dispute</code> objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type("'expired' | 'lost' | 'submitted' | 'unsubmitted' | 'won'"),
      'transaction?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(IssuingDisputeSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/issuing\/disputes/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IssuingDisputes = os
  .route({
    method: 'POST',
    path: '/v1/issuing/disputes',
    description:
      '<p>Creates an Issuing <code>Dispute</code> object. Individual pieces of evidence within the <code>evidence</code> object are optional at this point. Stripe only validates that required evidence is present during submission. Refer to <a href="/docs/issuing/purchases/disputes#dispute-reasons-and-evidence">Dispute reasons and evidence</a> for more details about evidence requirements.</p>',
    successDescription: 'Successful response.',
  })
  .output(IssuingDisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IssuingDisputesDispute = os
  .route({
    method: 'GET',
    path: '/v1/issuing/disputes/{dispute}',
    description: '<p>Retrieves an Issuing <code>Dispute</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      dispute: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(IssuingDisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IssuingDisputesDispute = os
  .route({
    method: 'POST',
    path: '/v1/issuing/disputes/{dispute}',
    description:
      '<p>Updates the specified Issuing <code>Dispute</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged. Properties on the <code>evidence</code> object can be unset by passing in an empty string.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      dispute: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(IssuingDisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IssuingDisputesDisputeSubmit = os
  .route({
    method: 'POST',
    path: '/v1/issuing/disputes/{dispute}/submit',
    description:
      '<p>Submits an Issuing <code>Dispute</code> to the card network. Stripe validates that all evidence fields required for the dispute’s reason are present. For more details, see <a href="/docs/issuing/purchases/disputes#dispute-reasons-and-evidence">Dispute reasons and evidence</a>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      dispute: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(IssuingDisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IssuingSettlements = os
  .route({
    method: 'GET',
    path: '/v1/issuing/settlements',
    description:
      '<p>Returns a list of Issuing <code>Settlement</code> objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(IssuingSettlementSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/issuing\/settlements/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IssuingSettlementsSettlement = os
  .route({
    method: 'GET',
    path: '/v1/issuing/settlements/{settlement}',
    description: '<p>Retrieves an Issuing <code>Settlement</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      settlement: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(IssuingSettlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IssuingSettlementsSettlement = os
  .route({
    method: 'POST',
    path: '/v1/issuing/settlements/{settlement}',
    description:
      '<p>Updates the specified Issuing <code>Settlement</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      settlement: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(IssuingSettlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IssuingTransactions = os
  .route({
    method: 'GET',
    path: '/v1/issuing/transactions',
    description:
      '<p>Returns a list of Issuing <code>Transaction</code> objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'card?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'cardholder?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'type?': type("'capture' | 'refund'"),
    }),
  )
  .output(
    type({
      data: type(IssuingTransactionSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/issuing\/transactions/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1IssuingTransactionsTransaction = os
  .route({
    method: 'GET',
    path: '/v1/issuing/transactions/{transaction}',
    description: '<p>Retrieves an Issuing <code>Transaction</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      transaction: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(IssuingTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IssuingTransactionsTransaction = os
  .route({
    method: 'POST',
    path: '/v1/issuing/transactions/{transaction}',
    description:
      '<p>Updates the specified Issuing <code>Transaction</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      transaction: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(IssuingTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1LinkAccountSessions = os
  .route({
    method: 'POST',
    path: '/v1/link_account_sessions',
    description:
      '<p>To launch the Financial Connections authorization flow, create a <code>Session</code>. The session’s <code>client_secret</code> can be used to launch the flow using Stripe.js.</p>',
    successDescription: 'Successful response.',
  })
  .output(FinancialConnectionsSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LinkAccountSessionsSession = os
  .route({
    method: 'GET',
    path: '/v1/link_account_sessions/{session}',
    description: '<p>Retrieves the details of a Financial Connections <code>Session</code></p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      session: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(FinancialConnectionsSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LinkedAccounts = os
  .route({
    method: 'GET',
    path: '/v1/linked_accounts',
    description: '<p>Returns a list of Financial Connections <code>Account</code> objects.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'account_holder?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'account?': type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
          'customer?': type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        }),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'session?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(FinancialConnectionsAccountSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/financial_connections\/accounts/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LinkedAccountsAccount = os
  .route({
    method: 'GET',
    path: '/v1/linked_accounts/{account}',
    description: '<p>Retrieves the details of an Financial Connections <code>Account</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(FinancialConnectionsAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1LinkedAccountsAccountDisconnect = os
  .route({
    method: 'POST',
    path: '/v1/linked_accounts/{account}/disconnect',
    description:
      '<p>Disables your access to a Financial Connections <code>Account</code>. You will no longer be able to access data associated with the account (e.g. balances, transactions).</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(FinancialConnectionsAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LinkedAccountsAccountOwners = os
  .route({
    method: 'GET',
    path: '/v1/linked_accounts/{account}/owners',
    description: '<p>Lists all owners for a given <code>Account</code></p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      ownership: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(FinancialConnectionsAccountOwnerSchema)
        .array()
        .describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1LinkedAccountsAccountRefresh = os
  .route({
    method: 'POST',
    path: '/v1/linked_accounts/{account}/refresh',
    description:
      '<p>Refreshes the data associated with a Financial Connections <code>Account</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(FinancialConnectionsAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MandatesMandate = os
  .route({
    method: 'GET',
    path: '/v1/mandates/{mandate}',
    description: '<p>Retrieves a Mandate object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      mandate: type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(MandateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentIntents = os
  .route({
    method: 'GET',
    path: '/v1/payment_intents',
    description: '<p>Returns a list of PaymentIntents.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'customer?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(PaymentIntentSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/payment_intents/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentIntents = os
  .route({
    method: 'POST',
    path: '/v1/payment_intents',
    description:
      '<p>Creates a PaymentIntent object.</p>\n\n<p>After the PaymentIntent is created, attach a payment method and <a href="/docs/api/payment_intents/confirm">confirm</a>\nto continue the payment. You can read more about the different payment flows\navailable via the Payment Intents API <a href="/docs/payments/payment-intents">here</a>.</p>\n\n<p>When <code>confirm=true</code> is used during creation, it is equivalent to creating\nand confirming the PaymentIntent in the same call. You may use any parameters\navailable in the <a href="/docs/api/payment_intents/confirm">confirm API</a> when <code>confirm=true</code>\nis supplied.</p>',
    successDescription: 'Successful response.',
  })
  .output(PaymentIntentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentIntentsSearch = os
  .route({
    method: 'GET',
    path: '/v1/payment_intents/search',
    description:
      '<p>Search for PaymentIntents you’ve previously created using Stripe’s <a href="/docs/search#search-query-language">Search Query Language</a>.\nDon’t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      query: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(PaymentIntentSchema).array(),
      has_more: 'boolean',
      'next_page?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      ).or('null'),
      object: type("'search_result'").describe(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
      'total_count?': type('number.integer').describe(
        'The total number of objects that match the query, only accurate up to 10,000.',
      ),
      url: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentIntentsIntent = os
  .route({
    method: 'GET',
    path: '/v1/payment_intents/{intent}',
    description:
      '<p>Retrieves the details of a PaymentIntent that has previously been created. </p>\n\n<p>Client-side retrieval using a publishable key is allowed when the <code>client_secret</code> is provided in the query string. </p>\n\n<p>When retrieved with a publishable key, only a subset of properties will be returned. Please refer to the <a href="#payment_intent_object">payment intent</a> object reference for more details.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      intent: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'client_secret?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(PaymentIntentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentIntentsIntent = os
  .route({
    method: 'POST',
    path: '/v1/payment_intents/{intent}',
    description:
      '<p>Updates properties on a PaymentIntent object without confirming.</p>\n\n<p>Depending on which properties you update, you may need to confirm the\nPaymentIntent again. For example, updating the <code>payment_method</code> will\nalways require you to confirm the PaymentIntent again. If you prefer to\nupdate and confirm at the same time, we recommend updating properties via\nthe <a href="/docs/api/payment_intents/confirm">confirm API</a> instead.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      intent: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PaymentIntentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentIntentsIntentApplyCustomerBalance = os
  .route({
    method: 'POST',
    path: '/v1/payment_intents/{intent}/apply_customer_balance',
    description:
      '<p>Manually reconcile the remaining amount for a customer_balance PaymentIntent.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      intent: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PaymentIntentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentIntentsIntentCancel = os
  .route({
    method: 'POST',
    path: '/v1/payment_intents/{intent}/cancel',
    description:
      '<p>A PaymentIntent object can be canceled when it is in one of these statuses: <code>requires_payment_method</code>, <code>requires_capture</code>, <code>requires_confirmation</code>, <code>requires_action</code> or, <a href="/docs/payments/intents">in rare cases</a>, <code>processing</code>. </p>\n\n<p>Once canceled, no additional charges will be made by the PaymentIntent and any operations on the PaymentIntent will fail with an error. For PaymentIntents with <code>status=’requires_capture’</code>, the remaining <code>amount_capturable</code> will automatically be refunded. </p>\n\n<p>You cannot cancel the PaymentIntent for a Checkout Session. <a href="/docs/api/checkout/sessions/expire">Expire the Checkout Session</a> instead.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      intent: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PaymentIntentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentIntentsIntentCapture = os
  .route({
    method: 'POST',
    path: '/v1/payment_intents/{intent}/capture',
    description:
      '<p>Capture the funds of an existing uncaptured PaymentIntent when its status is <code>requires_capture</code>.</p>\n\n<p>Uncaptured PaymentIntents will be canceled a set number of days after they are created (7 by default).</p>\n\n<p>Learn more about <a href="/docs/payments/capture-later">separate authorization and capture</a>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      intent: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PaymentIntentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentIntentsIntentConfirm = os
  .route({
    method: 'POST',
    path: '/v1/payment_intents/{intent}/confirm',
    description:
      '<p>Confirm that your customer intends to pay with current or provided\npayment method. Upon confirmation, the PaymentIntent will attempt to initiate\na payment.\nIf the selected payment method requires additional authentication steps, the\nPaymentIntent will transition to the <code>requires_action</code> status and\nsuggest additional actions via <code>next_action</code>. If payment fails,\nthe PaymentIntent will transition to the <code>requires_payment_method</code> status. If\npayment succeeds, the PaymentIntent will transition to the <code>succeeded</code>\nstatus (or <code>requires_capture</code>, if <code>capture_method</code> is set to <code>manual</code>).\nIf the <code>confirmation_method</code> is <code>automatic</code>, payment may be attempted\nusing our <a href="/docs/stripe-js/reference#stripe-handle-card-payment">client SDKs</a>\nand the PaymentIntent’s <a href="#payment_intent_object-client_secret">client_secret</a>.\nAfter <code>next_action</code>s are handled by the client, no additional\nconfirmation is required to complete the payment.\nIf the <code>confirmation_method</code> is <code>manual</code>, all payment attempts must be\ninitiated using a secret key.\nIf any actions are required for the payment, the PaymentIntent will\nreturn to the <code>requires_confirmation</code> state\nafter those actions are completed. Your server needs to then\nexplicitly re-confirm the PaymentIntent to initiate the next payment\nattempt. Read the <a href="/docs/payments/payment-intents/web-manual">expanded documentation</a>\nto learn more about manual confirmation.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      intent: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PaymentIntentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentIntentsIntentIncrementAuthorization = os
  .route({
    method: 'POST',
    path: '/v1/payment_intents/{intent}/increment_authorization',
    description:
      '<p>Perform an incremental authorization on an eligible\n<a href="/docs/api/payment_intents/object">PaymentIntent</a>. To be eligible, the\nPaymentIntent’s status must be <code>requires_capture</code> and\n<a href="/docs/api/charges/object#charge_object-payment_method_details-card_present-incremental_authorization_supported">incremental_authorization_supported</a>\nmust be <code>true</code>.</p>\n\n<p>Incremental authorizations attempt to increase the authorized amount on\nyour customer’s card to the new, higher <code>amount</code> provided. As with the\ninitial authorization, incremental authorizations may be declined. A\nsingle PaymentIntent can call this endpoint multiple times to further\nincrease the authorized amount.</p>\n\n<p>If the incremental authorization succeeds, the PaymentIntent object is\nreturned with the updated\n<a href="/docs/api/payment_intents/object#payment_intent_object-amount">amount</a>.\nIf the incremental authorization fails, a\n<a href="/docs/error-codes#card-declined">card_declined</a> error is returned, and no\nfields on the PaymentIntent or Charge are updated. The PaymentIntent\nobject remains capturable for the previously authorized amount.</p>\n\n<p>Each PaymentIntent can have a maximum of 10 incremental authorization attempts, including declines.\nOnce captured, a PaymentIntent can no longer be incremented.</p>\n\n<p>Learn more about <a href="/docs/terminal/features/incremental-authorizations">incremental authorizations</a>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      intent: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PaymentIntentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentIntentsIntentVerifyMicrodeposits = os
  .route({
    method: 'POST',
    path: '/v1/payment_intents/{intent}/verify_microdeposits',
    description: '<p>Verifies microdeposits on a PaymentIntent object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      intent: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PaymentIntentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentLinks = os
  .route({
    method: 'GET',
    path: '/v1/payment_links',
    description: '<p>Returns a list of your payment links.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(PaymentLinkSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/payment_links/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentLinks = os
  .route({
    method: 'POST',
    path: '/v1/payment_links',
    description: '<p>Creates a payment link.</p>',
    successDescription: 'Successful response.',
  })
  .output(PaymentLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentLinksPaymentLink = os
  .route({
    method: 'GET',
    path: '/v1/payment_links/{payment_link}',
    description: '<p>Retrieve a payment link.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      payment_link: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(PaymentLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentLinksPaymentLink = os
  .route({
    method: 'POST',
    path: '/v1/payment_links/{payment_link}',
    description: '<p>Updates a payment link.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      payment_link: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PaymentLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentLinksPaymentLinkLineItems = os
  .route({
    method: 'GET',
    path: '/v1/payment_links/{payment_link}/line_items',
    description:
      '<p>When retrieving a payment link, there is an includable <strong>line_items</strong> property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      payment_link: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(ItemSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentMethods = os
  .route({
    method: 'GET',
    path: '/v1/payment_methods',
    description:
      '<p>Returns a list of PaymentMethods for Treasury flows. If you want to list the PaymentMethods attached to a Customer for payments, you should use the <a href="/docs/api/payment_methods/customer_list">List a Customer’s PaymentMethods</a> API instead.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'customer?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string'),
      'type?': type.enumerated(
        'acss_debit',
        'affirm',
        'afterpay_clearpay',
        'alipay',
        'au_becs_debit',
        'bacs_debit',
        'bancontact',
        'blik',
        'boleto',
        'card',
        'customer_balance',
        'eps',
        'fpx',
        'giropay',
        'grabpay',
        'ideal',
        'klarna',
        'konbini',
        'link',
        'oxxo',
        'p24',
        'paynow',
        'pix',
        'promptpay',
        'sepa_debit',
        'sofort',
        'us_bank_account',
        'wechat_pay',
      ),
    }),
  )
  .output(
    type({
      data: type(PaymentMethodSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/payment_methods/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentMethods = os
  .route({
    method: 'POST',
    path: '/v1/payment_methods',
    description:
      '<p>Creates a PaymentMethod object. Read the <a href="/docs/stripe-js/reference#stripe-create-payment-method">Stripe.js reference</a> to learn how to create PaymentMethods via Stripe.js.</p>\n\n<p>Instead of creating a PaymentMethod directly, we recommend using the <a href="/docs/payments/accept-a-payment">PaymentIntents</a> API to accept a payment immediately or the <a href="/docs/payments/save-and-reuse">SetupIntent</a> API to collect payment method details ahead of a future payment.</p>',
    successDescription: 'Successful response.',
  })
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentMethodsPaymentMethod = os
  .route({
    method: 'GET',
    path: '/v1/payment_methods/{payment_method}',
    description:
      '<p>Retrieves a PaymentMethod object attached to the StripeAccount. To retrieve a payment method attached to a Customer, you should use <a href="/docs/api/payment_methods/customer">Retrieve a Customer’s PaymentMethods</a></p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      payment_method: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentMethodsPaymentMethod = os
  .route({
    method: 'POST',
    path: '/v1/payment_methods/{payment_method}',
    description:
      '<p>Updates a PaymentMethod object. A PaymentMethod must be attached a customer to be updated.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      payment_method: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentMethodsPaymentMethodAttach = os
  .route({
    method: 'POST',
    path: '/v1/payment_methods/{payment_method}/attach',
    description:
      '<p>Attaches a PaymentMethod object to a Customer.</p>\n\n<p>To attach a new PaymentMethod to a customer for future payments, we recommend you use a <a href="/docs/api/setup_intents">SetupIntent</a>\nor a PaymentIntent with <a href="/docs/api/payment_intents/create#create_payment_intent-setup_future_usage">setup_future_usage</a>.\nThese approaches will perform any necessary steps to set up the PaymentMethod for future payments. Using the <code>/v1/payment_methods/:id/attach</code>\nendpoint without first using a SetupIntent or PaymentIntent with <code>setup_future_usage</code> does not optimize the PaymentMethod for\nfuture use, which makes later declines and payment friction more likely.\nSee <a href="/docs/payments/payment-intents#future-usage">Optimizing cards for future payments</a> for more information about setting up\nfuture payments.</p>\n\n<p>To use this PaymentMethod as the default for invoice or subscription payments,\nset <a href="/docs/api/customers/update#update_customer-invoice_settings-default_payment_method"><code>invoice_settings.default_payment_method</code></a>,\non the Customer to the PaymentMethod’s ID.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      payment_method: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PaymentMethodsPaymentMethodDetach = os
  .route({
    method: 'POST',
    path: '/v1/payment_methods/{payment_method}/detach',
    description:
      '<p>Detaches a PaymentMethod object from a Customer. After a PaymentMethod is detached, it can no longer be used for a payment or re-attached to a Customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      payment_method: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Payouts = os
  .route({
    method: 'GET',
    path: '/v1/payouts',
    description:
      '<p>Returns a list of existing payouts sent to third-party bank accounts or that Stripe has sent you. The payouts are returned in sorted order, with the most recently created payouts appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'arrival_date?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'destination?': type('string'),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(PayoutSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/payouts/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Payouts = os
  .route({
    method: 'POST',
    path: '/v1/payouts',
    description:
      '<p>To send funds to your own bank account, you create a new payout object. Your <a href="#balance">Stripe balance</a> must be able to cover the payout amount, or you’ll receive an “Insufficient Funds” error.</p>\n\n<p>If your API key is in test mode, money won’t actually be sent, though everything else will occur as if in live mode.</p>\n\n<p>If you are creating a manual payout on a Stripe account that uses multiple payment source types, you’ll need to specify the source type balance that the payout should draw from. The <a href="#balance_object">balance object</a> details available and pending amounts by source type.</p>',
    successDescription: 'Successful response.',
  })
  .output(PayoutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PayoutsPayout = os
  .route({
    method: 'GET',
    path: '/v1/payouts/{payout}',
    description:
      '<p>Retrieves the details of an existing payout. Supply the unique payout ID from either a payout creation request or the payout list, and Stripe will return the corresponding payout information.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      payout: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(PayoutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PayoutsPayout = os
  .route({
    method: 'POST',
    path: '/v1/payouts/{payout}',
    description:
      '<p>Updates the specified payout by setting the values of the parameters passed. Any parameters not provided will be left unchanged. This request accepts only the metadata as arguments.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      payout: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PayoutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PayoutsPayoutCancel = os
  .route({
    method: 'POST',
    path: '/v1/payouts/{payout}/cancel',
    description:
      '<p>A previously created payout can be canceled if it has not yet been paid out. Funds will be refunded to your available balance. You may not cancel automatic Stripe payouts.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      payout: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PayoutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PayoutsPayoutReverse = os
  .route({
    method: 'POST',
    path: '/v1/payouts/{payout}/reverse',
    description:
      '<p>Reverses a payout by debiting the destination bank account. Only payouts for connected accounts to US bank accounts may be reversed at this time. If the payout is in the <code>pending</code> status, <code>/v1/payouts/:id/cancel</code> should be used instead.</p>\n\n<p>By requesting a reversal via <code>/v1/payouts/:id/reverse</code>, you confirm that the authorized signatory of the selected bank account has authorized the debit on the bank account and that no other authorization is required.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      payout: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PayoutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Plans = os
  .route({
    method: 'GET',
    path: '/v1/plans',
    description: '<p>Returns a list of your plans.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'product?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(PlanSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/plans/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Plans = os
  .route({
    method: 'POST',
    path: '/v1/plans',
    description:
      '<p>You can now model subscriptions more flexibly using the <a href="#prices">Prices API</a>. It replaces the Plans API and is backwards compatible to simplify your migration.</p>',
    successDescription: 'Successful response.',
  })
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PlansPlan = os
  .route({
    method: 'GET',
    path: '/v1/plans/{plan}',
    description: '<p>Retrieves the plan with the given ID.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      plan: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PlansPlan = os
  .route({
    method: 'POST',
    path: '/v1/plans/{plan}',
    description:
      '<p>Updates the specified plan by setting the values of the parameters passed. Any parameters not provided are left unchanged. By design, you cannot change a plan’s ID, amount, currency, or billing cycle.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      plan: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1PlansPlan = os
  .route({
    method: 'DELETE',
    path: '/v1/plans/{plan}',
    description:
      '<p>Deleting plans means new subscribers can’t be added. Existing subscribers aren’t affected.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      plan: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedPlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Prices = os
  .route({
    method: 'GET',
    path: '/v1/prices',
    description: '<p>Returns a list of your prices.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'currency?': type('string'),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lookup_keys?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'product?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'recurring?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'interval?': "'day' | 'month' | 'week' | 'year'",
          'usage_type?': "'licensed' | 'metered'",
        }),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'type?': type("'one_time' | 'recurring'"),
    }),
  )
  .output(
    type({
      data: type(PriceSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/prices/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Prices = os
  .route({
    method: 'POST',
    path: '/v1/prices',
    description:
      '<p>Creates a new price for an existing product. The price can be recurring or one-time.</p>',
    successDescription: 'Successful response.',
  })
  .output(PriceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PricesSearch = os
  .route({
    method: 'GET',
    path: '/v1/prices/search',
    description:
      '<p>Search for prices you’ve previously created using Stripe’s <a href="/docs/search#search-query-language">Search Query Language</a>.\nDon’t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      query: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(PriceSchema).array(),
      has_more: 'boolean',
      'next_page?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      ).or('null'),
      object: type("'search_result'").describe(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
      'total_count?': type('number.integer').describe(
        'The total number of objects that match the query, only accurate up to 10,000.',
      ),
      url: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PricesPrice = os
  .route({
    method: 'GET',
    path: '/v1/prices/{price}',
    description: '<p>Retrieves the price with the given ID.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      price: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(PriceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PricesPrice = os
  .route({
    method: 'POST',
    path: '/v1/prices/{price}',
    description:
      '<p>Updates the specified price by setting the values of the parameters passed. Any parameters not provided are left unchanged.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      price: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PriceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Products = os
  .route({
    method: 'GET',
    path: '/v1/products',
    description:
      '<p>Returns a list of your products. The products are returned sorted by creation date, with the most recently created products appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'shippable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'url?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(ProductSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/products/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Products = os
  .route({
    method: 'POST',
    path: '/v1/products',
    description: '<p>Creates a new product object.</p>',
    successDescription: 'Successful response.',
  })
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsSearch = os
  .route({
    method: 'GET',
    path: '/v1/products/search',
    description:
      '<p>Search for products you’ve previously created using Stripe’s <a href="/docs/search#search-query-language">Search Query Language</a>.\nDon’t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      query: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(ProductSchema).array(),
      has_more: 'boolean',
      'next_page?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      ).or('null'),
      object: type("'search_result'").describe(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
      'total_count?': type('number.integer').describe(
        'The total number of objects that match the query, only accurate up to 10,000.',
      ),
      url: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProductsId = os
  .route({
    method: 'GET',
    path: '/v1/products/{id}',
    description:
      '<p>Retrieves the details of an existing product. Supply the unique product ID from either a product creation request or the product list, and Stripe will return the corresponding product information.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProductsId = os
  .route({
    method: 'POST',
    path: '/v1/products/{id}',
    description:
      '<p>Updates the specific product by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(ProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProductsId = os
  .route({
    method: 'DELETE',
    path: '/v1/products/{id}',
    description:
      '<p>Delete a product. Deleting a product is only possible if it has no prices associated with it. Additionally, deleting a product with <code>type=good</code> is only possible if it has no SKUs associated with it.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedProductSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PromotionCodes = os
  .route({
    method: 'GET',
    path: '/v1/promotion_codes',
    description: '<p>Returns a list of your promotion codes.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'code?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'coupon?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'customer?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(PromotionCodeSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/promotion_codes/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PromotionCodes = os
  .route({
    method: 'POST',
    path: '/v1/promotion_codes',
    description:
      '<p>A promotion code points to a coupon. You can optionally restrict the code to a specific customer, redemption limit, and expiration date.</p>',
    successDescription: 'Successful response.',
  })
  .output(PromotionCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PromotionCodesPromotionCode = os
  .route({
    method: 'GET',
    path: '/v1/promotion_codes/{promotion_code}',
    description:
      '<p>Retrieves the promotion code with the given ID. In order to retrieve a promotion code by the customer-facing <code>code</code> use <a href="/docs/api/promotion_codes/list">list</a> with the desired <code>code</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      promotion_code: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(PromotionCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PromotionCodesPromotionCode = os
  .route({
    method: 'POST',
    path: '/v1/promotion_codes/{promotion_code}',
    description:
      '<p>Updates the specified promotion code by setting the values of the parameters passed. Most fields are, by design, not editable.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      promotion_code: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(PromotionCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Quotes = os
  .route({
    method: 'GET',
    path: '/v1/quotes',
    description: '<p>Returns a list of your quotes.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'customer?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type("'accepted' | 'canceled' | 'draft' | 'open'"),
      'test_clock?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(QuoteSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/quotes/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Quotes = os
  .route({
    method: 'POST',
    path: '/v1/quotes',
    description:
      '<p>A quote models prices and services for a customer. Default options for <code>header</code>, <code>description</code>, <code>footer</code>, and <code>expires_at</code> can be set in the dashboard via the <a href="https://dashboard.stripe.com/settings/billing/quote">quote template</a>.</p>',
    successDescription: 'Successful response.',
  })
  .output(QuoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1QuotesQuote = os
  .route({
    method: 'GET',
    path: '/v1/quotes/{quote}',
    description: '<p>Retrieves the quote with the given ID.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      quote: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(QuoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1QuotesQuote = os
  .route({
    method: 'POST',
    path: '/v1/quotes/{quote}',
    description: '<p>A quote models prices and services for a customer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      quote: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(QuoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1QuotesQuoteAccept = os
  .route({
    method: 'POST',
    path: '/v1/quotes/{quote}/accept',
    description: '<p>Accepts the specified quote.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      quote: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(QuoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1QuotesQuoteCancel = os
  .route({
    method: 'POST',
    path: '/v1/quotes/{quote}/cancel',
    description: '<p>Cancels the quote.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      quote: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(QuoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1QuotesQuoteComputedUpfrontLineItems = os
  .route({
    method: 'GET',
    path: '/v1/quotes/{quote}/computed_upfront_line_items',
    description:
      '<p>When retrieving a quote, there is an includable <a href="https://stripe.com/docs/api/quotes/object#quote_object-computed-upfront-line_items"><strong>computed.upfront.line_items</strong></a> property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of upfront line items.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      quote: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(ItemSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1QuotesQuoteFinalize = os
  .route({
    method: 'POST',
    path: '/v1/quotes/{quote}/finalize',
    description: '<p>Finalizes the quote.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      quote: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(QuoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1QuotesQuoteLineItems = os
  .route({
    method: 'GET',
    path: '/v1/quotes/{quote}/line_items',
    description:
      '<p>When retrieving a quote, there is an includable <strong>line_items</strong> property containing the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      quote: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(ItemSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1QuotesQuotePdf = os
  .route({
    method: 'GET',
    path: '/v1/quotes/{quote}/pdf',
    description: '<p>Download the PDF for a finalized quote</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      quote: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RadarEarlyFraudWarnings = os
  .route({
    method: 'GET',
    path: '/v1/radar/early_fraud_warnings',
    description: '<p>Returns a list of early fraud warnings.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'charge?': type('string'),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'payment_intent?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(RadarEarlyFraudWarningSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/radar\/early_fraud_warnings/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RadarEarlyFraudWarningsEarlyFraudWarning = os
  .route({
    method: 'GET',
    path: '/v1/radar/early_fraud_warnings/{early_fraud_warning}',
    description:
      '<p>Retrieves the details of an early fraud warning that has previously been created. </p>\n\n<p>Please refer to the <a href="#early_fraud_warning_object">early fraud warning</a> object reference for more details.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      early_fraud_warning: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(RadarEarlyFraudWarningSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RadarValueListItems = os
  .route({
    method: 'GET',
    path: '/v1/radar/value_list_items',
    description:
      '<p>Returns a list of <code>ValueListItem</code> objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'value?': type('string').narrow(
        (data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'),
      ),
      value_list: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(RadarValueListItemSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/radar\/value_list_items/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RadarValueListItems = os
  .route({
    method: 'POST',
    path: '/v1/radar/value_list_items',
    description:
      '<p>Creates a new <code>ValueListItem</code> object, which is added to the specified parent value list.</p>',
    successDescription: 'Successful response.',
  })
  .output(RadarValueListItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RadarValueListItemsItem = os
  .route({
    method: 'GET',
    path: '/v1/radar/value_list_items/{item}',
    description: '<p>Retrieves a <code>ValueListItem</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      item: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(RadarValueListItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1RadarValueListItemsItem = os
  .route({
    method: 'DELETE',
    path: '/v1/radar/value_list_items/{item}',
    description:
      '<p>Deletes a <code>ValueListItem</code> object, removing it from its parent value list.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      item: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedRadarValueListItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RadarValueLists = os
  .route({
    method: 'GET',
    path: '/v1/radar/value_lists',
    description:
      '<p>Returns a list of <code>ValueList</code> objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'alias?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'contains?': type('string').narrow(
        (data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'),
      ),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(RadarValueListSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/radar\/value_lists/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RadarValueLists = os
  .route({
    method: 'POST',
    path: '/v1/radar/value_lists',
    description:
      '<p>Creates a new <code>ValueList</code> object, which can then be referenced in rules.</p>',
    successDescription: 'Successful response.',
  })
  .output(RadarValueListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RadarValueListsValueList = os
  .route({
    method: 'GET',
    path: '/v1/radar/value_lists/{value_list}',
    description: '<p>Retrieves a <code>ValueList</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      value_list: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(RadarValueListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RadarValueListsValueList = os
  .route({
    method: 'POST',
    path: '/v1/radar/value_lists/{value_list}',
    description:
      '<p>Updates a <code>ValueList</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged. Note that <code>item_type</code> is immutable.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      value_list: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(RadarValueListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1RadarValueListsValueList = os
  .route({
    method: 'DELETE',
    path: '/v1/radar/value_lists/{value_list}',
    description:
      '<p>Deletes a <code>ValueList</code> object, also deleting any items contained within the value list. To be deleted, a value list must not be referenced in any rules.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      value_list: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedRadarValueListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Refunds = os
  .route({
    method: 'GET',
    path: '/v1/refunds',
    description:
      '<p>Returns a list of all refunds you’ve previously created. The refunds are returned in sorted order, with the most recent refunds appearing first. For convenience, the 10 most recent refunds are always available by default on the charge object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'charge?': type('string'),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'payment_intent?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string'),
    }),
  )
  .output(
    type({
      data: type(RefundSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/refunds/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Refunds = os
  .route({
    method: 'POST',
    path: '/v1/refunds',
    description: '<p>Create a refund.</p>',
    successDescription: 'Successful response.',
  })
  .output(RefundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RefundsRefund = os
  .route({
    method: 'GET',
    path: '/v1/refunds/{refund}',
    description: '<p>Retrieves the details of an existing refund.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      refund: type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(RefundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RefundsRefund = os
  .route({
    method: 'POST',
    path: '/v1/refunds/{refund}',
    description:
      '<p>Updates the specified refund by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>\n\n<p>This request only accepts <code>metadata</code> as an argument.</p>',
    successDescription: 'Successful response.',
  })
  .input(type({ refund: type('string') }))
  .output(RefundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RefundsRefundCancel = os
  .route({
    method: 'POST',
    path: '/v1/refunds/{refund}/cancel',
    description:
      '<p>Cancels a refund with a status of <code>requires_action</code>.</p>\n\n<p>Refunds in other states cannot be canceled, and only refunds for payment methods that require customer action will enter the <code>requires_action</code> state.</p>',
    successDescription: 'Successful response.',
  })
  .input(type({ refund: type('string') }))
  .output(RefundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReportingReportRuns = os
  .route({
    method: 'GET',
    path: '/v1/reporting/report_runs',
    description: '<p>Returns a list of Report Runs, with the most recent appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(ReportingReportRunSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/reporting\/report_runs/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ReportingReportRuns = os
  .route({
    method: 'POST',
    path: '/v1/reporting/report_runs',
    description:
      '<p>Creates a new object and begin running the report. (Certain report types require a <a href="https://stripe.com/docs/keys#test-live-modes">live-mode API key</a>.)</p>',
    successDescription: 'Successful response.',
  })
  .output(ReportingReportRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReportingReportRunsReportRun = os
  .route({
    method: 'GET',
    path: '/v1/reporting/report_runs/{report_run}',
    description: '<p>Retrieves the details of an existing Report Run.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      report_run: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(ReportingReportRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReportingReportTypes = os
  .route({
    method: 'GET',
    path: '/v1/reporting/report_types',
    description: '<p>Returns a full list of Report Types.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(
    type({
      data: type(ReportingReportTypeSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReportingReportTypesReportType = os
  .route({
    method: 'GET',
    path: '/v1/reporting/report_types/{report_type}',
    description:
      '<p>Retrieves the details of a Report Type. (Certain report types require a <a href="https://stripe.com/docs/keys#test-live-modes">live-mode API key</a>.)</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      report_type: type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(ReportingReportTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Reviews = os
  .route({
    method: 'GET',
    path: '/v1/reviews',
    description:
      '<p>Returns a list of <code>Review</code> objects that have <code>open</code> set to <code>true</code>. The objects are sorted in descending order by creation date, with the most recently created object appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(ReviewSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReviewsReview = os
  .route({
    method: 'GET',
    path: '/v1/reviews/{review}',
    description: '<p>Retrieves a <code>Review</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      review: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(ReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ReviewsReviewApprove = os
  .route({
    method: 'POST',
    path: '/v1/reviews/{review}/approve',
    description:
      '<p>Approves a <code>Review</code> object, closing it and removing it from the list of reviews.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      review: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(ReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SetupAttempts = os
  .route({
    method: 'GET',
    path: '/v1/setup_attempts',
    description: '<p>Returns a list of SetupAttempts associated with a provided SetupIntent.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      setup_intent: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(SetupAttemptSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/setup_attempts/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SetupIntents = os
  .route({
    method: 'GET',
    path: '/v1/setup_intents',
    description: '<p>Returns a list of SetupIntents.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'attach_to_self?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'customer?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'payment_method?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(SetupIntentSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/setup_intents/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SetupIntents = os
  .route({
    method: 'POST',
    path: '/v1/setup_intents',
    description:
      '<p>Creates a SetupIntent object.</p>\n\n<p>After the SetupIntent is created, attach a payment method and <a href="/docs/api/setup_intents/confirm">confirm</a>\nto collect any required permissions to charge the payment method later.</p>',
    successDescription: 'Successful response.',
  })
  .output(SetupIntentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SetupIntentsIntent = os
  .route({
    method: 'GET',
    path: '/v1/setup_intents/{intent}',
    description:
      '<p>Retrieves the details of a SetupIntent that has previously been created. </p>\n\n<p>Client-side retrieval using a publishable key is allowed when the <code>client_secret</code> is provided in the query string. </p>\n\n<p>When retrieved with a publishable key, only a subset of properties will be returned. Please refer to the <a href="#setup_intent_object">SetupIntent</a> object reference for more details.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      intent: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'client_secret?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(SetupIntentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SetupIntentsIntent = os
  .route({
    method: 'POST',
    path: '/v1/setup_intents/{intent}',
    description: '<p>Updates a SetupIntent object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      intent: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(SetupIntentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SetupIntentsIntentCancel = os
  .route({
    method: 'POST',
    path: '/v1/setup_intents/{intent}/cancel',
    description:
      '<p>A SetupIntent object can be canceled when it is in one of these statuses: <code>requires_payment_method</code>, <code>requires_confirmation</code>, or <code>requires_action</code>. </p>\n\n<p>Once canceled, setup is abandoned and any operations on the SetupIntent will fail with an error.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      intent: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(SetupIntentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SetupIntentsIntentConfirm = os
  .route({
    method: 'POST',
    path: '/v1/setup_intents/{intent}/confirm',
    description:
      '<p>Confirm that your customer intends to set up the current or\nprovided payment method. For example, you would confirm a SetupIntent\nwhen a customer hits the “Save” button on a payment method management\npage on your website.</p>\n\n<p>If the selected payment method does not require any additional\nsteps from the customer, the SetupIntent will transition to the\n<code>succeeded</code> status.</p>\n\n<p>Otherwise, it will transition to the <code>requires_action</code> status and\nsuggest additional actions via <code>next_action</code>. If setup fails,\nthe SetupIntent will transition to the\n<code>requires_payment_method</code> status.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      intent: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(SetupIntentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SetupIntentsIntentVerifyMicrodeposits = os
  .route({
    method: 'POST',
    path: '/v1/setup_intents/{intent}/verify_microdeposits',
    description: '<p>Verifies microdeposits on a SetupIntent object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      intent: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(SetupIntentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ShippingRates = os
  .route({
    method: 'GET',
    path: '/v1/shipping_rates',
    description: '<p>Returns a list of your shipping rates.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'currency?': type('string'),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(ShippingRateSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/shipping_rates/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ShippingRates = os
  .route({
    method: 'POST',
    path: '/v1/shipping_rates',
    description: '<p>Creates a new shipping rate object.</p>',
    successDescription: 'Successful response.',
  })
  .output(ShippingRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ShippingRatesShippingRateToken = os
  .route({
    method: 'GET',
    path: '/v1/shipping_rates/{shipping_rate_token}',
    description: '<p>Returns the shipping rate object with the given ID.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      shipping_rate_token: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(ShippingRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ShippingRatesShippingRateToken = os
  .route({
    method: 'POST',
    path: '/v1/shipping_rates/{shipping_rate_token}',
    description: '<p>Updates an existing shipping rate object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      shipping_rate_token: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(ShippingRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SigmaScheduledQueryRuns = os
  .route({
    method: 'GET',
    path: '/v1/sigma/scheduled_query_runs',
    description: '<p>Returns a list of scheduled query runs.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(ScheduledQueryRunSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/sigma\/scheduled_query_runs/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SigmaScheduledQueryRunsScheduledQueryRun = os
  .route({
    method: 'GET',
    path: '/v1/sigma/scheduled_query_runs/{scheduled_query_run}',
    description: '<p>Retrieves the details of an scheduled query run.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      scheduled_query_run: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(ScheduledQueryRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Sources = os
  .route({
    method: 'POST',
    path: '/v1/sources',
    description: '<p>Creates a new source object.</p>',
    successDescription: 'Successful response.',
  })
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SourcesSource = os
  .route({
    method: 'GET',
    path: '/v1/sources/{source}',
    description:
      '<p>Retrieves an existing source object. Supply the unique source ID from a source creation request and Stripe will return the corresponding up-to-date source object information.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      source: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'client_secret?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesSource = os
  .route({
    method: 'POST',
    path: '/v1/sources/{source}',
    description:
      '<p>Updates the specified source by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>\n\n<p>This request accepts the <code>metadata</code> and <code>owner</code> as arguments. It is also possible to update type specific information for selected payment methods. Please refer to our <a href="/docs/sources">payment method guides</a> for more detail.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      source: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SourcesSourceMandateNotificationsMandateNotification = os
  .route({
    method: 'GET',
    path: '/v1/sources/{source}/mandate_notifications/{mandate_notification}',
    description: '<p>Retrieves a new Source MandateNotification.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      mandate_notification: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      source: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(SourceMandateNotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SourcesSourceSourceTransactions = os
  .route({
    method: 'GET',
    path: '/v1/sources/{source}/source_transactions',
    description: '<p>List source transactions for a given source.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      source: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(SourceTransactionSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SourcesSourceSourceTransactionsSourceTransaction = os
  .route({
    method: 'GET',
    path: '/v1/sources/{source}/source_transactions/{source_transaction}',
    description:
      '<p>Retrieve an existing source transaction object. Supply the unique source ID from a source creation request and the source transaction ID and Stripe will return the corresponding up-to-date source object information.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      source: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      source_transaction: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(SourceTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesSourceVerify = os
  .route({
    method: 'POST',
    path: '/v1/sources/{source}/verify',
    description: '<p>Verify a given source.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      source: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SubscriptionItems = os
  .route({
    method: 'GET',
    path: '/v1/subscription_items',
    description: '<p>Returns a list of your subscription items for a given subscription.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'ending_before?': type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string'),
      subscription: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(SubscriptionItemSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/subscription_items/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionItems = os
  .route({
    method: 'POST',
    path: '/v1/subscription_items',
    description:
      '<p>Adds a new item to an existing subscription. No existing items will be changed or replaced.</p>',
    successDescription: 'Successful response.',
  })
  .output(SubscriptionItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SubscriptionItemsItem = os
  .route({
    method: 'GET',
    path: '/v1/subscription_items/{item}',
    description: '<p>Retrieves the subscription item with the given ID.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      item: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(SubscriptionItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionItemsItem = os
  .route({
    method: 'POST',
    path: '/v1/subscription_items/{item}',
    description: '<p>Updates the plan or quantity of an item on a current subscription.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      item: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(SubscriptionItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SubscriptionItemsItem = os
  .route({
    method: 'DELETE',
    path: '/v1/subscription_items/{item}',
    description:
      '<p>Deletes an item from the subscription. Removing a subscription item from a subscription will not cancel the subscription.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      item: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedSubscriptionItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SubscriptionItemsSubscriptionItemUsageRecordSummaries = os
  .route({
    method: 'GET',
    path: '/v1/subscription_items/{subscription_item}/usage_record_summaries',
    description:
      '<p>For the specified subscription item, returns a list of summary objects. Each object in the list provides usage information that’s been summarized from multiple usage records and over a subscription billing period (e.g., 15 usage records in the month of September).</p>\n\n<p>The list is sorted in reverse-chronological order (newest first). The first list item represents the most current usage period that hasn’t ended yet. Since new usage records can still be added, the returned summary information for the subscription item’s ID should be seen as unstable until the subscription billing period ends.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      subscription_item: type('string'),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(UsageRecordSummarySchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionItemsSubscriptionItemUsageRecords = os
  .route({
    method: 'POST',
    path: '/v1/subscription_items/{subscription_item}/usage_records',
    description:
      '<p>Creates a usage record for a specified subscription item and date, and fills it with a quantity.</p>\n\n<p>Usage records provide <code>quantity</code> information that Stripe uses to track how much a customer is using your service. With usage information and the pricing model set up by the <a href="https://stripe.com/docs/billing/subscriptions/metered-billing">metered billing</a> plan, Stripe helps you send accurate invoices to your customers.</p>\n\n<p>The default calculation for usage is to add up all the <code>quantity</code> values of the usage records within a billing period. You can change this default behavior with the billing plan’s <code>aggregate_usage</code> <a href="/docs/api/plans/create#create_plan-aggregate_usage">parameter</a>. When there is more than one usage record with the same timestamp, Stripe adds the <code>quantity</code> values together. In most cases, this is the desired resolution, however, you can change this behavior with the <code>action</code> parameter.</p>\n\n<p>The default pricing model for metered billing is <a href="/docs/api/plans/object#plan_object-billing_scheme">per-unit pricing</a>. For finer granularity, you can configure metered billing to have a <a href="https://stripe.com/docs/billing/subscriptions/tiers">tiered pricing</a> model.</p>',
    successDescription: 'Successful response.',
  })
  .input(type({ subscription_item: type('string') }))
  .output(UsageRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SubscriptionSchedules = os
  .route({
    method: 'GET',
    path: '/v1/subscription_schedules',
    description: '<p>Retrieves the list of your subscription schedules.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'canceled_at?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'completed_at?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'customer?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'released_at?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'scheduled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(SubscriptionScheduleSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/subscription_schedules/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionSchedules = os
  .route({
    method: 'POST',
    path: '/v1/subscription_schedules',
    description:
      '<p>Creates a new subscription schedule object. Each customer can have up to 500 active or scheduled subscriptions.</p>',
    successDescription: 'Successful response.',
  })
  .output(SubscriptionScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SubscriptionSchedulesSchedule = os
  .route({
    method: 'GET',
    path: '/v1/subscription_schedules/{schedule}',
    description:
      '<p>Retrieves the details of an existing subscription schedule. You only need to supply the unique subscription schedule identifier that was returned upon subscription schedule creation.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      schedule: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(SubscriptionScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionSchedulesSchedule = os
  .route({
    method: 'POST',
    path: '/v1/subscription_schedules/{schedule}',
    description: '<p>Updates an existing subscription schedule.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      schedule: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(SubscriptionScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionSchedulesScheduleCancel = os
  .route({
    method: 'POST',
    path: '/v1/subscription_schedules/{schedule}/cancel',
    description:
      '<p>Cancels a subscription schedule and its associated subscription immediately (if the subscription schedule has an active subscription). A subscription schedule can only be canceled if its status is <code>not_started</code> or <code>active</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      schedule: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(SubscriptionScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionSchedulesScheduleRelease = os
  .route({
    method: 'POST',
    path: '/v1/subscription_schedules/{schedule}/release',
    description:
      '<p>Releases the subscription schedule immediately, which will stop scheduling of its phases, but leave any existing subscription in place. A schedule can only be released if its status is <code>not_started</code> or <code>active</code>. If the subscription schedule is currently associated with a subscription, releasing it will remove its <code>subscription</code> property and set the subscription’s ID to the <code>released_subscription</code> property.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      schedule: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(SubscriptionScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Subscriptions = os
  .route({
    method: 'GET',
    path: '/v1/subscriptions',
    description:
      '<p>By default, returns a list of subscriptions that have not been canceled. In order to list canceled subscriptions, specify <code>status=canceled</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'collection_method?': type("'charge_automatically' | 'send_invoice'"),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'current_period_end?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'current_period_start?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'customer?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'price?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type(
        "'active' | 'all' | 'canceled' | 'ended' | 'incomplete' | 'incomplete_expired' | 'past_due' | 'paused' | 'trialing' | 'unpaid'",
      ),
      'test_clock?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(SubscriptionSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/subscriptions/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Subscriptions = os
  .route({
    method: 'POST',
    path: '/v1/subscriptions',
    description:
      '<p>Creates a new subscription on an existing customer. Each customer can have up to 500 active or scheduled subscriptions.</p>\n\n<p>When you create a subscription with <code>collection_method=charge_automatically</code>, the first invoice is finalized as part of the request.\nThe <code>payment_behavior</code> parameter determines the exact behavior of the initial payment.</p>\n\n<p>To start subscriptions where the first invoice always begins in a <code>draft</code> status, use <a href="/docs/billing/subscriptions/subscription-schedules#managing">subscription schedules</a> instead.\nSchedules provide the flexibility to model more complex billing configurations that change over time.</p>',
    successDescription: 'Successful response.',
  })
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SubscriptionsSearch = os
  .route({
    method: 'GET',
    path: '/v1/subscriptions/search',
    description:
      '<p>Search for subscriptions you’ve previously created using Stripe’s <a href="/docs/search#search-query-language">Search Query Language</a>.\nDon’t use search in read-after-write flows where strict consistency is necessary. Under normal operating\nconditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up\nto an hour behind during outages. Search functionality is not available to merchants in India.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      query: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(SubscriptionSchema).array(),
      has_more: 'boolean',
      'next_page?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
        ),
      ).or('null'),
      object: type("'search_result'").describe(
        "String representing the object's type. Objects of the same type share the same value.",
      ),
      'total_count?': type('number.integer').describe(
        'The total number of objects that match the query, only accurate up to 10,000.',
      ),
      url: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SubscriptionsSubscriptionExposedId = os
  .route({
    method: 'GET',
    path: '/v1/subscriptions/{subscription_exposed_id}',
    description: '<p>Retrieves the subscription with the given ID.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      subscription_exposed_id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsSubscriptionExposedId = os
  .route({
    method: 'POST',
    path: '/v1/subscriptions/{subscription_exposed_id}',
    description:
      '<p>Updates an existing subscription on a customer to match the specified parameters. When changing plans or quantities, we will optionally prorate the price we charge next month to make up for any price changes. To preview how the proration will be calculated, use the <a href="#upcoming_invoice">upcoming invoice</a> endpoint.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      subscription_exposed_id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SubscriptionsSubscriptionExposedId = os
  .route({
    method: 'DELETE',
    path: '/v1/subscriptions/{subscription_exposed_id}',
    description:
      '<p>Cancels a customer’s subscription immediately. The customer will not be charged again for the subscription.</p>\n\n<p>Note, however, that any pending invoice items that you’ve created will still be charged for at the end of the period, unless manually <a href="#delete_invoiceitem">deleted</a>. If you’ve set the subscription to cancel at the end of the period, any pending prorations will also be left in place and collected at the end of the period. But if the subscription is set to cancel immediately, pending prorations will be removed.</p>\n\n<p>By default, upon subscription cancellation, Stripe will stop automatic collection of all finalized invoices for the customer. This is intended to prevent unexpected payment attempts after the customer has canceled a subscription. However, you can resume automatic collection of the invoices manually after subscription cancellation to have us proceed. Or, you could check for unpaid invoices before allowing the customer to cancel the subscription at all.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      subscription_exposed_id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SubscriptionsSubscriptionExposedIdDiscount = os
  .route({
    method: 'DELETE',
    path: '/v1/subscriptions/{subscription_exposed_id}/discount',
    description: '<p>Removes the currently applied discount on a subscription.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      subscription_exposed_id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedDiscountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SubscriptionsSubscriptionResume = os
  .route({
    method: 'POST',
    path: '/v1/subscriptions/{subscription}/resume',
    description:
      '<p>Initiates resumption of a paused subscription, optionally resetting the billing cycle anchor and creating prorations. If a resumption invoice is generated, it must be paid or marked uncollectible before the subscription will be unpaused. If payment succeeds the subscription will become <code>active</code>, and if payment fails the subscription will be <code>past_due</code>. The resumption invoice will void automatically if not paid by the expiration date.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      subscription: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(SubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TaxCodes = os
  .route({
    method: 'GET',
    path: '/v1/tax_codes',
    description:
      '<p>A list of <a href="https://stripe.com/docs/tax/tax-categories">all tax codes available</a> to add to Products in order to allow specific tax calculations.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'ending_before?': type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string'),
    }),
  )
  .output(
    type({
      data: type(TaxCodeSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TaxCodesId = os
  .route({
    method: 'GET',
    path: '/v1/tax_codes/{id}',
    description:
      '<p>Retrieves the details of an existing tax code. Supply the unique tax code ID and Stripe will return the corresponding tax code information.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TaxCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TaxRates = os
  .route({
    method: 'GET',
    path: '/v1/tax_rates',
    description:
      '<p>Returns a list of your tax rates. Tax rates are returned sorted by creation date, with the most recently created tax rates appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'inclusive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(TaxRateSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/tax_rates/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TaxRates = os
  .route({
    method: 'POST',
    path: '/v1/tax_rates',
    description: '<p>Creates a new tax rate.</p>',
    successDescription: 'Successful response.',
  })
  .output(TaxRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TaxRatesTaxRate = os
  .route({
    method: 'GET',
    path: '/v1/tax_rates/{tax_rate}',
    description: '<p>Retrieves a tax rate with the given ID</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      tax_rate: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TaxRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TaxRatesTaxRate = os
  .route({
    method: 'POST',
    path: '/v1/tax_rates/{tax_rate}',
    description: '<p>Updates an existing tax rate.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      tax_rate: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TaxRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TerminalConfigurations = os
  .route({
    method: 'GET',
    path: '/v1/terminal/configurations',
    description: '<p>Returns a list of <code>Configuration</code> objects.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'is_account_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(TerminalConfigurationSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/terminal\/configurations/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TerminalConfigurations = os
  .route({
    method: 'POST',
    path: '/v1/terminal/configurations',
    description: '<p>Creates a new <code>Configuration</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .output(TerminalConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TerminalConfigurationsConfiguration = os
  .route({
    method: 'GET',
    path: '/v1/terminal/configurations/{configuration}',
    description: '<p>Retrieves a <code>Configuration</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      configuration: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(type(TerminalConfigurationSchema).or(DeletedTerminalConfigurationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TerminalConfigurationsConfiguration = os
  .route({
    method: 'POST',
    path: '/v1/terminal/configurations/{configuration}',
    description: '<p>Updates a new <code>Configuration</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      configuration: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(type(TerminalConfigurationSchema).or(DeletedTerminalConfigurationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TerminalConfigurationsConfiguration = os
  .route({
    method: 'DELETE',
    path: '/v1/terminal/configurations/{configuration}',
    description: '<p>Deletes a <code>Configuration</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      configuration: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedTerminalConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TerminalConnectionTokens = os
  .route({
    method: 'POST',
    path: '/v1/terminal/connection_tokens',
    description:
      '<p>To connect to a reader the Stripe Terminal SDK needs to retrieve a short-lived connection token from Stripe, proxied through your server. On your backend, add an endpoint that creates and returns a connection token.</p>',
    successDescription: 'Successful response.',
  })
  .output(TerminalConnectionTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TerminalLocations = os
  .route({
    method: 'GET',
    path: '/v1/terminal/locations',
    description: '<p>Returns a list of <code>Location</code> objects.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(TerminalLocationSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/terminal\/locations/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TerminalLocations = os
  .route({
    method: 'POST',
    path: '/v1/terminal/locations',
    description:
      '<p>Creates a new <code>Location</code> object.\nFor further details, including which address fields are required in each country, see the <a href="/docs/terminal/fleet/locations">Manage locations</a> guide.</p>',
    successDescription: 'Successful response.',
  })
  .output(TerminalLocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TerminalLocationsLocation = os
  .route({
    method: 'GET',
    path: '/v1/terminal/locations/{location}',
    description: '<p>Retrieves a <code>Location</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      location: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(type(TerminalLocationSchema).or(DeletedTerminalLocationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TerminalLocationsLocation = os
  .route({
    method: 'POST',
    path: '/v1/terminal/locations/{location}',
    description:
      '<p>Updates a <code>Location</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      location: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(type(TerminalLocationSchema).or(DeletedTerminalLocationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TerminalLocationsLocation = os
  .route({
    method: 'DELETE',
    path: '/v1/terminal/locations/{location}',
    description: '<p>Deletes a <code>Location</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      location: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedTerminalLocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TerminalReaders = os
  .route({
    method: 'GET',
    path: '/v1/terminal/readers',
    description: '<p>Returns a list of <code>Reader</code> objects.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'device_type?': type(
        "'bbpos_chipper2x' | 'bbpos_wisepad3' | 'bbpos_wisepos_e' | 'simulated_wisepos_e' | 'stripe_m2' | 'verifone_P400'",
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'location?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type("'offline' | 'online'"),
    }),
  )
  .output(
    type({
      data: type(TerminalReaderSchema).array().describe('A list of readers'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TerminalReaders = os
  .route({
    method: 'POST',
    path: '/v1/terminal/readers',
    description: '<p>Creates a new <code>Reader</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .output(TerminalReaderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TerminalReadersReader = os
  .route({
    method: 'GET',
    path: '/v1/terminal/readers/{reader}',
    description: '<p>Retrieves a <code>Reader</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      reader: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(type(TerminalReaderSchema).or(DeletedTerminalReaderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TerminalReadersReader = os
  .route({
    method: 'POST',
    path: '/v1/terminal/readers/{reader}',
    description:
      '<p>Updates a <code>Reader</code> object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      reader: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(type(TerminalReaderSchema).or(DeletedTerminalReaderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TerminalReadersReader = os
  .route({
    method: 'DELETE',
    path: '/v1/terminal/readers/{reader}',
    description: '<p>Deletes a <code>Reader</code> object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      reader: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedTerminalReaderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TerminalReadersReaderCancelAction = os
  .route({
    method: 'POST',
    path: '/v1/terminal/readers/{reader}/cancel_action',
    description: '<p>Cancels the current reader action.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      reader: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TerminalReaderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TerminalReadersReaderProcessPaymentIntent = os
  .route({
    method: 'POST',
    path: '/v1/terminal/readers/{reader}/process_payment_intent',
    description: '<p>Initiates a payment flow on a Reader.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      reader: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TerminalReaderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TerminalReadersReaderProcessSetupIntent = os
  .route({
    method: 'POST',
    path: '/v1/terminal/readers/{reader}/process_setup_intent',
    description: '<p>Initiates a setup intent flow on a Reader.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      reader: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TerminalReaderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TerminalReadersReaderRefundPayment = os
  .route({
    method: 'POST',
    path: '/v1/terminal/readers/{reader}/refund_payment',
    description: '<p>Initiates a refund on a Reader</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      reader: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TerminalReaderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TerminalReadersReaderSetReaderDisplay = os
  .route({
    method: 'POST',
    path: '/v1/terminal/readers/{reader}/set_reader_display',
    description: '<p>Sets reader display to show cart details.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      reader: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TerminalReaderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersCustomersCustomerFundCashBalance = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/customers/{customer}/fund_cash_balance',
    description: '<p>Create an incoming testmode bank transfer</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      customer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(CustomerCashBalanceTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersIssuingCardsCardShippingDeliver = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/issuing/cards/{card}/shipping/deliver',
    description:
      '<p>Updates the shipping status of the specified Issuing <code>Card</code> object to <code>delivered</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      card: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(IssuingCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersIssuingCardsCardShippingFail = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/issuing/cards/{card}/shipping/fail',
    description:
      '<p>Updates the shipping status of the specified Issuing <code>Card</code> object to <code>failure</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      card: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(IssuingCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersIssuingCardsCardShippingReturn = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/issuing/cards/{card}/shipping/return',
    description:
      '<p>Updates the shipping status of the specified Issuing <code>Card</code> object to <code>returned</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      card: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(IssuingCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersIssuingCardsCardShippingShip = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/issuing/cards/{card}/shipping/ship',
    description:
      '<p>Updates the shipping status of the specified Issuing <code>Card</code> object to <code>shipped</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      card: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(IssuingCardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersRefundsRefundExpire = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/refunds/{refund}/expire',
    description: '<p>Expire a refund with a status of <code>requires_action</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(type({ refund: type('string') }))
  .output(RefundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersTerminalReadersReaderPresentPaymentMethod = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/terminal/readers/{reader}/present_payment_method',
    description:
      '<p>Presents a payment method on a simulated reader. Can be used to simulate accepting a payment, saving a card or refunding a transaction.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      reader: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TerminalReaderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TestHelpersTestClocks = os
  .route({
    method: 'GET',
    path: '/v1/test_helpers/test_clocks',
    description: '<p>Returns a list of your test clocks.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(TestHelpersTestClockSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/test_helpers\/test_clocks/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersTestClocks = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/test_clocks',
    description:
      '<p>Creates a new test clock that can be attached to new customers and quotes.</p>',
    successDescription: 'Successful response.',
  })
  .output(TestHelpersTestClockSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TestHelpersTestClocksTestClock = os
  .route({
    method: 'GET',
    path: '/v1/test_helpers/test_clocks/{test_clock}',
    description: '<p>Retrieves a test clock.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      test_clock: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TestHelpersTestClockSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TestHelpersTestClocksTestClock = os
  .route({
    method: 'DELETE',
    path: '/v1/test_helpers/test_clocks/{test_clock}',
    description: '<p>Deletes a test clock.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      test_clock: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedTestHelpersTestClockSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersTestClocksTestClockAdvance = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/test_clocks/{test_clock}/advance',
    description:
      '<p>Starts advancing a test clock to a specified time in the future. Advancement is done when status changes to <code>Ready</code>.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      test_clock: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TestHelpersTestClockSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersTreasuryInboundTransfersIdFail = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/treasury/inbound_transfers/{id}/fail',
    description:
      '<p>Transitions a test mode created InboundTransfer to the <code>failed</code> status. The InboundTransfer must already be in the <code>processing</code> state.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TreasuryInboundTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersTreasuryInboundTransfersIdReturn = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/treasury/inbound_transfers/{id}/return',
    description:
      '<p>Marks the test mode InboundTransfer object as returned and links the InboundTransfer to a ReceivedDebit. The InboundTransfer must already be in the <code>succeeded</code> state.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TreasuryInboundTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersTreasuryInboundTransfersIdSucceed = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/treasury/inbound_transfers/{id}/succeed',
    description:
      '<p>Transitions a test mode created InboundTransfer to the <code>succeeded</code> status. The InboundTransfer must already be in the <code>processing</code> state.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TreasuryInboundTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersTreasuryOutboundPaymentsIdFail = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/treasury/outbound_payments/{id}/fail',
    description:
      '<p>Transitions a test mode created OutboundPayment to the <code>failed</code> status. The OutboundPayment must already be in the <code>processing</code> state.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TreasuryOutboundPaymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersTreasuryOutboundPaymentsIdPost = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/treasury/outbound_payments/{id}/post',
    description:
      '<p>Transitions a test mode created OutboundPayment to the <code>posted</code> status. The OutboundPayment must already be in the <code>processing</code> state.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TreasuryOutboundPaymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersTreasuryOutboundPaymentsIdReturn = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/treasury/outbound_payments/{id}/return',
    description:
      '<p>Transitions a test mode created OutboundPayment to the <code>returned</code> status. The OutboundPayment must already be in the <code>processing</code> state.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TreasuryOutboundPaymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersTreasuryOutboundTransfersOutboundTransferFail = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/treasury/outbound_transfers/{outbound_transfer}/fail',
    description:
      '<p>Transitions a test mode created OutboundTransfer to the <code>failed</code> status. The OutboundTransfer must already be in the <code>processing</code> state.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      outbound_transfer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TreasuryOutboundTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersTreasuryOutboundTransfersOutboundTransferPost = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/treasury/outbound_transfers/{outbound_transfer}/post',
    description:
      '<p>Transitions a test mode created OutboundTransfer to the <code>posted</code> status. The OutboundTransfer must already be in the <code>processing</code> state.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      outbound_transfer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TreasuryOutboundTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersTreasuryOutboundTransfersOutboundTransferReturn = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/treasury/outbound_transfers/{outbound_transfer}/return',
    description:
      '<p>Transitions a test mode created OutboundTransfer to the <code>returned</code> status. The OutboundTransfer must already be in the <code>processing</code> state.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      outbound_transfer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TreasuryOutboundTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersTreasuryReceivedCredits = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/treasury/received_credits',
    description:
      '<p>Use this endpoint to simulate a test mode ReceivedCredit initiated by a third party. In live mode, you can’t directly create ReceivedCredits initiated by third parties.</p>',
    successDescription: 'Successful response.',
  })
  .output(TreasuryReceivedCreditSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TestHelpersTreasuryReceivedDebits = os
  .route({
    method: 'POST',
    path: '/v1/test_helpers/treasury/received_debits',
    description:
      '<p>Use this endpoint to simulate a test mode ReceivedDebit initiated by a third party. In live mode, you can’t directly create ReceivedDebits initiated by third parties.</p>',
    successDescription: 'Successful response.',
  })
  .output(TreasuryReceivedDebitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Tokens = os
  .route({
    method: 'POST',
    path: '/v1/tokens',
    description:
      '<p>Creates a single-use token that represents a bank account’s details.\nThis token can be used with any API method in place of a bank account dictionary. This token can be used only once, by attaching it to a <a href="#accounts">Custom account</a>.</p>',
    successDescription: 'Successful response.',
  })
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TokensToken = os
  .route({
    method: 'GET',
    path: '/v1/tokens/{token}',
    description: '<p>Retrieves the token with the given ID.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      token: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Topups = os
  .route({
    method: 'GET',
    path: '/v1/topups',
    description: '<p>Returns a list of top-ups.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'amount?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type("'canceled' | 'failed' | 'pending' | 'succeeded'"),
    }),
  )
  .output(
    type({
      data: type(TopupSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/topups/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Topups = os
  .route({
    method: 'POST',
    path: '/v1/topups',
    description: '<p>Top up the balance of an account</p>',
    successDescription: 'Successful response.',
  })
  .output(TopupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TopupsTopup = os
  .route({
    method: 'GET',
    path: '/v1/topups/{topup}',
    description:
      '<p>Retrieves the details of a top-up that has previously been created. Supply the unique top-up ID that was returned from your previous request, and Stripe will return the corresponding top-up information.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      topup: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TopupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TopupsTopup = os
  .route({
    method: 'POST',
    path: '/v1/topups/{topup}',
    description:
      '<p>Updates the metadata of a top-up. Other top-up details are not editable by design.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      topup: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TopupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TopupsTopupCancel = os
  .route({
    method: 'POST',
    path: '/v1/topups/{topup}/cancel',
    description: '<p>Cancels a top-up. Only pending top-ups can be canceled.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      topup: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TopupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Transfers = os
  .route({
    method: 'GET',
    path: '/v1/transfers',
    description:
      '<p>Returns a list of existing transfers sent to connected accounts. The transfers are returned in sorted order, with the most recently created transfers appearing first.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'destination?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'transfer_group?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(TransferSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/transfers/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Transfers = os
  .route({
    method: 'POST',
    path: '/v1/transfers',
    description:
      '<p>To send funds from your Stripe account to a connected account, you create a new transfer object. Your <a href="#balance">Stripe balance</a> must be able to cover the transfer amount, or you’ll receive an “Insufficient Funds” error.</p>',
    successDescription: 'Successful response.',
  })
  .output(TransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TransfersIdReversals = os
  .route({
    method: 'GET',
    path: '/v1/transfers/{id}/reversals',
    description:
      '<p>You can see a list of the reversals belonging to a specific transfer. Note that the 10 most recent reversals are always available by default on the transfer object. If you need more than those 10, you can use this API method and the <code>limit</code> and <code>starting_after</code> parameters to page through additional reversals.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(TransferReversalSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TransfersIdReversals = os
  .route({
    method: 'POST',
    path: '/v1/transfers/{id}/reversals',
    description:
      '<p>When you create a new reversal, you must specify a transfer to create it on.</p>\n\n<p>When reversing transfers, you can optionally reverse part of the transfer. You can do so as many times as you wish until the entire transfer has been reversed.</p>\n\n<p>Once entirely reversed, a transfer can’t be reversed again. This method will return an error when called on an already-reversed transfer, or when trying to reverse more money than is left on a transfer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TransferReversalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TransfersTransfer = os
  .route({
    method: 'GET',
    path: '/v1/transfers/{transfer}',
    description:
      '<p>Retrieves the details of an existing transfer. Supply the unique transfer ID from either a transfer creation request or the transfer list, and Stripe will return the corresponding transfer information.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      transfer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TransfersTransfer = os
  .route({
    method: 'POST',
    path: '/v1/transfers/{transfer}',
    description:
      '<p>Updates the specified transfer by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>\n\n<p>This request accepts only metadata as an argument.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      transfer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TransfersTransferReversalsId = os
  .route({
    method: 'GET',
    path: '/v1/transfers/{transfer}/reversals/{id}',
    description:
      '<p>By default, you can see the 10 most recent reversals stored directly on the transfer object, but you can also retrieve details about a specific reversal stored on the transfer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      transfer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TransferReversalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TransfersTransferReversalsId = os
  .route({
    method: 'POST',
    path: '/v1/transfers/{transfer}/reversals/{id}',
    description:
      '<p>Updates the specified reversal by setting the values of the parameters passed. Any parameters not provided will be left unchanged.</p>\n\n<p>This request only accepts metadata and description as arguments.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      transfer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TransferReversalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryCreditReversals = os
  .route({
    method: 'GET',
    path: '/v1/treasury/credit_reversals',
    description: '<p>Returns a list of CreditReversals.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      financial_account: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'received_credit?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type("'canceled' | 'posted' | 'processing'"),
    }),
  )
  .output(
    type({
      data: type(TreasuryCreditReversalSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TreasuryCreditReversals = os
  .route({
    method: 'POST',
    path: '/v1/treasury/credit_reversals',
    description: '<p>Reverses a ReceivedCredit and creates a CreditReversal object.</p>',
    successDescription: 'Successful response.',
  })
  .output(TreasuryCreditReversalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryCreditReversalsCreditReversal = os
  .route({
    method: 'GET',
    path: '/v1/treasury/credit_reversals/{credit_reversal}',
    description:
      '<p>Retrieves the details of an existing CreditReversal by passing the unique CreditReversal ID from either the CreditReversal creation request or CreditReversal list</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      credit_reversal: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TreasuryCreditReversalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryDebitReversals = os
  .route({
    method: 'GET',
    path: '/v1/treasury/debit_reversals',
    description: '<p>Returns a list of DebitReversals.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      financial_account: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'received_debit?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'resolution?': type("'lost' | 'won'"),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type("'canceled' | 'completed' | 'processing'"),
    }),
  )
  .output(
    type({
      data: type(TreasuryDebitReversalSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TreasuryDebitReversals = os
  .route({
    method: 'POST',
    path: '/v1/treasury/debit_reversals',
    description: '<p>Reverses a ReceivedDebit and creates a DebitReversal object.</p>',
    successDescription: 'Successful response.',
  })
  .output(TreasuryDebitReversalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryDebitReversalsDebitReversal = os
  .route({
    method: 'GET',
    path: '/v1/treasury/debit_reversals/{debit_reversal}',
    description: '<p>Retrieves a DebitReversal object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      debit_reversal: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TreasuryDebitReversalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryFinancialAccounts = os
  .route({
    method: 'GET',
    path: '/v1/treasury/financial_accounts',
    description: '<p>Returns a list of FinancialAccounts.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(TreasuryFinancialAccountSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/treasury\/financial_accounts/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TreasuryFinancialAccounts = os
  .route({
    method: 'POST',
    path: '/v1/treasury/financial_accounts',
    description:
      '<p>Creates a new FinancialAccount. For now, each connected account can only have one FinancialAccount.</p>',
    successDescription: 'Successful response.',
  })
  .output(TreasuryFinancialAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryFinancialAccountsFinancialAccount = os
  .route({
    method: 'GET',
    path: '/v1/treasury/financial_accounts/{financial_account}',
    description: '<p>Retrieves the details of a FinancialAccount.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      financial_account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TreasuryFinancialAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TreasuryFinancialAccountsFinancialAccount = os
  .route({
    method: 'POST',
    path: '/v1/treasury/financial_accounts/{financial_account}',
    description: '<p>Updates the details of a FinancialAccount.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      financial_account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TreasuryFinancialAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryFinancialAccountsFinancialAccountFeatures = os
  .route({
    method: 'GET',
    path: '/v1/treasury/financial_accounts/{financial_account}/features',
    description: '<p>Retrieves Features information associated with the FinancialAccount.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      financial_account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TreasuryFinancialAccountFeaturesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TreasuryFinancialAccountsFinancialAccountFeatures = os
  .route({
    method: 'POST',
    path: '/v1/treasury/financial_accounts/{financial_account}/features',
    description: '<p>Updates the Features associated with a FinancialAccount.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      financial_account: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TreasuryFinancialAccountFeaturesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryInboundTransfers = os
  .route({
    method: 'GET',
    path: '/v1/treasury/inbound_transfers',
    description:
      '<p>Returns a list of InboundTransfers sent from the specified FinancialAccount.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      financial_account: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type("'canceled' | 'failed' | 'processing' | 'succeeded'"),
    }),
  )
  .output(
    type({
      data: type(TreasuryInboundTransferSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TreasuryInboundTransfers = os
  .route({
    method: 'POST',
    path: '/v1/treasury/inbound_transfers',
    description: '<p>Creates an InboundTransfer.</p>',
    successDescription: 'Successful response.',
  })
  .output(TreasuryInboundTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryInboundTransfersId = os
  .route({
    method: 'GET',
    path: '/v1/treasury/inbound_transfers/{id}',
    description: '<p>Retrieves the details of an existing InboundTransfer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TreasuryInboundTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TreasuryInboundTransfersInboundTransferCancel = os
  .route({
    method: 'POST',
    path: '/v1/treasury/inbound_transfers/{inbound_transfer}/cancel',
    description: '<p>Cancels an InboundTransfer.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      inbound_transfer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TreasuryInboundTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryOutboundPayments = os
  .route({
    method: 'GET',
    path: '/v1/treasury/outbound_payments',
    description:
      '<p>Returns a list of OutboundPayments sent from the specified FinancialAccount.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'customer?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      financial_account: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type("'canceled' | 'failed' | 'posted' | 'processing' | 'returned'"),
    }),
  )
  .output(
    type({
      data: type(TreasuryOutboundPaymentSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/treasury\/outbound_payments/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TreasuryOutboundPayments = os
  .route({
    method: 'POST',
    path: '/v1/treasury/outbound_payments',
    description: '<p>Creates an OutboundPayment.</p>',
    successDescription: 'Successful response.',
  })
  .output(TreasuryOutboundPaymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryOutboundPaymentsId = os
  .route({
    method: 'GET',
    path: '/v1/treasury/outbound_payments/{id}',
    description:
      '<p>Retrieves the details of an existing OutboundPayment by passing the unique OutboundPayment ID from either the OutboundPayment creation request or OutboundPayment list.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TreasuryOutboundPaymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TreasuryOutboundPaymentsIdCancel = os
  .route({
    method: 'POST',
    path: '/v1/treasury/outbound_payments/{id}/cancel',
    description: '<p>Cancel an OutboundPayment.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TreasuryOutboundPaymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryOutboundTransfers = os
  .route({
    method: 'GET',
    path: '/v1/treasury/outbound_transfers',
    description:
      '<p>Returns a list of OutboundTransfers sent from the specified FinancialAccount.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      financial_account: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type("'canceled' | 'failed' | 'posted' | 'processing' | 'returned'"),
    }),
  )
  .output(
    type({
      data: type(TreasuryOutboundTransferSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TreasuryOutboundTransfers = os
  .route({
    method: 'POST',
    path: '/v1/treasury/outbound_transfers',
    description: '<p>Creates an OutboundTransfer.</p>',
    successDescription: 'Successful response.',
  })
  .output(TreasuryOutboundTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryOutboundTransfersOutboundTransfer = os
  .route({
    method: 'GET',
    path: '/v1/treasury/outbound_transfers/{outbound_transfer}',
    description:
      '<p>Retrieves the details of an existing OutboundTransfer by passing the unique OutboundTransfer ID from either the OutboundTransfer creation request or OutboundTransfer list.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      outbound_transfer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TreasuryOutboundTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TreasuryOutboundTransfersOutboundTransferCancel = os
  .route({
    method: 'POST',
    path: '/v1/treasury/outbound_transfers/{outbound_transfer}/cancel',
    description:
      '<p>An OutboundTransfer can be canceled if the funds have not yet been paid out.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      outbound_transfer: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(TreasuryOutboundTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryReceivedCredits = os
  .route({
    method: 'GET',
    path: '/v1/treasury/received_credits',
    description: '<p>Returns a list of ReceivedCredits.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      financial_account: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'linked_flows?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({ source_flow_type: "'credit_reversal' | 'other' | 'outbound_payment' | 'payout'" }),
      ),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type("'failed' | 'succeeded'"),
    }),
  )
  .output(
    type({
      data: type(TreasuryReceivedCreditSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryReceivedCreditsId = os
  .route({
    method: 'GET',
    path: '/v1/treasury/received_credits/{id}',
    description:
      '<p>Retrieves the details of an existing ReceivedCredit by passing the unique ReceivedCredit ID from the ReceivedCredit list.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TreasuryReceivedCreditSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryReceivedDebits = os
  .route({
    method: 'GET',
    path: '/v1/treasury/received_debits',
    description: '<p>Returns a list of ReceivedDebits.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      financial_account: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type("'failed' | 'succeeded'"),
    }),
  )
  .output(
    type({
      data: type(TreasuryReceivedDebitSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryReceivedDebitsId = os
  .route({
    method: 'GET',
    path: '/v1/treasury/received_debits/{id}',
    description:
      '<p>Retrieves the details of an existing ReceivedDebit by passing the unique ReceivedDebit ID from the ReceivedDebit list</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TreasuryReceivedDebitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryTransactionEntries = os
  .route({
    method: 'GET',
    path: '/v1/treasury/transaction_entries',
    description: '<p>Retrieves a list of TransactionEntry objects.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'effective_at?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      financial_account: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'order_by?': type("'created' | 'effective_at'"),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'transaction?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(TreasuryTransactionEntrySchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/treasury\/transaction_entries/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryTransactionEntriesId = os
  .route({
    method: 'GET',
    path: '/v1/treasury/transaction_entries/{id}',
    description: '<p>Retrieves a TransactionEntry object.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TreasuryTransactionEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryTransactions = os
  .route({
    method: 'GET',
    path: '/v1/treasury/transactions',
    description: '<p>Retrieves a list of Transaction objects.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'created?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'gt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'gte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lt?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'lte?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          }),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      financial_account: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'order_by?': type("'created' | 'posted_at'"),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'status?': type("'open' | 'posted' | 'void'"),
      'status_transitions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'posted_at?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type({
                'gt?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                'gte?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                'lt?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
                'lte?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              }),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        }),
      ),
    }),
  )
  .output(
    type({
      data: type(TreasuryTransactionSchema).array().describe('Details about each object.'),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TreasuryTransactionsId = os
  .route({
    method: 'GET',
    path: '/v1/treasury/transactions/{id}',
    description: '<p>Retrieves the details of an existing Transaction.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(TreasuryTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WebhookEndpoints = os
  .route({
    method: 'GET',
    path: '/v1/webhook_endpoints',
    description: '<p>Returns a list of your webhook endpoints.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'ending_before?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'starting_after?': type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(
    type({
      data: type(WebhookEndpointSchema).array(),
      has_more: type('boolean').describe(
        'True if this list has another page of items after this one that can be fetched.',
      ),
      object: type("'list'").describe(
        "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      ),
      url: type('string')
        .and(/^\/v1\/webhook_endpoints/)
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The URL where this list can be accessed.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebhookEndpoints = os
  .route({
    method: 'POST',
    path: '/v1/webhook_endpoints',
    description:
      '<p>A webhook endpoint must have a <code>url</code> and a list of <code>enabled_events</code>. You may optionally specify the Boolean <code>connect</code> parameter. If set to true, then a Connect webhook endpoint that notifies the specified <code>url</code> about events from all connected accounts is created; otherwise an account webhook endpoint that notifies the specified <code>url</code> only about events from your account is created. You can also create webhook endpoints in the <a href="https://dashboard.stripe.com/account/webhooks">webhooks settings</a> section of the Dashboard.</p>',
    successDescription: 'Successful response.',
  })
  .output(WebhookEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WebhookEndpointsWebhookEndpoint = os
  .route({
    method: 'GET',
    path: '/v1/webhook_endpoints/{webhook_endpoint}',
    description: '<p>Retrieves the webhook endpoint with the given ID.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      webhook_endpoint: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(WebhookEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebhookEndpointsWebhookEndpoint = os
  .route({
    method: 'POST',
    path: '/v1/webhook_endpoints/{webhook_endpoint}',
    description:
      '<p>Updates the webhook endpoint. You may edit the <code>url</code>, the list of <code>enabled_events</code>, and the status of your endpoint.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      webhook_endpoint: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(WebhookEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1WebhookEndpointsWebhookEndpoint = os
  .route({
    method: 'DELETE',
    path: '/v1/webhook_endpoints/{webhook_endpoint}',
    description:
      '<p>You can also delete webhook endpoints via the <a href="https://dashboard.stripe.com/account/webhooks">webhook endpoint management</a> page of the Stripe dashboard.</p>',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      webhook_endpoint: type('string').narrow(
        (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
      ),
    }),
  )
  .output(DeletedWebhookEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
