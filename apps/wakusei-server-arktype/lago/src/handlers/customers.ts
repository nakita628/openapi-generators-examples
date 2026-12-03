import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AlertBaseInputSchema,
  AppliedCouponSchema,
  AppliedCouponsPaginatedSchema,
  AttributedUsageSchema,
  CountrySchema,
  CreditNotesPaginatedSchema,
  CurrencySchema,
  CustomerCheckoutUrlSchema,
  CustomerCreateInputSchema,
  CustomerPastUsageSchema,
  CustomerProjectedUsageSchema,
  CustomerSchema,
  CustomerUsageSchema,
  CustomersPaginatedSchema,
  InvoiceCustomSectionInputSchema,
  InvoicesPaginatedSchema,
  MetadataInputSchema,
  MetadataObjectSchema,
  PaymentMethodReferenceSchema,
  PaymentMethodSchema,
  PaymentMethodsPaginatedSchema,
  PaymentRequestsPaginatedSchema,
  PaymentTermObjectSchema,
  PaymentsPaginatedSchema,
  SubscriptionsPaginatedSchema,
  WalletAlertSchema,
  WalletAlertsSchema,
  WalletBaseInputSchema,
  WalletFeeTypeEnumSchema,
  WalletMetadataResponseSchema,
  WalletSchema,
  WalletsPaginatedSchema,
} from '../components'

export const getCustomers = os
  .route({
    method: 'GET',
    path: '/customers',
    tags: ['customers'],
    summary: 'List all customers',
    description: 'This endpoint retrieves all existing customers.',
    successDescription: 'List of customers',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external_id?': type('string'),
      'account_type[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'customer' | 'partner'").array(),
      ),
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search_term?': type('string'),
      'countries[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CountrySchema).array(),
      ),
      'states[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'zipcodes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'currencies[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CurrencySchema).array(),
      ),
      'has_tax_identification_number?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'metadata[key]?': type('string'),
      'customer_type?': type("'company' | 'individual'"),
      'has_customer_type?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(CustomersPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomers = os
  .route({
    method: 'POST',
    path: '/customers',
    tags: ['customers'],
    summary: 'Create a customer',
    description:
      'This endpoint creates a customer. When a customer with the same `external_id` already exists, it is updated instead, and only the fields present in the payload are changed.',
    successDescription: 'Customer created or updated',
  })
  .input(CustomerCreateInputSchema)
  .output(CustomerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersExternalCustomerId = os
  .route({
    method: 'GET',
    path: '/customers/{external_customer_id}',
    tags: ['customers'],
    summary: 'Retrieve a customer',
    description: 'This endpoint retrieves an existing customer.',
    successDescription: 'Customer',
  })
  .input(type({ external_customer_id: type('string') }))
  .output(CustomerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomersExternalCustomerId = os
  .route({
    method: 'DELETE',
    path: '/customers/{external_customer_id}',
    tags: ['customers'],
    summary: 'Delete a customer',
    description: 'This endpoint deletes an existing customer.',
    successDescription: 'Customer deleted',
  })
  .input(type({ external_customer_id: type('string') }))
  .output(CustomerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersExternalCustomerIdAppliedCoupons = os
  .route({
    method: 'GET',
    path: '/customers/{external_customer_id}/applied_coupons',
    tags: ['customers', 'coupons'],
    summary: "List all customer's applied coupons",
    description: 'This endpoint is used to list all applied coupons for a customer.',
    successDescription: 'Applied Coupons',
  })
  .input(
    type({
      external_customer_id: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': type("'active' | 'terminated'"),
      'coupon_code[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(AppliedCouponsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomersExternalCustomerIdAppliedCouponsAppliedCouponId = os
  .route({
    method: 'DELETE',
    path: '/customers/{external_customer_id}/applied_coupons/{applied_coupon_id}',
    tags: ['coupons', 'customers'],
    summary: 'Delete an applied coupon',
    description:
      'This endpoint is used to delete a specific coupon that has been applied to a customer.',
    successDescription: 'Successful response',
  })
  .input(type({ external_customer_id: type('string'), applied_coupon_id: type('string.uuid') }))
  .output(AppliedCouponSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersExternalCustomerIdCreditNotes = os
  .route({
    method: 'GET',
    path: '/customers/{external_customer_id}/credit_notes',
    tags: ['customers', 'credit_notes'],
    summary: "List all customer's credit notes",
    description: 'This endpoint lists all existing credit notes for a customer.',
    successDescription: 'Credit notes',
  })
  .input(
    type({
      external_customer_id: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'issuing_date_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'issuing_date_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'search_term?': type('string'),
      'currency?': type('string'),
      'reason?': type(
        "'product_unsatisfactory' | 'order_change' | 'order_cancellation' | 'fraudulent_charge' | 'duplicated_charge' | 'other'",
      ),
      'credit_status?': type("'available' | 'consumed' | 'voided'"),
      'refund_status?': type("'pending' | 'succeeded' | 'failed'"),
      'invoice_number?': type('string'),
      'purchase_order_number?': type('string'),
      'amount_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'amount_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'types[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'credit' | 'refund' | 'offset'").array(),
      ),
      'self_billed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(CreditNotesPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersExternalCustomerIdInvoices = os
  .route({
    method: 'GET',
    path: '/customers/{external_customer_id}/invoices',
    tags: ['customers', 'invoices'],
    summary: "List all customer's invoices",
    description: 'This endpoint is used for retrieving all invoices of a customer.',
    successDescription: 'Invoices',
  })
  .input(
    type({
      external_customer_id: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'amount_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'amount_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'issuing_date_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'issuing_date_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'status?': type("'draft' | 'finalized' | 'failed' | 'pending' | 'voided'"),
      'statuses[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'draft' | 'finalized' | 'failed' | 'pending' | 'voided'").array(),
      ),
      'payment_status?': type("'pending' | 'failed' | 'succeeded'"),
      'payment_statuses[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'pending' | 'failed' | 'succeeded'").array(),
      ),
      'payment_overdue?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search_term?': type('string'),
      'payment_dispute_lost?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'invoice_type?': type(
        "'subscription' | 'add_on' | 'credit' | 'one_off' | 'advance_charges' | 'progressive_billing'",
      ),
      'self_billed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'currency?': type('string'),
      'partially_paid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'settlements[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'payment' | 'credit_note'").array(),
      ),
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata[key]?': type('string'),
      'purchase_order_number?': type('string'),
    }),
  )
  .output(InvoicesPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersExternalCustomerIdPayments = os
  .route({
    method: 'GET',
    path: '/customers/{external_customer_id}/payments',
    tags: ['customers', 'payments'],
    summary: "List all customer's payments",
    description: 'This endpoint is used to list all payments of a customer',
    successDescription: 'Payments',
  })
  .input(
    type({
      external_customer_id: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'invoice_id?': type('string.uuid'),
    }),
  )
  .output(PaymentsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersExternalCustomerIdPaymentRequests = os
  .route({
    method: 'GET',
    path: '/customers/{external_customer_id}/payment_requests',
    tags: ['customers', 'payment_requests'],
    summary: "List all customer's payment requests",
    description: 'This endpoint is used to list all existing payment requests of a customer.',
    successDescription: 'Payment requests',
  })
  .input(
    type({
      external_customer_id: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'currency?': type('string'),
      'payment_status?': type("'pending' | 'failed' | 'succeeded'"),
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(PaymentRequestsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersExternalCustomerIdPortalUrl = os
  .route({
    method: 'GET',
    path: '/customers/{external_customer_id}/portal_url',
    tags: ['customers'],
    summary: 'Get a customer portal URL',
    description:
      'Retrieves an embeddable link for displaying a customer portal.\n\nThis endpoint allows you to fetch the URL that can be embedded to provide customers access to a dedicated portal.\n\nThe portal lets the customer update their information and top up their wallets, so when API key permissions are enabled, the API key needs the `write` permission on `customer`.',
    successDescription: 'Portal URL',
  })
  .input(type({ external_customer_id: type('string') }))
  .output(
    type({
      customer: type({
        portal_url: type('string').describe('An embeddable link for displaying a customer portal'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersExternalCustomerIdSubscriptions = os
  .route({
    method: 'GET',
    path: '/customers/{external_customer_id}/subscriptions',
    tags: ['customers', 'subscriptions'],
    summary: "List all customer's subscriptions",
    description: 'This endpoint retrieves all active subscriptions for a customer.',
    successDescription: 'List of subscriptions',
  })
  .input(
    type({
      external_customer_id: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'currency?': type('string'),
      'external_id?': type('string'),
      'plan_code?': type('string'),
      'overridden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'pending' | 'canceled' | 'terminated' | 'active' | 'incomplete'").array(),
      ),
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(SubscriptionsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersExternalCustomerIdWallets = os
  .route({
    method: 'GET',
    path: '/customers/{external_customer_id}/wallets',
    tags: ['wallets'],
    summary: "List all customer's wallets",
    description: 'This endpoint is used to list all wallets with prepaid credits of a customer.',
    successDescription: 'Wallets',
  })
  .input(
    type({
      external_customer_id: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'currency?': type('string'),
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(WalletsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersExternalCustomerIdWallets = os
  .route({
    method: 'POST',
    path: '/customers/{external_customer_id}/wallets',
    tags: ['wallets'],
    summary: 'Create a wallet',
    description:
      'This endpoint is used to create a wallet with prepaid credits. The customer comes from the path, so the body takes no `external_customer_id`.',
    successDescription: 'Wallet created',
  })
  .input(type({ external_customer_id: type('string'), wallet: WalletBaseInputSchema }))
  .output(WalletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersExternalCustomerIdWalletsCode = os
  .route({
    method: 'GET',
    path: '/customers/{external_customer_id}/wallets/{code}',
    tags: ['wallets'],
    summary: 'Retrieve a wallet',
    description: 'This endpoint is used to retrieve an existing wallet with prepaid credits.',
    successDescription: 'Wallet',
  })
  .input(type({ external_customer_id: type('string'), code: type('string') }))
  .output(WalletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomersExternalCustomerIdWalletsCode = os
  .route({
    method: 'PUT',
    path: '/customers/{external_customer_id}/wallets/{code}',
    tags: ['wallets'],
    summary: 'Update a wallet',
    description:
      'This endpoint is used to update an existing wallet with prepaid credits. A terminated wallet cannot be updated and returns a `422` error.',
    successDescription: 'Wallet updated',
  })
  .input(
    type({
      external_customer_id: type('string'),
      code: type('string'),
      wallet: type({
        'name?': type('string | null').describe('The name of the wallet.'),
        'code?': type('string | null').describe('The code of the wallet.'),
        'priority?': type('number.integer >= 1 & number.integer <= 50').describe(
          'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
        ),
        'expiration_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC). From the moment the usage of an expired wallet is invoiced on its expiration until the wallet is terminated, any update that includes `expiration_at` returns a `422` with code `expiration_already_invoiced`, even when the date is unchanged.',
          ),
        'invoice_requires_successful_payment?': type('boolean').describe(
          'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
        ),
        'invoice_usage_on_expiration?': type('boolean').describe(
          'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. When omitted, the current value is kept.',
        ),
        'paid_top_up_min_amount_cents?': type('number.integer | null').describe(
          'The minimum amount, in cents, of a single paid top-up transaction.',
        ),
        'paid_top_up_max_amount_cents?': type('number.integer | null').describe(
          'The maximum amount, in cents, of a single paid top-up transaction.',
        ),
        'billing_entity_code?': type('string').describe(
          'The code of the billing entity associated with the wallet.',
        ),
        'purchase_order_number?': type('string | null').describe(
          'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
        ),
        'payment_term?': type(PaymentTermObjectSchema)
          .or('null')
          .describe(
            'The structured payment term applied to the invoices generated for wallet top-ups. Send `null` to remove it, so the term of the customer, then of the billing entity, applies.',
          ),
        'invoice_custom_section?': InvoiceCustomSectionInputSchema,
        'recurring_transaction_rules?': type(
          type({
            'lago_id?': type('string.uuid').describe(
              'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
            ),
            trigger: type("'interval' | 'threshold'").describe(
              'The trigger. Possible values are `interval` or `threshold`.',
            ),
            'method?': type("'fixed' | 'target'").describe(
              'The method used for recurring top-up. Possible values are `fixed` or `target`.',
            ),
            'interval?': type(
              "'weekly' | 'monthly' | 'quarterly' | 'semiannual' | 'yearly'",
            ).describe(
              'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is set to `interval`.',
            ),
            'threshold_credits?': type('string')
              .and(/^[0-9]+.?[0-9]*$/)
              .describe(
                'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
              ),
            'paid_credits?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
              .or('null')
              .describe(
                'The number of paid credits. Required only if there is no granted credits.',
              ),
            'granted_credits?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
              .or('null')
              .describe(
                'The number of free granted credits. Required only if there is no paid credits.',
              ),
            'grants_target_top_up?': type('boolean | null').describe(
              'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
            ),
            'started_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe(
                'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
              ),
            'expiration_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe(
                'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
              ),
            'target_ongoing_balance?': type('string')
              .and(/^[0-9]+.?[0-9]*$/)
              .describe(
                'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
              ),
            'invoice_requires_successful_payment?': type('boolean').describe(
              'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
            ),
            'transaction_metadata?': type(
              type({
                'key?': type('string').describe('The unique identifier for the attribute.'),
                'value?': type('string').describe('The value associated with the key.'),
              }),
            )
              .array()
              .describe(
                'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
              ),
            'transaction_name?': type('string | null').describe(
              'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
            ),
            'purchase_order_number?': type('string | null').describe(
              "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
            ),
            'ignore_paid_top_up_limits?': type('boolean').describe(
              'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
            ),
            'invoice_custom_section?': InvoiceCustomSectionInputSchema,
            'payment_method?': PaymentMethodReferenceSchema.describe(
              'Optional payment method to use for processing recurring top-up payments.',
            ),
          }).describe('Object that represents rule for wallet recurring transactions.'),
        )
          .array()
          .describe(
            'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
          ),
        'payment_method?': PaymentMethodReferenceSchema.describe(
          'Optional payment method to use for processing wallet top-up payments.',
        ),
        'applies_to?': type(
          type({
            'fee_types?': type(type(WalletFeeTypeEnumSchema).array())
              .or('null')
              .describe(
                "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
              ),
            'billable_metric_codes?': type('string[] | null').describe(
              "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
            ),
          }),
        )
          .or('null')
          .describe(
            'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
          ),
        'metadata?': MetadataInputSchema,
      }),
    }),
  )
  .output(WalletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomersExternalCustomerIdWalletsCode = os
  .route({
    method: 'DELETE',
    path: '/customers/{external_customer_id}/wallets/{code}',
    tags: ['wallets'],
    summary: 'Terminate a wallet',
    description: 'This endpoint is used to terminate an existing wallet with prepaid credits.',
    successDescription: 'Wallet terminated',
  })
  .input(type({ external_customer_id: type('string'), code: type('string') }))
  .output(WalletSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersExternalCustomerIdWalletsWalletCodeMetadata = os
  .route({
    method: 'POST',
    path: '/customers/{external_customer_id}/wallets/{wallet_code}/metadata',
    tags: ['wallets'],
    summary: 'Replace wallet metadata',
    description:
      'This endpoint replaces all existing metadata on a wallet with the provided key-value pairs.\nAny existing metadata keys not included in the request will be removed.',
    successDescription: 'Wallet metadata replaced',
  })
  .input(
    type({
      external_customer_id: type('string'),
      wallet_code: type('string'),
      metadata: MetadataObjectSchema,
    }),
  )
  .output(WalletMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomersExternalCustomerIdWalletsWalletCodeMetadata = os
  .route({
    method: 'DELETE',
    path: '/customers/{external_customer_id}/wallets/{wallet_code}/metadata',
    tags: ['wallets'],
    summary: 'Delete all wallet metadata',
    description: 'This endpoint removes all metadata from a wallet.',
    successDescription: 'Wallet metadata deleted',
  })
  .input(type({ external_customer_id: type('string'), wallet_code: type('string') }))
  .output(WalletMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCustomersExternalCustomerIdWalletsWalletCodeMetadata = os
  .route({
    method: 'PATCH',
    path: '/customers/{external_customer_id}/wallets/{wallet_code}/metadata',
    tags: ['wallets'],
    summary: 'Merge wallet metadata',
    description:
      'This endpoint merges the provided metadata with existing metadata on the wallet.\nExisting keys not in the request are preserved. New keys are added, existing keys are updated.',
    successDescription: 'Wallet metadata merged',
  })
  .input(
    type({
      external_customer_id: type('string'),
      wallet_code: type('string'),
      metadata: MetadataObjectSchema,
    }),
  )
  .output(WalletMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKey = os
  .route({
    method: 'DELETE',
    path: '/customers/{external_customer_id}/wallets/{wallet_code}/metadata/{key}',
    tags: ['wallets'],
    summary: 'Delete a metadata key',
    description: 'This endpoint removes a single metadata key from a wallet.',
    successDescription: 'Metadata key deleted',
  })
  .input(
    type({
      external_customer_id: type('string'),
      wallet_code: type('string'),
      key: type('string'),
    }),
  )
  .output(WalletMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersExternalCustomerIdWalletsWalletCodeAlerts = os
  .route({
    method: 'GET',
    path: '/customers/{external_customer_id}/wallets/{wallet_code}/alerts',
    tags: ['wallets'],
    summary: 'List wallet alerts',
    description: 'This endpoint enables the retrieval of all alerts for a wallet.',
    successDescription: 'Wallet alerts',
  })
  .input(
    type({
      external_customer_id: type('string'),
      wallet_code: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(WalletAlertsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersExternalCustomerIdWalletsWalletCodeAlerts = os
  .route({
    method: 'POST',
    path: '/customers/{external_customer_id}/wallets/{wallet_code}/alerts',
    tags: ['wallets'],
    summary: 'Create wallet alert(s)',
    description:
      'This endpoint allows you to create new alerts for a wallet. Send a single alert object wrapped in `alert` key to create one alert, or an array of alert objects wrapped in `alerts` key to create multiple alerts atomically.',
    successDescription: 'Wallet alert(s) created',
  })
  .input(type({ external_customer_id: type('string'), wallet_code: type('string') }))
  .output(type(WalletAlertSchema).or(WalletAlertsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomersExternalCustomerIdWalletsWalletCodeAlerts = os
  .route({
    method: 'DELETE',
    path: '/customers/{external_customer_id}/wallets/{wallet_code}/alerts',
    tags: ['wallets'],
    summary: 'Delete all wallet alerts',
    description: 'This endpoint allows you to delete all alerts for a wallet.',
    successDescription: 'All wallet alerts deleted',
  })
  .input(type({ external_customer_id: type('string'), wallet_code: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersExternalCustomerIdWalletsWalletCodeAlertsCode = os
  .route({
    method: 'GET',
    path: '/customers/{external_customer_id}/wallets/{wallet_code}/alerts/{code}',
    tags: ['wallets'],
    summary: 'Retrieve a wallet alert',
    description: 'This endpoint enables the retrieval of a specific alert for a wallet.',
    successDescription: 'Wallet alert',
  })
  .input(
    type({
      external_customer_id: type('string'),
      wallet_code: type('string'),
      code: type('string'),
    }),
  )
  .output(WalletAlertSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomersExternalCustomerIdWalletsWalletCodeAlertsCode = os
  .route({
    method: 'PUT',
    path: '/customers/{external_customer_id}/wallets/{wallet_code}/alerts/{code}',
    tags: ['wallets'],
    summary: 'Update a wallet alert',
    description:
      'This endpoint allows you to update an existing alert for a wallet. A non-empty `thresholds` array replaces the whole set of thresholds on the alert. When `thresholds` is left out, or sent as an empty array, the thresholds already on the alert are kept. A threshold sent with a `code` it already had, and without `notify_on`, keeps the `notify_on` it had.',
    successDescription: 'Wallet alert updated',
  })
  .input(
    type({
      external_customer_id: type('string'),
      wallet_code: type('string'),
      code: type('string'),
      alert: type(AlertBaseInputSchema).and(
        type({
          'code?': type('string').describe('Unique code used to identify the alert.'),
          'name?': type('string | null').describe('The name of the alert.'),
        }),
      ),
    }),
  )
  .output(WalletAlertSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomersExternalCustomerIdWalletsWalletCodeAlertsCode = os
  .route({
    method: 'DELETE',
    path: '/customers/{external_customer_id}/wallets/{wallet_code}/alerts/{code}',
    tags: ['wallets'],
    summary: 'Delete a wallet alert',
    description: 'This endpoint allows you to delete an existing alert for a wallet.',
    successDescription: 'Wallet alert deleted',
  })
  .input(
    type({
      external_customer_id: type('string'),
      wallet_code: type('string'),
      code: type('string'),
    }),
  )
  .output(WalletAlertSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersExternalCustomerIdCurrentUsage = os
  .route({
    method: 'GET',
    path: '/customers/{external_customer_id}/current_usage',
    tags: ['customers'],
    summary: 'Retrieve customer current usage',
    description:
      'This endpoint enables the retrieval of the usage-based billing data for a customer within the current period.',
    successDescription: 'Customer usage',
  })
  .input(
    type({
      external_customer_id: type('string'),
      external_subscription_id: type('string'),
      'apply_taxes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'charge_id?': type('string.uuid'),
      'charge_code?': type('string'),
      'billable_metric_code?': type('string'),
      'group?': type('unknown').pipe(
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
      'filter_by_charge_id?': type('string.uuid'),
      'filter_by_charge_code?': type('string'),
      'filter_by_group?': type('unknown').pipe(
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
      'full_usage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter_by_presentation?': type('string'),
    }),
  )
  .output(CustomerUsageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersExternalCustomerIdProjectedUsage = os
  .route({
    method: 'GET',
    path: '/customers/{external_customer_id}/projected_usage',
    tags: ['customers'],
    summary: 'Retrieve customer current and projected usage',
    description:
      'This endpoint enables the retrieval of the usage-based billing data for a customer within the current period. It also returns the projected usage for the current period based on the current usage.',
    successDescription: 'Customer usage',
  })
  .input(
    type({
      external_customer_id: type('string'),
      external_subscription_id: type('string'),
      'apply_taxes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'charge_id?': type('string.uuid'),
      'charge_code?': type('string'),
      'billable_metric_code?': type('string'),
      'group?': type('unknown').pipe(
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
      'filter_by_presentation?': type('string'),
    }),
  )
  .output(CustomerProjectedUsageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersExternalCustomerIdPastUsage = os
  .route({
    method: 'GET',
    path: '/customers/{external_customer_id}/past_usage',
    tags: ['customers'],
    summary: 'Retrieve customer past usage',
    description:
      'This endpoint enables the retrieval of the usage-based billing data for a customer within past periods.',
    successDescription: 'Customer past usage',
  })
  .input(
    type({
      external_customer_id: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      external_subscription_id: type('string'),
      'billable_metric_code?': type('string'),
      'periods_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CustomerPastUsageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersExternalCustomerIdAttributedUsage = os
  .route({
    method: 'GET',
    path: '/customers/{external_customer_id}/attributed_usage',
    tags: ['customers'],
    summary: 'Retrieve customer attributed usage',
    description:
      'This endpoint retrieves the usage of an active subscription broken down by the values of a usage attribution type, one level of the account tree at a time. Only charges whose billable metric uses the `count_agg` or `sum_agg` aggregation and is not recurring are included. By default, the usage covers the current billing period, narrowed to its last 31 days when the period is longer.',
    successDescription: 'Customer attributed usage',
  })
  .input(
    type({
      external_customer_id: type('string'),
      external_subscription_id: type('string'),
      group_by: type('string'),
      'filters?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          '[string]': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        }),
      ),
      'from_datetime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to_datetime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'charge_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'split_charge_code?': type('string'),
      'split_filters_offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 20000'),
      'search_term?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'basis?': type("'units' | 'amount'"),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(AttributedUsageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersExternalCustomerIdCheckoutUrl = os
  .route({
    method: 'POST',
    path: '/customers/{external_customer_id}/checkout_url',
    tags: ['customers'],
    summary: 'Generate a Customer Payment Provider Checkout URL',
    description: 'This endpoint regenerates the Payment Provider Checkout URL of a Customer.',
    successDescription: 'Customer Checkout URL',
  })
  .input(type({ external_customer_id: type('string') }))
  .output(type({ customer: CustomerCheckoutUrlSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersExternalCustomerIdPaymentMethods = os
  .route({
    method: 'GET',
    path: '/customers/{external_customer_id}/payment_methods',
    tags: ['payment_methods'],
    summary: 'List all customer payment methods',
    description: 'This endpoint retrieves all payment methods of a customer.',
    successDescription: "List of customer's payment methods",
  })
  .input(
    type({
      external_customer_id: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PaymentMethodsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomersExternalCustomerIdPaymentMethodsLagoIdSetAsDefault = os
  .route({
    method: 'PUT',
    path: '/customers/{external_customer_id}/payment_methods/{lago_id}/set_as_default',
    tags: ['payment_methods'],
    summary: 'Set the payment method as default',
    description:
      "This endpoint sets a payment method as the customer's default one. It is the payment method Lago uses when a payment is triggered without an explicit one. Any other default payment method of the customer is unset.",
    successDescription: 'Payment method set as default',
  })
  .input(type({ lago_id: type('string.uuid'), external_customer_id: type('string') }))
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomersExternalCustomerIdPaymentMethodsLagoId = os
  .route({
    method: 'DELETE',
    path: '/customers/{external_customer_id}/payment_methods/{lago_id}',
    tags: ['payment_methods'],
    summary: 'Delete a payment method',
    description: 'This endpoint deletes a specific payment method for a customer.',
    successDescription: 'Payment method deleted',
  })
  .input(type({ lago_id: type('string.uuid'), external_customer_id: type('string') }))
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
