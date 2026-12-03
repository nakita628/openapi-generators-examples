import { os } from '@orpc/server'
import * as z from 'zod'
import {
  InvoiceAccountSchema,
  InvoiceBillingMethodEnumSchema,
  InvoiceItemSchema,
  InvoiceStateEnumSchema,
} from '../components'

export const getBillingCustomers = os
  .route({ method: 'GET', path: '/billing/customers/', tags: ['billing'] })
  .input(
    z.object({
      account: z.string().exactOptional(),
      cursor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingCustomers = os
  .route({ method: 'POST', path: '/billing/customers/', tags: ['billing'], successStatus: 201 })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      braintree_id: z.string().max(36).nullable().exactOptional(),
      company: z.string().max(255).exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      email: z.email().max(254).exactOptional(),
      first_name: z.string().max(255).exactOptional(),
      id: z.uuid().meta({ readOnly: true }),
      last_name: z.string().max(255).exactOptional(),
      payment_method_nonce: z.string().max(250).nullable().exactOptional(),
      phone: z.string().max(14).exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
      vat: z.string().max(20).exactOptional(),
      website: z.string().max(100).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingCustomersId = os
  .route({ method: 'GET', path: '/billing/customers/{id}/', tags: ['billing'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBillingCustomersId = os
  .route({ method: 'PUT', path: '/billing/customers/{id}/', tags: ['billing'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      braintree_id: z.string().max(36).nullable().exactOptional(),
      company: z.string().max(255).exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      email: z.email().max(254).exactOptional(),
      first_name: z.string().max(255).exactOptional(),
      last_name: z.string().max(255).exactOptional(),
      payment_method_nonce: z.string().max(250).nullable().exactOptional(),
      phone: z.string().max(14).exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
      vat: z.string().max(20).exactOptional(),
      website: z.string().max(100).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBillingCustomersId = os
  .route({ method: 'PATCH', path: '/billing/customers/{id}/', tags: ['billing'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url().exactOptional(),
      braintree_id: z.string().max(36).nullable().exactOptional(),
      company: z.string().max(255).exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      email: z.email().max(254).exactOptional(),
      first_name: z.string().max(255).exactOptional(),
      last_name: z.string().max(255).exactOptional(),
      payment_method_nonce: z.string().max(250).nullable().exactOptional(),
      phone: z.string().max(14).exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vat: z.string().max(20).exactOptional(),
      website: z.string().max(100).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingCustomersIdClientToken = os
  .route({ method: 'GET', path: '/billing/customers/{id}/client_token/', tags: ['billing'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingInvoices = os
  .route({ method: 'GET', path: '/billing/invoices/', tags: ['billing'] })
  .input(
    z.object({
      account: z.string().exactOptional(),
      billing_method: z.enum(['braintree', 'invoice', 'stripe']).exactOptional(),
      confirmed_at__date: z.iso.date().exactOptional(),
      confirmed_at__date_or_isnull: z.iso.date().exactOptional(),
      confirmed_at__gt: z.string().exactOptional(),
      confirmed_at__gt_or_isnull: z.string().exactOptional(),
      confirmed_at__gte: z.string().exactOptional(),
      confirmed_at__gte_or_isnull: z.string().exactOptional(),
      confirmed_at__lt: z.string().exactOptional(),
      confirmed_at__lt_or_isnull: z.string().exactOptional(),
      confirmed_at__lte: z.string().exactOptional(),
      confirmed_at__lte_or_isnull: z.string().exactOptional(),
      created_at: z.string().exactOptional(),
      created_at__date: z.iso.date().exactOptional(),
      created_at__date_or_isnull: z.iso.date().exactOptional(),
      created_at__gt: z.string().exactOptional(),
      created_at__gt_or_isnull: z.string().exactOptional(),
      created_at__gte: z.string().exactOptional(),
      created_at__gte_or_isnull: z.string().exactOptional(),
      created_at__lt: z.string().exactOptional(),
      created_at__lt_or_isnull: z.string().exactOptional(),
      created_at__lte: z.string().exactOptional(),
      created_at__lte_or_isnull: z.string().exactOptional(),
      cursor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      ordering: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      state: z.enum(['draft', 'confirmed', 'overdue', 'paid', 'cancelled']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingInvoicesId = os
  .route({ method: 'GET', path: '/billing/invoices/{id}/', tags: ['billing'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBillingInvoicesId = os
  .route({ method: 'PUT', path: '/billing/invoices/{id}/', tags: ['billing'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: InvoiceAccountSchema.meta({ readOnly: true }),
      billing_method: InvoiceBillingMethodEnumSchema.meta({ readOnly: true }),
      confirmed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      confirmed_by: z.url().meta({ readOnly: true }),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      currency: z.string().meta({ readOnly: true }),
      due_date: z.iso.date().nullable().exactOptional(),
      items: z.array(InvoiceItemSchema).meta({ readOnly: true }),
      paid_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      period: z
        .array(z.iso.date())
        .meta({
          description: 'Indicates what period the price was calculated for',
          readOnly: true,
        }),
      pricing: z.uuid().meta({ readOnly: true }),
      state: InvoiceStateEnumSchema.meta({ readOnly: true }),
      total_no_vat: z
        .string()
        .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
        .meta({ readOnly: true }),
      total_vat: z
        .string()
        .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
        .meta({ readOnly: true }),
      total_with_vat: z
        .string()
        .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
        .meta({ readOnly: true }),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
      vat: z.boolean().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBillingInvoicesId = os
  .route({ method: 'PATCH', path: '/billing/invoices/{id}/', tags: ['billing'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: InvoiceAccountSchema.meta({ readOnly: true }).exactOptional(),
      billing_method: InvoiceBillingMethodEnumSchema.meta({ readOnly: true }).exactOptional(),
      confirmed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      confirmed_by: z.url().meta({ readOnly: true }).exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      currency: z.string().meta({ readOnly: true }).exactOptional(),
      due_date: z.iso.date().nullable().exactOptional(),
      items: z.array(InvoiceItemSchema).meta({ readOnly: true }).exactOptional(),
      paid_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      period: z
        .array(z.iso.date())
        .meta({ description: 'Indicates what period the price was calculated for', readOnly: true })
        .exactOptional(),
      pricing: z.uuid().meta({ readOnly: true }).exactOptional(),
      state: InvoiceStateEnumSchema.meta({ readOnly: true }).exactOptional(),
      total_no_vat: z
        .string()
        .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
        .meta({ readOnly: true })
        .exactOptional(),
      total_vat: z
        .string()
        .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
        .meta({ readOnly: true })
        .exactOptional(),
      total_with_vat: z
        .string()
        .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
        .meta({ readOnly: true })
        .exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vat: z.boolean().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingInvoicesIdMarkAsPaid = os
  .route({ method: 'POST', path: '/billing/invoices/{id}/mark_as_paid/', tags: ['billing'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: InvoiceAccountSchema.meta({ readOnly: true }),
      billing_method: InvoiceBillingMethodEnumSchema.meta({ readOnly: true }),
      confirmed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      confirmed_by: z.url().meta({ readOnly: true }),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      currency: z.string().meta({ readOnly: true }),
      due_date: z.iso.date().nullable().exactOptional(),
      items: z.array(InvoiceItemSchema).meta({ readOnly: true }),
      paid_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      period: z
        .array(z.iso.date())
        .meta({
          description: 'Indicates what period the price was calculated for',
          readOnly: true,
        }),
      pricing: z.uuid().meta({ readOnly: true }),
      state: InvoiceStateEnumSchema.meta({ readOnly: true }),
      total_no_vat: z
        .string()
        .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
        .meta({ readOnly: true }),
      total_vat: z
        .string()
        .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
        .meta({ readOnly: true }),
      total_with_vat: z
        .string()
        .regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)
        .meta({ readOnly: true }),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
      vat: z.boolean().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingStripePayments = os
  .route({ method: 'GET', path: '/billing/stripe_payments/', tags: ['billing'] })
  .input(
    z.object({
      billable_account: z.string().exactOptional(),
      cursor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      invoice: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      state: z
        .enum(['draft', 'failed', 'saved', 'settled', 'rejected', 'retried', 'cancelled'])
        .exactOptional(),
      stripe_state: z
        .union([
          z.literal(null),
          z.literal('requires_payment_method'),
          z.literal('requires_confirmation'),
          z.literal('requires_capture'),
          z.literal('requires_action'),
          z.literal('processing'),
          z.literal('succeeded'),
          z.literal('canceled'),
        ])
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingStripePaymentsId = os
  .route({ method: 'GET', path: '/billing/stripe_payments/{id}/', tags: ['billing'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingTransactions = os
  .route({ method: 'GET', path: '/billing/transactions/', tags: ['billing'] })
  .input(
    z.object({
      cursor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      customer: z.string().exactOptional(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      invoice__account: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      state: z
        .enum([
          'draft',
          'failed',
          'saved',
          'settled',
          'rejected',
          'voided',
          'refunded',
          'retried',
          'cancelled',
          'imported',
        ])
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingTransactionsId = os
  .route({ method: 'GET', path: '/billing/transactions/{id}/', tags: ['billing'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
