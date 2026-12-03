import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      external_id: z
        .string()
        .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
        .exactOptional(),
      'account_type[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['customer', 'partner'])),
        )
        .meta({ examples: [['customer', 'partner']] })
        .exactOptional(),
      'billing_entity_codes[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
        .exactOptional(),
      search_term: z
        .string()
        .meta({ examples: ['John Doe'] })
        .exactOptional(),
      'countries[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CountrySchema),
        )
        .meta({ examples: [['US', 'FR']] })
        .exactOptional(),
      'states[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['CA', 'Paris']] })
        .exactOptional(),
      'zipcodes[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['10115', '75001']] })
        .exactOptional(),
      'currencies[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CurrencySchema),
        )
        .meta({ examples: [['USD', 'EUR']] })
        .exactOptional(),
      has_tax_identification_number: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      'metadata[key]': z
        .string()
        .meta({ examples: ['value'] })
        .exactOptional(),
      customer_type: z
        .enum(['company', 'individual'])
        .meta({ examples: ['company'] })
        .exactOptional(),
      has_customer_type: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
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
  .input(
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    }),
  )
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
  .input(
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    }),
  )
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      status: z
        .enum(['active', 'terminated'])
        .meta({ examples: ['active'] })
        .exactOptional(),
      'coupon_code[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] })
        .exactOptional(),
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
  .input(
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      applied_coupon_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    }),
  )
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      issuing_date_from: z.iso
        .date()
        .meta({ examples: ['2022-07-08'] })
        .exactOptional(),
      issuing_date_to: z.iso
        .date()
        .meta({ examples: ['2022-08-09'] })
        .exactOptional(),
      search_term: z
        .string()
        .meta({ examples: ['Jane'] })
        .exactOptional(),
      currency: z
        .string()
        .meta({ examples: ['EUR'] })
        .exactOptional(),
      reason: z
        .enum([
          'product_unsatisfactory',
          'order_change',
          'order_cancellation',
          'fraudulent_charge',
          'duplicated_charge',
          'other',
        ])
        .exactOptional(),
      credit_status: z.enum(['available', 'consumed', 'voided']).exactOptional(),
      refund_status: z.enum(['pending', 'succeeded', 'failed']).exactOptional(),
      invoice_number: z
        .string()
        .meta({ examples: ['INV-001-002'] })
        .exactOptional(),
      purchase_order_number: z
        .string()
        .meta({ examples: ['PO-123'] })
        .exactOptional(),
      amount_from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [9000] })
        .exactOptional(),
      amount_to: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [100000] })
        .exactOptional(),
      'types[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['credit', 'refund', 'offset'])),
        )
        .meta({ examples: [['credit', 'refund']] })
        .exactOptional(),
      self_billed: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      'billing_entity_codes[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
        .exactOptional(),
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      amount_from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [9000] })
        .exactOptional(),
      amount_to: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [100000] })
        .exactOptional(),
      issuing_date_from: z.iso
        .date()
        .meta({ examples: ['2022-07-08'] })
        .exactOptional(),
      issuing_date_to: z.iso
        .date()
        .meta({ examples: ['2022-08-09'] })
        .exactOptional(),
      status: z.enum(['draft', 'finalized', 'failed', 'pending', 'voided']).exactOptional(),
      'statuses[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['draft', 'finalized', 'failed', 'pending', 'voided'])),
        )
        .exactOptional(),
      payment_status: z.enum(['pending', 'failed', 'succeeded']).exactOptional(),
      'payment_statuses[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['pending', 'failed', 'succeeded'])),
        )
        .exactOptional(),
      payment_overdue: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      search_term: z
        .string()
        .meta({ examples: ['Jane'] })
        .exactOptional(),
      payment_dispute_lost: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      invoice_type: z
        .enum([
          'subscription',
          'add_on',
          'credit',
          'one_off',
          'advance_charges',
          'progressive_billing',
        ])
        .exactOptional(),
      self_billed: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      currency: z
        .string()
        .meta({ examples: ['EUR'] })
        .exactOptional(),
      partially_paid: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      'settlements[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['payment', 'credit_note'])),
        )
        .meta({ examples: [['payment', 'credit_note']] })
        .exactOptional(),
      'billing_entity_codes[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['acme_corp', 'foo_bar']] })
        .exactOptional(),
      'metadata[key]': z
        .string()
        .meta({ examples: ['someValue'] })
        .exactOptional(),
      purchase_order_number: z
        .string()
        .meta({ examples: ['PO-123'] })
        .exactOptional(),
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      invoice_id: z
        .uuid()
        .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
        .exactOptional(),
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      currency: z
        .string()
        .meta({ examples: ['EUR'] })
        .exactOptional(),
      payment_status: z
        .enum(['pending', 'failed', 'succeeded'])
        .meta({ examples: ['pending'] })
        .exactOptional(),
      'billing_entity_codes[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
        .exactOptional(),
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
  .input(
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    }),
  )
  .output(
    z.object({
      customer: z.object({
        portal_url: z
          .string()
          .meta({
            description: 'An embeddable link for displaying a customer portal',
            examples: ['https://app.lago.com/customer-portal/1234567890'],
          }),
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      currency: z
        .string()
        .meta({ examples: ['EUR'] })
        .exactOptional(),
      external_id: z
        .string()
        .meta({ examples: ['subscription_premium'] })
        .exactOptional(),
      plan_code: z
        .string()
        .meta({ examples: ['premium'] })
        .exactOptional(),
      overridden: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      'status[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['pending', 'canceled', 'terminated', 'active', 'incomplete'])),
        )
        .meta({ examples: [['active', 'pending']] })
        .exactOptional(),
      'billing_entity_codes[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
        .exactOptional(),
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      currency: z
        .string()
        .meta({ examples: ['EUR'] })
        .exactOptional(),
      'billing_entity_codes[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
        .exactOptional(),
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
  .input(
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      wallet: WalletBaseInputSchema,
    }),
  )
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
  .input(
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      code: z.string().meta({ examples: ['wallet-code'] }),
    }),
  )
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      code: z.string().meta({ examples: ['wallet-code'] }),
      wallet: z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the wallet.', examples: ['new_name'] })
          .exactOptional(),
        code: z
          .string()
          .nullable()
          .meta({ description: 'The code of the wallet.', examples: ['prepaid'] })
          .exactOptional(),
        priority: z
          .int()
          .min(1)
          .max(50)
          .meta({
            description:
              'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
            examples: [50],
          })
          .exactOptional(),
        expiration_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC). From the moment the usage of an expired wallet is invoiced on its expiration until the wallet is terminated, any update that includes `expiration_at` returns a `422` with code `expiration_already_invoiced`, even when the date is unchanged.',
            examples: ['2022-07-07T23:59:59Z'],
          })
          .exactOptional(),
        invoice_requires_successful_payment: z
          .boolean()
          .meta({
            description:
              'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
            examples: [false],
          })
          .exactOptional(),
        invoice_usage_on_expiration: z
          .boolean()
          .meta({
            description:
              'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. When omitted, the current value is kept.',
            examples: [false],
          })
          .exactOptional(),
        paid_top_up_min_amount_cents: z
          .int()
          .nullable()
          .meta({
            description: 'The minimum amount, in cents, of a single paid top-up transaction.',
            examples: [100],
          })
          .exactOptional(),
        paid_top_up_max_amount_cents: z
          .int()
          .nullable()
          .meta({
            description: 'The maximum amount, in cents, of a single paid top-up transaction.',
            examples: [1000],
          })
          .exactOptional(),
        billing_entity_code: z
          .string()
          .meta({
            description: 'The code of the billing entity associated with the wallet.',
            examples: ['default'],
          })
          .exactOptional(),
        purchase_order_number: z
          .string()
          .nullable()
          .meta({
            description:
              'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
            examples: ['PO-123'],
          })
          .exactOptional(),
        payment_term: z
          .xor([PaymentTermObjectSchema, z.null()])
          .meta({
            description:
              'The structured payment term applied to the invoices generated for wallet top-ups. Send `null` to remove it, so the term of the customer, then of the billing entity, applies.',
          })
          .exactOptional(),
        invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
        recurring_transaction_rules: z
          .array(
            z
              .object({
                lago_id: z
                  .uuid()
                  .meta({
                    description:
                      'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
                    examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                  })
                  .exactOptional(),
                trigger: z
                  .enum(['interval', 'threshold'])
                  .meta({
                    description: 'The trigger. Possible values are `interval` or `threshold`.',
                    examples: ['interval'],
                  }),
                method: z
                  .enum(['fixed', 'target'])
                  .meta({
                    description:
                      'The method used for recurring top-up. Possible values are `fixed` or `target`.',
                    examples: ['target'],
                  })
                  .exactOptional(),
                interval: z
                  .enum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'])
                  .meta({
                    description:
                      'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is set to `interval`.',
                    examples: ['monthly'],
                  })
                  .exactOptional(),
                threshold_credits: z
                  .string()
                  .regex(/^[0-9]+.?[0-9]*$/)
                  .meta({
                    description:
                      'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
                    examples: ['20.0'],
                  })
                  .exactOptional(),
                paid_credits: z
                  .string()
                  .regex(/^[0-9]+.?[0-9]*$/)
                  .nullable()
                  .meta({
                    description:
                      'The number of paid credits. Required only if there is no granted credits.',
                    examples: ['20.0'],
                  })
                  .exactOptional(),
                granted_credits: z
                  .string()
                  .regex(/^[0-9]+.?[0-9]*$/)
                  .nullable()
                  .meta({
                    description:
                      'The number of free granted credits. Required only if there is no paid credits.',
                    examples: ['10.0'],
                  })
                  .exactOptional(),
                grants_target_top_up: z
                  .boolean()
                  .nullable()
                  .meta({
                    description:
                      'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
                    examples: [false],
                  })
                  .exactOptional(),
                started_at: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({
                    description:
                      'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
                    examples: ['2022-08-08T00:00:00Z'],
                  })
                  .exactOptional(),
                expiration_at: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({
                    description:
                      'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
                    examples: ['2023-09-30T23:59:59Z'],
                  })
                  .exactOptional(),
                target_ongoing_balance: z
                  .string()
                  .regex(/^[0-9]+.?[0-9]*$/)
                  .meta({
                    description:
                      'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
                    examples: ['200.0'],
                  })
                  .exactOptional(),
                invoice_requires_successful_payment: z
                  .boolean()
                  .meta({
                    description:
                      'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
                    examples: [false],
                  })
                  .exactOptional(),
                transaction_metadata: z
                  .array(
                    z.object({
                      key: z
                        .string()
                        .meta({ description: 'The unique identifier for the attribute.' })
                        .exactOptional(),
                      value: z
                        .string()
                        .meta({ description: 'The value associated with the key.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
                    examples: [
                      [
                        { key: 'example_key', value: 'example_value' },
                        { key: 'another_key', value: 'another_value' },
                      ],
                    ],
                  })
                  .exactOptional(),
                transaction_name: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
                    examples: ["Tokens for models 'high-fidelity-boost'"],
                  })
                  .exactOptional(),
                purchase_order_number: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
                    examples: ['PO-123'],
                  })
                  .exactOptional(),
                ignore_paid_top_up_limits: z
                  .boolean()
                  .meta({
                    description:
                      'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
                    examples: [false],
                  })
                  .exactOptional(),
                invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
                payment_method: PaymentMethodReferenceSchema.meta({
                  description:
                    'Optional payment method to use for processing recurring top-up payments.',
                }).exactOptional(),
              })
              .meta({
                description: 'Object that represents rule for wallet recurring transactions.',
              }),
          )
          .meta({
            description:
              'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
          })
          .exactOptional(),
        payment_method: PaymentMethodReferenceSchema.meta({
          description: 'Optional payment method to use for processing wallet top-up payments.',
        }).exactOptional(),
        applies_to: z
          .object({
            fee_types: z
              .array(WalletFeeTypeEnumSchema)
              .nullable()
              .meta({
                description:
                  "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
                examples: [['charge']],
              })
              .exactOptional(),
            billable_metric_codes: z
              .array(z.string())
              .nullable()
              .meta({
                description:
                  "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
                examples: [[]],
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
          })
          .exactOptional(),
        metadata: MetadataInputSchema.exactOptional(),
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
  .input(
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      code: z.string().meta({ examples: ['wallet-code'] }),
    }),
  )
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      wallet_code: z.string().meta({ examples: ['wallet-code'] }),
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
  .input(
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      wallet_code: z.string().meta({ examples: ['wallet-code'] }),
    }),
  )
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      wallet_code: z.string().meta({ examples: ['wallet-code'] }),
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      key: z.string().meta({ examples: ['external_id'] }),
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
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
  .input(
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      wallet_code: z.string().meta({ examples: ['wallet-code'] }),
    }),
  )
  .output(z.xor([WalletAlertSchema, WalletAlertsSchema]))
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
  .input(
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      wallet_code: z.string().meta({ examples: ['wallet-code'] }),
    }),
  )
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      code: z.string().meta({ examples: ['balance_threshold_alert'] }),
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      code: z.string().meta({ examples: ['balance_threshold_alert'] }),
      alert: z.intersection(
        AlertBaseInputSchema,
        z.object({
          code: z
            .string()
            .meta({
              description: 'Unique code used to identify the alert.',
              examples: ['wallet_balance_alert'],
            })
            .exactOptional(),
          name: z
            .string()
            .nullable()
            .meta({ description: 'The name of the alert.', examples: ['Wallet Balance Alert'] })
            .exactOptional(),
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      wallet_code: z.string().meta({ examples: ['wallet-code'] }),
      code: z.string().meta({ examples: ['balance_threshold_alert'] }),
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      external_subscription_id: z.string().meta({ examples: ['sub_1234567890'] }),
      apply_taxes: z
        .stringbool()
        .default(true)
        .meta({ examples: [true] })
        .exactOptional(),
      charge_id: z
        .uuid()
        .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
        .exactOptional(),
      charge_code: z
        .string()
        .meta({ examples: ['storage'] })
        .exactOptional(),
      billable_metric_code: z
        .string()
        .meta({ examples: ['storage'] })
        .exactOptional(),
      group: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z.record(z.string(), z.string()).meta({ examples: [{ cloud: 'aws' }] }),
        )
        .exactOptional(),
      filter_by_charge_id: z
        .uuid()
        .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
        .exactOptional(),
      filter_by_charge_code: z
        .string()
        .meta({ examples: ['storage'] })
        .exactOptional(),
      filter_by_group: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z.record(z.string(), z.string()).meta({ examples: [{ cloud: 'aws' }] }),
        )
        .exactOptional(),
      full_usage: z
        .stringbool()
        .default(false)
        .meta({ examples: [true] })
        .exactOptional(),
      filter_by_presentation: z
        .string()
        .meta({ examples: ['["engineering", "operations"]'] })
        .exactOptional(),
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      external_subscription_id: z.string().meta({ examples: ['sub_1234567890'] }),
      apply_taxes: z
        .stringbool()
        .default(true)
        .meta({ examples: [true] })
        .exactOptional(),
      charge_id: z
        .uuid()
        .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
        .exactOptional(),
      charge_code: z
        .string()
        .meta({ examples: ['storage'] })
        .exactOptional(),
      billable_metric_code: z
        .string()
        .meta({ examples: ['storage'] })
        .exactOptional(),
      group: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z.record(z.string(), z.string()).meta({ examples: [{ cloud: 'aws' }] }),
        )
        .exactOptional(),
      filter_by_presentation: z
        .string()
        .meta({ examples: ['["engineering", "operations"]'] })
        .exactOptional(),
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      external_subscription_id: z.string().meta({ examples: ['sub_1234567890'] }),
      billable_metric_code: z
        .string()
        .meta({ examples: ['cpu'] })
        .exactOptional(),
      periods_count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [5] })
        .exactOptional(),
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      external_subscription_id: z.string().meta({ examples: ['sub_1234567890'] }),
      group_by: z.string().meta({ examples: ['team'] }),
      filters: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .record(
              z.string(),
              z.union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ]),
            )
            .meta({ examples: [{ department: 'rnd' }] }),
        )
        .exactOptional(),
      from_datetime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2022-04-01T00:00:00Z'] })
        .exactOptional(),
      to_datetime: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2022-04-30T23:59:59Z'] })
        .exactOptional(),
      'charge_codes[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['tokens']] })
        .exactOptional(),
      split_charge_code: z
        .string()
        .meta({ examples: ['tokens'] })
        .exactOptional(),
      split_filters_offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(20000),
        )
        .default(0)
        .meta({ examples: [10] })
        .exactOptional(),
      search_term: z
        .string()
        .max(100)
        .meta({ examples: ['eng'] })
        .exactOptional(),
      basis: z
        .enum(['units', 'amount'])
        .default('units')
        .meta({ examples: ['amount'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(50)
        .meta({ examples: [20] })
        .exactOptional(),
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
  .input(
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    }),
  )
  .output(z.object({ customer: CustomerCheckoutUrlSchema }))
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
    z.object({
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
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
  .input(
    z.object({
      lago_id: z.uuid().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    }),
  )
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
  .input(
    z.object({
      lago_id: z.uuid().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    }),
  )
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
