import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InvoiceOneOffCreateInputSchema,
  InvoicePaymentUrlSchema,
  InvoicePreviewInputSchema,
  InvoiceSchema,
  InvoicesPaginatedSchema,
  PaymentMethodReferenceSchema,
} from '../components'

const t = initTRPC.create()

export const invoicesRouter = t.router({
  getInvoices: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        amount_from: z
          .int()
          .meta({ examples: [9000] })
          .exactOptional(),
        amount_to: z
          .int()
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
          .array(z.enum(['draft', 'finalized', 'failed', 'pending', 'voided']))
          .exactOptional(),
        payment_status: z.enum(['pending', 'failed', 'succeeded']).exactOptional(),
        'payment_statuses[]': z.array(z.enum(['pending', 'failed', 'succeeded'])).exactOptional(),
        payment_overdue: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['Jane'] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        payment_dispute_lost: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        partially_paid: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        'settlements[]': z
          .array(z.enum(['payment', 'credit_note']))
          .meta({ examples: [['payment', 'credit_note']] })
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
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .array(z.string())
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoices: t.procedure
    .input(InvoiceOneOffCreateInputSchema)
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesLagoId: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoicesLagoId: t.procedure
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        invoice: z.object({
          payment_status: z
            .enum(['pending', 'succeeded', 'failed'])
            .meta({
              description:
                'The payment status of the invoice. Possible values are `pending`, `failed` or `succeeded`.',
              examples: ['succeeded'],
            })
            .exactOptional(),
          metadata: z
            .array(
              z.object({
                id: z
                  .uuid()
                  .meta({
                    description:
                      'The metadata object identifier. Only required when updating existing metadata.',
                    examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                  })
                  .exactOptional(),
                key: z
                  .string()
                  .meta({
                    description: 'The key in the key-value pair of the metadata.',
                    examples: ['digital_ref_id'],
                  })
                  .exactOptional(),
                value: z
                  .string()
                  .max(140)
                  .meta({
                    description:
                      'The value in the key-value pair of the metadata (140 characters max).',
                    examples: ['INV-0123456-98765'],
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvoicesLagoId: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesLagoIdDownload: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesLagoIdDownloadXml: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoicesLagoIdFinalize: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesLagoIdLoseDispute: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoicesLagoIdRefresh: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesLagoIdRetry: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesLagoIdPaymentUrl: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(InvoicePaymentUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesPreview: t.procedure
    .input(InvoicePreviewInputSchema)
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesLagoIdRetryPayment: t.procedure
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        payment_method: PaymentMethodReferenceSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesLagoIdVoid: t.procedure
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        generate_credit_note: z
          .boolean()
          .meta({
            description: 'Set to `true` to force voiding the invoice and generate a credit note.',
            examples: [true],
          })
          .exactOptional(),
        refund_amount: z
          .int()
          .min(0)
          .meta({
            description:
              'Portion of the invoice amount (in cents) to be refunded to the customer in the generated credit note.',
            examples: [2000],
          })
          .exactOptional(),
        credit_amount: z
          .int()
          .min(0)
          .meta({
            description:
              "Portion of the invoice amount (in cents) to be credited to the customer's balance in the generated credit note.",
            examples: [1150],
          })
          .exactOptional(),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
