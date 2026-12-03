import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      external_id: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })),
      ),
      'account_type[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['customer', 'partner'])),
          ),
          v.metadata({ examples: [['customer', 'partner']] }),
        ),
      ),
      'billing_entity_codes[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
        ),
      ),
      search_term: v.optional(v.pipe(v.string(), v.metadata({ examples: ['John Doe'] }))),
      'countries[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CountrySchema),
          ),
          v.metadata({ examples: [['US', 'FR']] }),
        ),
      ),
      'states[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['CA', 'Paris']] }),
        ),
      ),
      'zipcodes[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['10115', '75001']] }),
        ),
      ),
      'currencies[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CurrencySchema),
          ),
          v.metadata({ examples: [['USD', 'EUR']] }),
        ),
      ),
      has_tax_identification_number: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      'metadata[key]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['value'] }))),
      customer_type: v.optional(
        v.pipe(v.picklist(['company', 'individual']), v.metadata({ examples: ['company'] })),
      ),
      has_customer_type: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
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
  .input(
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      status: v.optional(
        v.pipe(v.picklist(['active', 'terminated']), v.metadata({ examples: ['active'] })),
      ),
      'coupon_code[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] }),
        ),
      ),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      applied_coupon_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      issuing_date_from: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2022-07-08'] }),
        ),
      ),
      issuing_date_to: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2022-08-09'] }),
        ),
      ),
      search_term: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Jane'] }))),
      currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['EUR'] }))),
      reason: v.optional(
        v.picklist([
          'product_unsatisfactory',
          'order_change',
          'order_cancellation',
          'fraudulent_charge',
          'duplicated_charge',
          'other',
        ]),
      ),
      credit_status: v.optional(v.picklist(['available', 'consumed', 'voided'])),
      refund_status: v.optional(v.picklist(['pending', 'succeeded', 'failed'])),
      invoice_number: v.optional(v.pipe(v.string(), v.metadata({ examples: ['INV-001-002'] }))),
      purchase_order_number: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PO-123'] }))),
      amount_from: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [9000] }),
        ),
      ),
      amount_to: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [100000] }),
        ),
      ),
      'types[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['credit', 'refund', 'offset'])),
          ),
          v.metadata({ examples: [['credit', 'refund']] }),
        ),
      ),
      self_billed: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      'billing_entity_codes[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
        ),
      ),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      amount_from: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [9000] }),
        ),
      ),
      amount_to: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [100000] }),
        ),
      ),
      issuing_date_from: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2022-07-08'] }),
        ),
      ),
      issuing_date_to: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2022-08-09'] }),
        ),
      ),
      status: v.optional(v.picklist(['draft', 'finalized', 'failed', 'pending', 'voided'])),
      'statuses[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['draft', 'finalized', 'failed', 'pending', 'voided'])),
        ),
      ),
      payment_status: v.optional(v.picklist(['pending', 'failed', 'succeeded'])),
      'payment_statuses[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['pending', 'failed', 'succeeded'])),
        ),
      ),
      payment_overdue: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      search_term: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Jane'] }))),
      payment_dispute_lost: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      invoice_type: v.optional(
        v.picklist([
          'subscription',
          'add_on',
          'credit',
          'one_off',
          'advance_charges',
          'progressive_billing',
        ]),
      ),
      self_billed: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['EUR'] }))),
      partially_paid: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      'settlements[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['payment', 'credit_note'])),
          ),
          v.metadata({ examples: [['payment', 'credit_note']] }),
        ),
      ),
      'billing_entity_codes[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['acme_corp', 'foo_bar']] }),
        ),
      ),
      'metadata[key]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['someValue'] }))),
      purchase_order_number: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PO-123'] }))),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      invoice_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      ),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['EUR'] }))),
      payment_status: v.optional(
        v.pipe(
          v.picklist(['pending', 'failed', 'succeeded']),
          v.metadata({ examples: ['pending'] }),
        ),
      ),
      'billing_entity_codes[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
        ),
      ),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
    }),
  )
  .output(
    v.object({
      customer: v.object({
        portal_url: v.pipe(
          v.string(),
          v.description('An embeddable link for displaying a customer portal'),
          v.metadata({ examples: ['https://app.lago.com/customer-portal/1234567890'] }),
        ),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['EUR'] }))),
      external_id: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['subscription_premium'] })),
      ),
      plan_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['premium'] }))),
      overridden: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      'status[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['pending', 'canceled', 'terminated', 'active', 'incomplete'])),
          ),
          v.metadata({ examples: [['active', 'pending']] }),
        ),
      ),
      'billing_entity_codes[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
        ),
      ),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['EUR'] }))),
      'billing_entity_codes[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
        ),
      ),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
      wallet: v.partial(
        v.object({
          name: v.pipe(
            v.nullable(v.string()),
            v.description('The name of the wallet.'),
            v.metadata({ examples: ['new_name'] }),
          ),
          code: v.pipe(
            v.nullable(v.string()),
            v.description('The code of the wallet.'),
            v.metadata({ examples: ['prepaid'] }),
          ),
          priority: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description(
              'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
            ),
            v.metadata({ examples: [50] }),
          ),
          expiration_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC). From the moment the usage of an expired wallet is invoiced on its expiration until the wallet is terminated, any update that includes `expiration_at` returns a `422` with code `expiration_already_invoiced`, even when the date is unchanged.',
            ),
            v.metadata({ examples: ['2022-07-07T23:59:59Z'] }),
          ),
          invoice_requires_successful_payment: v.pipe(
            v.boolean(),
            v.description(
              'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
            ),
            v.metadata({ examples: [false] }),
          ),
          invoice_usage_on_expiration: v.pipe(
            v.boolean(),
            v.description(
              'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. When omitted, the current value is kept.',
            ),
            v.metadata({ examples: [false] }),
          ),
          paid_top_up_min_amount_cents: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The minimum amount, in cents, of a single paid top-up transaction.'),
            v.metadata({ examples: [100] }),
          ),
          paid_top_up_max_amount_cents: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The maximum amount, in cents, of a single paid top-up transaction.'),
            v.metadata({ examples: [1000] }),
          ),
          billing_entity_code: v.pipe(
            v.string(),
            v.description('The code of the billing entity associated with the wallet.'),
            v.metadata({ examples: ['default'] }),
          ),
          purchase_order_number: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
            ),
            v.metadata({ examples: ['PO-123'] }),
          ),
          payment_term: v.pipe(
            v.union([PaymentTermObjectSchema, v.null()]),
            v.description(
              'The structured payment term applied to the invoices generated for wallet top-ups. Send `null` to remove it, so the term of the customer, then of the billing entity, applies.',
            ),
          ),
          invoice_custom_section: InvoiceCustomSectionInputSchema,
          recurring_transaction_rules: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  lago_id: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description(
                        'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
                      ),
                      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
                    ),
                  ),
                  trigger: v.pipe(
                    v.picklist(['interval', 'threshold']),
                    v.description('The trigger. Possible values are `interval` or `threshold`.'),
                    v.metadata({ examples: ['interval'] }),
                  ),
                  method: v.optional(
                    v.pipe(
                      v.picklist(['fixed', 'target']),
                      v.description(
                        'The method used for recurring top-up. Possible values are `fixed` or `target`.',
                      ),
                      v.metadata({ examples: ['target'] }),
                    ),
                  ),
                  interval: v.optional(
                    v.pipe(
                      v.picklist(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']),
                      v.description(
                        'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is set to `interval`.',
                      ),
                      v.metadata({ examples: ['monthly'] }),
                    ),
                  ),
                  threshold_credits: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
                      v.description(
                        'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
                      ),
                      v.metadata({ examples: ['20.0'] }),
                    ),
                  ),
                  paid_credits: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
                      v.description(
                        'The number of paid credits. Required only if there is no granted credits.',
                      ),
                      v.metadata({ examples: ['20.0'] }),
                    ),
                  ),
                  granted_credits: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
                      v.description(
                        'The number of free granted credits. Required only if there is no paid credits.',
                      ),
                      v.metadata({ examples: ['10.0'] }),
                    ),
                  ),
                  grants_target_top_up: v.optional(
                    v.pipe(
                      v.nullable(v.boolean()),
                      v.description(
                        'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                  ),
                  started_at: v.optional(
                    v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description(
                        'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
                      ),
                      v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
                    ),
                  ),
                  expiration_at: v.optional(
                    v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description(
                        'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
                      ),
                      v.metadata({ examples: ['2023-09-30T23:59:59Z'] }),
                    ),
                  ),
                  target_ongoing_balance: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
                      v.description(
                        'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
                      ),
                      v.metadata({ examples: ['200.0'] }),
                    ),
                  ),
                  invoice_requires_successful_payment: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                  ),
                  transaction_metadata: v.optional(
                    v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            key: v.pipe(
                              v.string(),
                              v.description('The unique identifier for the attribute.'),
                            ),
                            value: v.pipe(
                              v.string(),
                              v.description('The value associated with the key.'),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
                      ),
                      v.metadata({
                        examples: [
                          [
                            { key: 'example_key', value: 'example_value' },
                            { key: 'another_key', value: 'another_value' },
                          ],
                        ],
                      }),
                    ),
                  ),
                  transaction_name: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
                      ),
                      v.metadata({ examples: ["Tokens for models 'high-fidelity-boost'"] }),
                    ),
                  ),
                  purchase_order_number: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
                      ),
                      v.metadata({ examples: ['PO-123'] }),
                    ),
                  ),
                  ignore_paid_top_up_limits: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                  ),
                  invoice_custom_section: v.optional(InvoiceCustomSectionInputSchema),
                  payment_method: v.optional(
                    v.pipe(
                      PaymentMethodReferenceSchema,
                      v.description(
                        'Optional payment method to use for processing recurring top-up payments.',
                      ),
                    ),
                  ),
                }),
                v.description('Object that represents rule for wallet recurring transactions.'),
              ),
            ),
            v.description(
              'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
            ),
          ),
          payment_method: v.pipe(
            PaymentMethodReferenceSchema,
            v.description('Optional payment method to use for processing wallet top-up payments.'),
          ),
          applies_to: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  fee_types: v.pipe(
                    v.nullable(v.array(WalletFeeTypeEnumSchema)),
                    v.description(
                      "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
                    ),
                    v.metadata({ examples: [['charge']] }),
                  ),
                  billable_metric_codes: v.pipe(
                    v.nullable(v.array(v.string())),
                    v.description(
                      "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
                    ),
                    v.metadata({ examples: [[]] }),
                  ),
                }),
              ),
            ),
            v.description(
              'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
            ),
          ),
          metadata: MetadataInputSchema,
        }),
      ),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
      key: v.pipe(v.string(), v.metadata({ examples: ['external_id'] })),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
    }),
  )
  .output(v.union([WalletAlertSchema, WalletAlertsSchema]))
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
      code: v.pipe(v.string(), v.metadata({ examples: ['balance_threshold_alert'] })),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
      code: v.pipe(v.string(), v.metadata({ examples: ['balance_threshold_alert'] })),
      alert: v.intersect([
        AlertBaseInputSchema,
        v.partial(
          v.object({
            code: v.pipe(
              v.string(),
              v.description('Unique code used to identify the alert.'),
              v.metadata({ examples: ['wallet_balance_alert'] }),
            ),
            name: v.pipe(
              v.nullable(v.string()),
              v.description('The name of the alert.'),
              v.metadata({ examples: ['Wallet Balance Alert'] }),
            ),
          }),
        ),
      ]),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
      code: v.pipe(v.string(), v.metadata({ examples: ['balance_threshold_alert'] })),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      external_subscription_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
      apply_taxes: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      charge_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      ),
      charge_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['storage'] }))),
      billable_metric_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['storage'] }))),
      group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.record(v.string(), v.string()),
          v.metadata({ examples: [{ cloud: 'aws' }] }),
        ),
      ),
      filter_by_charge_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      ),
      filter_by_charge_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['storage'] }))),
      filter_by_group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.record(v.string(), v.string()),
          v.metadata({ examples: [{ cloud: 'aws' }] }),
        ),
      ),
      full_usage: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      filter_by_presentation: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['["engineering", "operations"]'] })),
      ),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      external_subscription_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
      apply_taxes: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      charge_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      ),
      charge_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['storage'] }))),
      billable_metric_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['storage'] }))),
      group: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.record(v.string(), v.string()),
          v.metadata({ examples: [{ cloud: 'aws' }] }),
        ),
      ),
      filter_by_presentation: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['["engineering", "operations"]'] })),
      ),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      external_subscription_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
      billable_metric_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['cpu'] }))),
      periods_count: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [5] }),
        ),
      ),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      external_subscription_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
      group_by: v.pipe(v.string(), v.metadata({ examples: ['team'] })),
      filters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.record(
            v.string(),
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
          ),
          v.metadata({ examples: [{ department: 'rnd' }] }),
        ),
      ),
      from_datetime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2022-04-01T00:00:00Z'] }),
        ),
      ),
      to_datetime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2022-04-30T23:59:59Z'] }),
        ),
      ),
      'charge_codes[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['tokens']] }),
        ),
      ),
      split_charge_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tokens'] }))),
      split_filters_offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 20000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(20000),
            ),
            '0',
          ),
          v.metadata({ examples: [10], default: 0 }),
        ),
      ),
      search_term: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.metadata({ examples: ['eng'] })),
      ),
      basis: v.optional(
        v.pipe(
          v.optional(v.picklist(['units', 'amount']), 'units'),
          v.metadata({ examples: ['amount'] }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ examples: [20], default: 50 }),
        ),
      ),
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
    }),
  )
  .output(v.object({ customer: CustomerCheckoutUrlSchema }))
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
    v.object({
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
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
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
    }),
  )
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
