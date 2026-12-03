import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AmountRangeSchema,
  AmountSummaryDetailSchema,
  ConfigurationSchema,
  ConnectionsSchema,
  ContactNameAddressSchema,
  CurrencyCodeSchema,
  DateNoTimeSchema,
  DateRangeSchema,
  DateTimeRangeSchema,
  EmailAddressListSchema,
  FetchtypeSchema,
  FieldsListSchema,
  InvoiceConnectionDetailsSchema,
  InvoiceDetailSchema,
  InvoiceNumberSchema,
  InvoiceSchema,
  InvoiceStatusListSchema,
  InvoiceStatusSchema,
  InvoicerInfoSchema,
  InvoicesSchema,
  ItemListSchema,
  LinkDescriptionListSchema,
  LinkDescriptionSchema,
  MoneySchema,
  PaymentMethodSchema,
  PaymentReferenceSchema,
  PaymentTypeSchema,
  PaymentsSchema,
  RecipientInfoListSchema,
  RefundReferenceSchema,
  RefundsSchema,
  TemplateInfoSchema,
  TemplateSchema,
  TemplateSettingsSchema,
  TemplatesSchema,
  UnitOfMeasureSchema,
} from '../components'

export const getV2InvoicingInvoices = os
  .route({
    method: 'GET',
    path: '/v2/invoicing/invoices',
    tags: ['invoices'],
    summary: 'List invoices',
    description:
      'Lists invoices. To filter the invoices that appear in the response, you can specify one or more optional query parameters.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists invoices with details.',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'total_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string')
        .and(/(?i)^(all|none)$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    }),
  )
  .output(InvoicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2InvoicingInvoices = os
  .route({
    method: 'POST',
    path: '/v2/invoicing/invoices',
    tags: ['invoices'],
    summary: 'Create draft invoice',
    description:
      'Creates a draft invoice. To move the invoice from a draft to payable state, you must <a href="#invoices_send">send the invoice</a>.<br/><br/>In the JSON request body, include invoice details including merchant information. The <code>invoice</code> object must include an <code>items</code> array.<blockquote><strong>Note:</strong> The merchant that you specify in an invoice must have a PayPal account in good standing.</blockquote>.',
    successStatus: 201,
    successDescription:
      'A successful request returns the HTTP `201 Created` status code. A JSON response body that shows invoice details is returned if you set <code>prefer=return=representation</code>.',
  })
  .input(InvoiceSchema)
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2InvoicingInvoicesInvoiceIdSend = os
  .route({
    method: 'POST',
    path: '/v2/invoicing/invoices/{invoice_id}/send',
    tags: ['invoices'],
    summary: 'Send invoice',
    description:
      'Sends or schedules an invoice, by ID, to be sent to a customer. The action depends on the invoice issue date:<ul><li>If the invoice issue date is current or in the past, sends the invoice immediately.</li><li>If the invoice issue date is in the future, schedules the invoice to be sent on that date.</li></ul>To suppress the merchant\'s email notification, set the `send_to_invoicer` body parameter to `false`. To send the invoice through a share link and not through PayPal, set the <code>send_to_recipient</code> parameter to <code>false</code> in the <code>notification</code> object. The <code>send_to_recipient</code> parameter does not apply to a future issue date because the invoice is scheduled to be sent through PayPal on that date.<blockquote><strong>Notes:</strong><ul><li>After you send an invoice, resending it has no effect.</li><li>To send a notification for updates, <a href="#invoices_update">update the invoice</a> and set the <code>send_to_recipient</code> body parameter to <code>true</code>.</li></ul></blockquote>',
    successDescription:
      'A successful request returns the HTTP `200 OK` when the invoice issue date is current date.',
  })
  .input(
    type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
      'subject?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
        .describe(
          'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
        ),
      'note?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
        .describe(
          'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
        ),
      'send_to_invoicer?': type('boolean').describe(
        'Indicates whether to send a copy of the email to the merchant.',
      ),
      'send_to_recipient?': type('boolean').describe(
        'Indicates whether to send a copy of the email to the recipient.',
      ),
      'additional_recipients?': EmailAddressListSchema,
    }),
  )
  .output(LinkDescriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2InvoicingInvoicesInvoiceIdRemind = os
  .route({
    method: 'POST',
    path: '/v2/invoicing/invoices/{invoice_id}/remind',
    tags: ['invoices'],
    summary: 'Send invoice reminder',
    description:
      'Sends a reminder to the payer about an invoice, by ID. In the JSON request body, include a `notification` object that defines the subject of the reminder and other details. <blockquote><strong>Notes:</strong><ul><li>API caller can send only 2 reminders in a day.</li></ul></blockquote>.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(
    type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
      'subject?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
        .describe(
          'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
        ),
      'note?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
        .describe(
          'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
        ),
      'send_to_invoicer?': type('boolean').describe(
        'Indicates whether to send a copy of the email to the merchant.',
      ),
      'send_to_recipient?': type('boolean').describe(
        'Indicates whether to send a copy of the email to the recipient.',
      ),
      'additional_recipients?': EmailAddressListSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2InvoicingInvoicesInvoiceIdCancel = os
  .route({
    method: 'POST',
    path: '/v2/invoicing/invoices/{invoice_id}/cancel',
    tags: ['invoices'],
    summary: 'Cancel sent invoice',
    description:
      'Cancels a sent invoice, by ID, and, optionally, sends a notification about the cancellation to the payer, merchant, and CC: emails.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(
    type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
      'subject?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
        .describe(
          'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
        ),
      'note?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
        .describe(
          'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
        ),
      'send_to_invoicer?': type('boolean').describe(
        'Indicates whether to send a copy of the email to the merchant.',
      ),
      'send_to_recipient?': type('boolean').describe(
        'Indicates whether to send a copy of the email to the recipient.',
      ),
      'additional_recipients?': EmailAddressListSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2InvoicingInvoicesInvoiceIdPayments = os
  .route({
    method: 'POST',
    path: '/v2/invoicing/invoices/{invoice_id}/payments',
    tags: ['invoices'],
    summary: 'Record payment for invoice',
    description:
      'Records a payment for the invoice. If no payment is due, the invoice is marked as `PAID`. Otherwise, the invoice is marked as `PARTIALLY PAID`.',
    successDescription:
      'A successful request returns the HTTP `200 Created` status code and a reference to the recorded payment.',
  })
  .input(
    type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
      'type?': PaymentTypeSchema,
      'payment_id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
        .describe(
          'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
        ),
      'payment_date?': DateNoTimeSchema,
      method: PaymentMethodSchema,
      'note?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('A note associated with an external cash or check payment.'),
      'amount?': MoneySchema,
      'shipping_info?': ContactNameAddressSchema,
    }),
  )
  .output(PaymentReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionId = os
  .route({
    method: 'DELETE',
    path: '/v2/invoicing/invoices/{invoice_id}/payments/{transaction_id}',
    tags: ['invoices'],
    summary: 'Delete external payment',
    description: 'Deletes an external payment, by invoice ID and transaction ID.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(
    type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
      transaction_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2InvoicingInvoicesInvoiceIdRefunds = os
  .route({
    method: 'POST',
    path: '/v2/invoicing/invoices/{invoice_id}/refunds',
    tags: ['invoices'],
    summary: 'Record refund for invoice',
    description:
      'Records a refund for the invoice. If all payments are refunded, the invoice is marked as `REFUNDED`. Otherwise, the invoice is marked as `PARTIALLY REFUNDED`.',
    successDescription:
      'A successful request returns the HTTP `200 Created` status code and a reference to the recorded refund.',
  })
  .input(
    type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
      'type?': PaymentTypeSchema,
      'refund_id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
        .describe(
          'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
        ),
      'refund_date?': DateNoTimeSchema,
      'amount?': MoneySchema,
      method: PaymentMethodSchema,
    }),
  )
  .output(RefundReferenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2InvoicingInvoicesInvoiceIdRefundsTransactionId = os
  .route({
    method: 'DELETE',
    path: '/v2/invoicing/invoices/{invoice_id}/refunds/{transaction_id}',
    tags: ['invoices'],
    summary: 'Delete external refund',
    description: 'Deletes an external refund, by invoice ID and transaction ID.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(
    type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
      transaction_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2InvoicingInvoicesInvoiceIdGenerateQrCode = os
  .route({
    method: 'POST',
    path: '/v2/invoicing/invoices/{invoice_id}/generate-qr-code',
    tags: ['invoices'],
    summary: 'Generate QR code',
    description:
      'Generates a QR code for an invoice, by ID. The QR code is a PNG image in <a href="https://www.base64encode.org/">Base64-encoded</a> format that corresponds to the invoice ID. You can generate a QR code for an invoice and add it to a paper or PDF invoice. When customers use their mobile devices to scan the QR code, they are redirected to the PayPal mobile payment flow where they can view the invoice and pay online with PayPal or a credit card. Before you get a QR code, you must <a href="#invoices_create">create an invoice</a> and <a href="#invoices_send">send an invoice</a> to move the invoice from a draft to payable state. Do not include an email address if you do not want the invoice emailed.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows the QR code as a PNG image.',
  })
  .input(
    type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
      'width?': type('number.integer >= 150 & number.integer <= 500').describe(
        'The width, in pixels, of the QR code image. Value is from `150` to `500`.',
      ),
      'height?': type('number.integer >= 150 & number.integer <= 500').describe(
        'The height, in pixels, of the QR code image. Value is from `150` to `500`.',
      ),
      'action?': type('string')
        .and(/(?i)^(pay|details)$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))
        .describe(
          'The type of URL for which to generate a QR code. Valid values are `pay` and `details`.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2InvoicingGenerateNextInvoiceNumber = os
  .route({
    method: 'POST',
    path: '/v2/invoicing/generate-next-invoice-number',
    tags: ['invoices'],
    summary: 'Generate invoice number',
    description:
      'Generates the next invoice number that is available to the merchant. The next invoice number uses the prefix and suffix from the last invoice number and increments the number by one. For example, the next invoice number after `INVOICE-1234` is `INVOICE-1235`.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows the next invoice number.',
  })
  .input(FetchtypeSchema)
  .output(InvoiceNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2InvoicingInvoicesInvoiceId = os
  .route({
    method: 'GET',
    path: '/v2/invoicing/invoices/{invoice_id}',
    tags: ['invoices'],
    summary: 'Show invoice details',
    description: 'Shows details for an invoice, by ID.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows invoice details.',
  })
  .input(
    type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2InvoicingInvoicesInvoiceId = os
  .route({
    method: 'PUT',
    path: '/v2/invoicing/invoices/{invoice_id}',
    tags: ['invoices'],
    summary: 'Fully update invoice',
    description:
      'Fully updates an invoice, by ID. In the JSON request body, include a complete `invoice` object. This call does not support partial updates. <blockquote><strong>Notes:</strong><ul><li>API caller can change/modify recipient only 2 times in 72 hours.</li></ul></blockquote>.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code. A JSON response body that shows invoice details is returned if you set <code>prefer=return=representation</code>.',
  })
  .input(
    type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
      'send_to_recipient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'send_to_invoicer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('string')
        .and(/^[\s\S]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('The ID of the invoice.'),
      'parent_id?': type('string')
        .and(/^[\s\S]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe(
          'The parent ID to an invoice that defines the group invoice to which the invoice is related.',
        ),
      'status?': InvoiceStatusSchema,
      detail: InvoiceDetailSchema,
      'invoicer?': InvoicerInfoSchema,
      'primary_recipients?': RecipientInfoListSchema,
      'additional_recipients?': EmailAddressListSchema,
      'items?': ItemListSchema,
      'configuration?': ConfigurationSchema,
      'amount?': AmountSummaryDetailSchema,
      'due_amount?': MoneySchema,
      'gratuity?': MoneySchema,
      'payments?': PaymentsSchema,
      'refunds?': RefundsSchema,
      'links?': LinkDescriptionListSchema,
    }),
  )
  .output(InvoiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2InvoicingInvoicesInvoiceId = os
  .route({
    method: 'DELETE',
    path: '/v2/invoicing/invoices/{invoice_id}',
    tags: ['invoices'],
    summary: 'Delete invoice',
    description:
      'Deletes a draft or scheduled invoice, by ID. Deletes invoices in the draft or scheduled state only. For invoices that have already been sent, you can <a href="/docs/api/invoicing/v2/#invoices_cancel">cancel the invoice</a>. After you delete a draft or scheduled invoice, you can no longer use it or show its details. However, you can reuse its invoice number.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(
    type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2InvoicingSearchInvoices = os
  .route({
    method: 'POST',
    path: '/v2/invoicing/search-invoices',
    tags: ['search-invoices'],
    summary: 'Search for invoices',
    description:
      'Searches for and lists invoices that match search criteria. If you pass multiple criteria, the response lists invoices that match all criteria.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists the invoices that match the search criteria.',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'total_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'recipient_email?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
        .describe('Filters the search by the email address.'),
      'recipient_first_name?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe('Filters the search by the recipient first name.'),
      'recipient_last_name?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe('Filters the search by the recipient last name.'),
      'recipient_business_name?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe('Filters the search by the recipient business name.'),
      'invoice_number?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
        .describe('Filters the search by the invoice number.'),
      'status?': InvoiceStatusListSchema,
      'reference?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
        .describe('The reference data. Includes a Purchase Order (PO) number.'),
      'currency_code?': CurrencyCodeSchema,
      'memo?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('A private bookkeeping memo for the user.'),
      'total_amount_range?': AmountRangeSchema,
      'invoice_date_range?': DateRangeSchema,
      'due_date_range?': DateRangeSchema,
      'payment_date_range?': DateTimeRangeSchema,
      'creation_date_range?': DateTimeRangeSchema,
      'archived?': type('boolean').describe(
        'Indicates whether to list merchant-archived invoices in the response. Value is:<ul><li><code>true</code>. Response lists only merchant-archived invoices.</li><li><code>false</code>. Response lists only unarchived invoices.</li><li><code>null</code>. Response lists all invoices.</li></ul>',
      ),
      'fields?': FieldsListSchema,
    }),
  )
  .output(InvoicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2InvoicingTemplates = os
  .route({
    method: 'GET',
    path: '/v2/invoicing/templates',
    tags: ['templates'],
    summary: 'List templates',
    description:
      "Lists merchant-created templates with associated details. The associated details include the emails, addresses, and phone numbers from the user's PayPal profile.<br/>The user can select which values to show in the business information section of their template.",
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists invoices.',
  })
  .input(
    type({
      'fields?': type('string')
        .and(/(?i)^(all|none)$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(TemplatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2InvoicingTemplates = os
  .route({
    method: 'POST',
    path: '/v2/invoicing/templates',
    tags: ['templates'],
    summary: 'Create template',
    description:
      'Creates an invoice template. You can use details from this template to create an invoice. You can create up to 50 templates.<blockquote><strong>Note:</strong> Every merchant starts with three PayPal system templates that are optimized for the unit type billed. The template includes `Quantity`, `Hours`, and `Amount`.</blockquote>',
    successStatus: 201,
    successDescription:
      'A successful request returns the HTTP `201 Created` status code. A JSON response body that shows template details is returned if you set <code>prefer=return=representation</code>.',
  })
  .input(TemplateSchema)
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2InvoicingTemplatesTemplateId = os
  .route({
    method: 'GET',
    path: '/v2/invoicing/templates/{template_id}',
    tags: ['templates'],
    summary: 'Show template details',
    description: 'Shows details for a template, by ID.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows template details.',
  })
  .input(
    type({
      template_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    }),
  )
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2InvoicingTemplatesTemplateId = os
  .route({
    method: 'PUT',
    path: '/v2/invoicing/templates/{template_id}',
    tags: ['templates'],
    summary: 'Fully update template',
    description:
      'Fully updates a template, by ID. In the JSON request body, include a complete `template` object. This call does not support partial updates.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code. A JSON response body that shows template details is returned if you set <code>prefer=return=representation</code>.',
  })
  .input(
    type({
      template_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
      'id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('The ID of the template.'),
      'name?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'The template name.<blockquote><strong>Note:</strong> The template name must be unique.</blockquote>',
        ),
      'default_template?': type('boolean').describe(
        'Indicates whether this template is the default template. A invoicer can have one default template.',
      ),
      'template_info?': TemplateInfoSchema,
      'settings?': TemplateSettingsSchema,
      'unit_of_measure?': UnitOfMeasureSchema,
      'standard_template?': type('boolean').describe(
        'Indicates whether this template is a invoicer-created custom template. The system generates non-custom templates.',
      ),
      'links?': LinkDescriptionListSchema,
    }),
  )
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2InvoicingTemplatesTemplateId = os
  .route({
    method: 'DELETE',
    path: '/v2/invoicing/templates/{template_id}',
    tags: ['templates'],
    summary: 'Delete template',
    description: 'Deletes a template, by ID.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(
    type({
      template_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2InvoicingAccountingSyncMerchantConnections = os
  .route({
    method: 'GET',
    path: '/v2/invoicing/accounting-sync/merchant/connections',
    tags: ['connections'],
    summary: 'List Connections.',
    description: 'Lists connections to accounting platforms per merchant.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body.',
  })
  .output(ConnectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2InvoicingAccountingSyncInvoicesIdConnections = os
  .route({
    method: 'GET',
    path: '/v2/invoicing/accounting-sync/invoices/{id}/connections',
    tags: ['invoice-connection-details'],
    summary: 'List Connection Status for an Invoice.',
    description: 'Lists connections to accounting platforms per invoice.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters')),
    }),
  )
  .output(InvoiceConnectionDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
