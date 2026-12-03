import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BraintreeCustomerSchema,
  BraintreeTransactionSchema,
  InvoiceAccountSchema,
  InvoiceBillingMethodEnumSchema,
  InvoiceItemSchema,
  InvoiceSchema,
  InvoiceStateEnumSchema,
  PaginatedBraintreeCustomerListSchema,
  PaginatedBraintreeTransactionListSchema,
  PaginatedInvoiceListSchema,
  PaginatedStripePaymentListSchema,
  StripePaymentSchema,
} from '../components'

const t = initTRPC.create()

export const billingRouter = t.router({
  getBillingCustomers: t.procedure
    .input(
      z.object({
        account: z.string().exactOptional(),
        cursor: z.int().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(PaginatedBraintreeCustomerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingCustomers: t.procedure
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
    .output(BraintreeCustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingCustomersId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(BraintreeCustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillingCustomersId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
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
    .output(BraintreeCustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBillingCustomersId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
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
    .output(BraintreeCustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingCustomersIdClientToken: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(BraintreeCustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingInvoices: t.procedure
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
        cursor: z.int().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        state: z.enum(['draft', 'confirmed', 'overdue', 'paid', 'cancelled']).exactOptional(),
      }),
    )
    .output(PaginatedInvoiceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingInvoicesId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillingInvoicesId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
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
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBillingInvoicesId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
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
          .meta({
            description: 'Indicates what period the price was calculated for',
            readOnly: true,
          })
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
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingInvoicesIdMarkAsPaid: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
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
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingStripePayments: t.procedure
    .input(
      z.object({
        billable_account: z.string().exactOptional(),
        cursor: z.int().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        invoice: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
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
    .output(PaginatedStripePaymentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingStripePaymentsId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(StripePaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingTransactions: t.procedure
    .input(
      z.object({
        cursor: z.int().exactOptional(),
        customer: z.string().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        invoice__account: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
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
    .output(PaginatedBraintreeTransactionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingTransactionsId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(BraintreeTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
