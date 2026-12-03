import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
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
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      total_required: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      fields: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/(?i)^(all|none)$/),
            v.minCodePoints(0),
            v.maxCodePoints(2147483647),
          ),
          'all',
        ),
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
    v.object({
      invoice_id: v.pipe(
        v.string(),
        v.regex(/^.*$/),
        v.minCodePoints(0),
        v.maxCodePoints(2147483647),
      ),
      subject: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(4000)),
          v.description(
            'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
          ),
        ),
      ),
      note: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(4000)),
          v.description(
            'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
          ),
        ),
      ),
      send_to_invoicer: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates whether to send a copy of the email to the merchant.'),
        ),
      ),
      send_to_recipient: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description('Indicates whether to send a copy of the email to the recipient.'),
        ),
      ),
      additional_recipients: v.optional(EmailAddressListSchema),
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
    v.object({
      invoice_id: v.pipe(
        v.string(),
        v.regex(/^.*$/),
        v.minCodePoints(0),
        v.maxCodePoints(2147483647),
      ),
      subject: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(4000)),
          v.description(
            'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
          ),
        ),
      ),
      note: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(4000)),
          v.description(
            'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
          ),
        ),
      ),
      send_to_invoicer: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates whether to send a copy of the email to the merchant.'),
        ),
      ),
      send_to_recipient: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description('Indicates whether to send a copy of the email to the recipient.'),
        ),
      ),
      additional_recipients: v.optional(EmailAddressListSchema),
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
    v.object({
      invoice_id: v.pipe(
        v.string(),
        v.regex(/^.*$/),
        v.minCodePoints(0),
        v.maxCodePoints(2147483647),
      ),
      subject: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(4000)),
          v.description(
            'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
          ),
        ),
      ),
      note: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(4000)),
          v.description(
            'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
          ),
        ),
      ),
      send_to_invoicer: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates whether to send a copy of the email to the merchant.'),
        ),
      ),
      send_to_recipient: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description('Indicates whether to send a copy of the email to the recipient.'),
        ),
      ),
      additional_recipients: v.optional(EmailAddressListSchema),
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
    v.object({
      invoice_id: v.pipe(
        v.string(),
        v.regex(/^.*$/),
        v.minCodePoints(0),
        v.maxCodePoints(2147483647),
      ),
      type: v.optional(PaymentTypeSchema),
      payment_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(22)),
          v.description(
            'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
          ),
        ),
      ),
      payment_date: v.optional(DateNoTimeSchema),
      method: PaymentMethodSchema,
      note: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2000)),
          v.description('A note associated with an external cash or check payment.'),
        ),
      ),
      amount: v.optional(MoneySchema),
      shipping_info: v.optional(ContactNameAddressSchema),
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
    v.object({
      invoice_id: v.pipe(
        v.string(),
        v.regex(/^.*$/),
        v.minCodePoints(0),
        v.maxCodePoints(2147483647),
      ),
      transaction_id: v.pipe(
        v.string(),
        v.regex(/^.*$/),
        v.minCodePoints(0),
        v.maxCodePoints(2147483647),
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
    v.object({
      invoice_id: v.pipe(
        v.string(),
        v.regex(/^.*$/),
        v.minCodePoints(0),
        v.maxCodePoints(2147483647),
      ),
      type: v.optional(PaymentTypeSchema),
      refund_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(22)),
          v.description(
            'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      refund_date: v.optional(DateNoTimeSchema),
      amount: v.optional(MoneySchema),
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
    v.object({
      invoice_id: v.pipe(
        v.string(),
        v.regex(/^.*$/),
        v.minCodePoints(0),
        v.maxCodePoints(2147483647),
      ),
      transaction_id: v.pipe(
        v.string(),
        v.regex(/^.*$/),
        v.minCodePoints(0),
        v.maxCodePoints(2147483647),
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
    v.object({
      invoice_id: v.pipe(
        v.string(),
        v.regex(/^.*$/),
        v.minCodePoints(0),
        v.maxCodePoints(2147483647),
      ),
      width: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(150), v.maxValue(500)), 500),
          v.description(
            'The width, in pixels, of the QR code image. Value is from `150` to `500`.',
          ),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(150), v.maxValue(500)), 500),
          v.description(
            'The height, in pixels, of the QR code image. Value is from `150` to `500`.',
          ),
        ),
      ),
      action: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/(?i)^(pay|details)$/),
              v.minCodePoints(0),
              v.maxCodePoints(7),
            ),
            'pay',
          ),
          v.description(
            'The type of URL for which to generate a QR code. Valid values are `pay` and `details`.',
          ),
        ),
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
    v.object({
      invoice_id: v.pipe(
        v.string(),
        v.regex(/^.*$/),
        v.minCodePoints(0),
        v.maxCodePoints(2147483647),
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
    v.object({
      invoice_id: v.pipe(
        v.string(),
        v.regex(/^.*$/),
        v.minCodePoints(0),
        v.maxCodePoints(2147483647),
      ),
      send_to_recipient: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      send_to_invoicer: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\s\S]*$/), v.minCodePoints(0), v.maxCodePoints(30)),
          v.description('The ID of the invoice.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      parent_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\s\S]*$/), v.minCodePoints(0), v.maxCodePoints(30)),
          v.description(
            'The parent ID to an invoice that defines the group invoice to which the invoice is related.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      status: v.optional(InvoiceStatusSchema),
      detail: InvoiceDetailSchema,
      invoicer: v.optional(InvoicerInfoSchema),
      primary_recipients: v.optional(RecipientInfoListSchema),
      additional_recipients: v.optional(EmailAddressListSchema),
      items: v.optional(ItemListSchema),
      configuration: v.optional(ConfigurationSchema),
      amount: v.optional(AmountSummaryDetailSchema),
      due_amount: v.optional(MoneySchema),
      gratuity: v.optional(MoneySchema),
      payments: v.optional(PaymentsSchema),
      refunds: v.optional(RefundsSchema),
      links: v.optional(LinkDescriptionListSchema),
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
    v.object({
      invoice_id: v.pipe(
        v.string(),
        v.regex(/^.*$/),
        v.minCodePoints(0),
        v.maxCodePoints(2147483647),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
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
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      total_required: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      recipient_email: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(254)),
          v.description('Filters the search by the email address.'),
        ),
      ),
      recipient_first_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(140)),
          v.description('Filters the search by the recipient first name.'),
        ),
      ),
      recipient_last_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(140)),
          v.description('Filters the search by the recipient last name.'),
        ),
      ),
      recipient_business_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(300)),
          v.description('Filters the search by the recipient business name.'),
        ),
      ),
      invoice_number: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(25)),
          v.description('Filters the search by the invoice number.'),
        ),
      ),
      status: v.optional(InvoiceStatusListSchema),
      reference: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(120)),
          v.description('The reference data. Includes a Purchase Order (PO) number.'),
        ),
      ),
      currency_code: v.optional(CurrencyCodeSchema),
      memo: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(500)),
          v.description('A private bookkeeping memo for the user.'),
        ),
      ),
      total_amount_range: v.optional(AmountRangeSchema),
      invoice_date_range: v.optional(DateRangeSchema),
      due_date_range: v.optional(DateRangeSchema),
      payment_date_range: v.optional(DateTimeRangeSchema),
      creation_date_range: v.optional(DateTimeRangeSchema),
      archived: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether to list merchant-archived invoices in the response. Value is:<ul><li><code>true</code>. Response lists only merchant-archived invoices.</li><li><code>false</code>. Response lists only unarchived invoices.</li><li><code>null</code>. Response lists all invoices.</li></ul>',
          ),
        ),
      ),
      fields: v.optional(FieldsListSchema),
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
    v.object({
      fields: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/(?i)^(all|none)$/),
            v.minCodePoints(0),
            v.maxCodePoints(2147483647),
          ),
          'all',
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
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
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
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
    v.object({
      template_id: v.pipe(
        v.string(),
        v.regex(/^.*$/),
        v.minCodePoints(0),
        v.maxCodePoints(2147483647),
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
    v.object({
      template_id: v.pipe(
        v.string(),
        v.regex(/^.*$/),
        v.minCodePoints(0),
        v.maxCodePoints(2147483647),
      ),
      id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(30)),
          v.description('The ID of the template.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description(
            'The template name.<blockquote><strong>Note:</strong> The template name must be unique.</blockquote>',
          ),
        ),
      ),
      default_template: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this template is the default template. A invoicer can have one default template.',
          ),
        ),
      ),
      template_info: v.optional(TemplateInfoSchema),
      settings: v.optional(TemplateSettingsSchema),
      unit_of_measure: v.optional(UnitOfMeasureSchema),
      standard_template: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this template is a invoicer-created custom template. The system generates non-custom templates.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      links: v.optional(LinkDescriptionListSchema),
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
    v.object({
      template_id: v.pipe(
        v.string(),
        v.regex(/^.*$/),
        v.minCodePoints(0),
        v.maxCodePoints(2147483647),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(24)),
    }),
  )
  .output(InvoiceConnectionDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
