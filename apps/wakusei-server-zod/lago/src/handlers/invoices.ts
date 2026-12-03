import { os } from '@orpc/server'
import * as z from 'zod'
import {
  InvoiceOneOffCreateInputSchema,
  InvoicePaymentUrlSchema,
  InvoicePreviewInputSchema,
  InvoiceSchema,
  InvoicesPaginatedSchema,
  PaymentMethodReferenceSchema,
} from '../components'

export const getInvoices = os
  .route({
    method: 'GET',
    path: '/invoices',
    tags: ['invoices'],
    summary: 'List all invoices',
    description: 'This endpoint is used for retrieving all invoices.',
    successDescription: 'Invoices',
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
      external_customer_id: z
        .string()
        .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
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
      currency: z
        .string()
        .meta({ examples: ['EUR'] })
        .exactOptional(),
      payment_dispute_lost: z
        .stringbool()
        .meta({ examples: [true] })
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

export const postInvoices = os
  .route({
    method: 'POST',
    path: '/invoices',
    tags: ['invoices'],
    summary: 'Create a one-off invoice',
    description: 'This endpoint is used for issuing a one-off invoice.',
    successDescription: 'Invoice created',
  })
  .input(InvoiceOneOffCreateInputSchema)
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesLagoId = os
  .route({
    method: 'GET',
    path: '/invoices/{lago_id}',
    tags: ['invoices'],
    summary: 'Retrieve an invoice',
    description: 'This endpoint is used for retrieving a specific invoice that has been issued.',
    successDescription: 'Invoice',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInvoicesLagoId = os
  .route({
    method: 'PUT',
    path: '/invoices/{lago_id}',
    tags: ['invoices'],
    summary: 'Update an invoice',
    description:
      'This endpoint is used for updating an existing invoice. A voided invoice cannot be updated and returns a `405` error.',
    successDescription: 'Invoice updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInvoicesLagoId = os
  .route({
    method: 'DELETE',
    path: '/invoices/{lago_id}',
    tags: ['invoices'],
    summary: 'Delete a draft invoice',
    description:
      'This endpoint is used for permanently deleting a `draft` invoice. Deleting a draft invoice removes it entirely: it never becomes accounts receivable, consumes no invoice number, and disappears from every list, export, and analytics surface. Only invoices in the `draft` status can be deleted; for a `finalized` invoice, void it instead.',
    successDescription: 'Invoice deleted',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesLagoIdDownload = os
  .route({
    method: 'POST',
    path: '/invoices/{lago_id}/download',
    tags: ['invoices'],
    summary: 'Download an invoice PDF',
    description:
      'This endpoint is used for downloading a specific invoice PDF document. Only `finalized` invoices can be downloaded; any other invoice returns a `404` error.\nWhen the PDF has already been generated, the invoice object is returned and its `file_url` points to the document. When it has not been generated yet, the response is a `200` with an empty body and the generation starts in the background. Call the endpoint again to get the invoice object with its `file_url`.',
    successDescription: 'Invoice PDF',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesLagoIdDownloadXml = os
  .route({
    method: 'POST',
    path: '/invoices/{lago_id}/download_xml',
    tags: ['invoices'],
    summary: 'Download an invoice XML',
    description:
      'This endpoint is used for downloading the e-invoicing XML document of a specific invoice. Only `finalized` invoices can be downloaded; any other invoice returns a `404` error.\nWhen the XML has already been generated, the invoice object is returned and its `xml_url` points to the document. When it has not been generated yet, the response is a `200` with an empty body and the generation starts in the background. Call the endpoint again to get the invoice object with its `xml_url`.',
    successDescription: 'Invoice XML',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInvoicesLagoIdFinalize = os
  .route({
    method: 'PUT',
    path: '/invoices/{lago_id}/finalize',
    tags: ['invoices'],
    summary: 'Finalize a draft invoice',
    description: 'This endpoint is used for finalizing a draft invoice.',
    successDescription: 'Invoice finalized',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesLagoIdLoseDispute = os
  .route({
    method: 'POST',
    path: '/invoices/{lago_id}/lose_dispute',
    tags: ['invoices'],
    summary: 'Mark an invoice payment dispute as lost',
    description: "This endpoint is used for setting invoice's payment dispute as lost.",
    successDescription: 'Invoice payment dispute lost',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInvoicesLagoIdRefresh = os
  .route({
    method: 'PUT',
    path: '/invoices/{lago_id}/refresh',
    tags: ['invoices'],
    summary: 'Refresh a draft invoice',
    description: 'This endpoint is used for refreshing a draft invoice.',
    successDescription: 'Invoice refreshed',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesLagoIdRetry = os
  .route({
    method: 'POST',
    path: '/invoices/{lago_id}/retry',
    tags: ['invoices'],
    summary: 'Retry generation of a failed invoice',
    description: 'This endpoint is used for retrying to generate a failed invoice.',
    successDescription: 'Invoice generation has been retried',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesLagoIdPaymentUrl = os
  .route({
    method: 'POST',
    path: '/invoices/{lago_id}/payment_url',
    tags: ['invoices'],
    summary: 'Generate a payment URL',
    description: 'This endpoint generates a checkout link for a specific invoice.',
    successDescription: 'Payment URL has been generated',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(InvoicePaymentUrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesPreview = os
  .route({
    method: 'POST',
    path: '/invoices/preview',
    tags: ['invoices'],
    summary: 'Create an invoice preview',
    description:
      "This endpoint is used for generating invoice preview. This is a premium feature. Previewing existing subscriptions also needs the invoice preview premium integration; without it the request fails with a `405` and the error code `premium_integration_missing`.\n\nThe payment due date of the preview follows the resolved payment term: the subscription's, then the customer's, then the billing entity's, defaulting to `due_on_receipt`. When several subscriptions are previewed, they must resolve to terms giving the same due date, as subscriptions with different terms are billed on separate invoices; otherwise the request fails with a `422` and the error code `subscription_payment_terms_do_not_match`.\n",
    successDescription: 'Invoice preview created',
  })
  .input(InvoicePreviewInputSchema)
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesLagoIdRetryPayment = os
  .route({
    method: 'POST',
    path: '/invoices/{lago_id}/retry_payment',
    tags: ['invoices'],
    summary: 'Retry an invoice payment',
    description: 'This endpoint resends an invoice for collection and retry a payment.',
    successDescription: 'Invoice payment retried',
  })
  .input(
    z.object({
      lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      payment_method: PaymentMethodReferenceSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesLagoIdVoid = os
  .route({
    method: 'POST',
    path: '/invoices/{lago_id}/void',
    tags: ['invoices'],
    summary: 'Void an invoice',
    description:
      'This endpoint is used for voiding an invoice.\n• When no body parameters are provided, the invoice can be voided only if it is in a `finalized` status and its payment status is NOT `succeeded`.\n• When `generate_credit_note` is provided (optionally with `refund_amount` and/or `credit_amount`), this validation is bypassed: the invoice is forcibly voided and a credit note is generated. If the specified refund/credit amounts do not cover the full invoice total, the remainder is issued on a second credit note that is created and immediately voided.',
    successDescription: 'Invoice voided',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
