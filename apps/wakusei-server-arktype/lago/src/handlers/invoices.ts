import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external_customer_id?': type('string'),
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
      'currency?': type('string'),
      'payment_dispute_lost?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'partially_paid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'settlements[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'payment' | 'credit_note'").array(),
      ),
      'invoice_type?': type(
        "'subscription' | 'add_on' | 'credit' | 'one_off' | 'advance_charges' | 'progressive_billing'",
      ),
      'self_billed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ lago_id: type('string.uuid') }))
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
    type({
      lago_id: type('string.uuid'),
      invoice: type({
        'payment_status?': type("'pending' | 'succeeded' | 'failed'").describe(
          'The payment status of the invoice. Possible values are `pending`, `failed` or `succeeded`.',
        ),
        'metadata?': type(
          type({
            'id?': type('string.uuid').describe(
              'The metadata object identifier. Only required when updating existing metadata.',
            ),
            'key?': type('string').describe('The key in the key-value pair of the metadata.'),
            'value?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
              )
              .describe('The value in the key-value pair of the metadata (140 characters max).'),
          }),
        ).array(),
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
  .input(type({ lago_id: type('string.uuid') }))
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
  .input(type({ lago_id: type('string.uuid') }))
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
  .input(type({ lago_id: type('string.uuid') }))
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
  .input(type({ lago_id: type('string.uuid') }))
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
  .input(type({ lago_id: type('string.uuid') }))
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
  .input(type({ lago_id: type('string.uuid') }))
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
  .input(type({ lago_id: type('string.uuid') }))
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
  .input(type({ lago_id: type('string.uuid') }))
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
  .input(type({ lago_id: type('string.uuid'), 'payment_method?': PaymentMethodReferenceSchema }))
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
    type({
      lago_id: type('string.uuid'),
      'generate_credit_note?': type('boolean').describe(
        'Set to `true` to force voiding the invoice and generate a credit note.',
      ),
      'refund_amount?': type('number.integer >= 0').describe(
        'Portion of the invoice amount (in cents) to be refunded to the customer in the generated credit note.',
      ),
      'credit_amount?': type('number.integer >= 0').describe(
        "Portion of the invoice amount (in cents) to be credited to the customer's balance in the generated credit note.",
      ),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
