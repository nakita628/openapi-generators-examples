import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(1)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
      total_required: z.stringbool().default(false).exactOptional(),
      fields: z
        .string()
        .regex(/(?i)^(all|none)$/)
        .min(0)
        .max(2147483647)
        .default('all')
        .exactOptional(),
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
    z.object({
      invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647),
      subject: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(4000)
        .meta({
          description:
            'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
        })
        .exactOptional(),
      note: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(4000)
        .meta({
          description:
            'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
        })
        .exactOptional(),
      send_to_invoicer: z
        .boolean()
        .default(false)
        .meta({ description: 'Indicates whether to send a copy of the email to the merchant.' })
        .exactOptional(),
      send_to_recipient: z
        .boolean()
        .default(true)
        .meta({ description: 'Indicates whether to send a copy of the email to the recipient.' })
        .exactOptional(),
      additional_recipients: EmailAddressListSchema.exactOptional(),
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
    z.object({
      invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647),
      subject: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(4000)
        .meta({
          description:
            'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
        })
        .exactOptional(),
      note: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(4000)
        .meta({
          description:
            'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
        })
        .exactOptional(),
      send_to_invoicer: z
        .boolean()
        .default(false)
        .meta({ description: 'Indicates whether to send a copy of the email to the merchant.' })
        .exactOptional(),
      send_to_recipient: z
        .boolean()
        .default(true)
        .meta({ description: 'Indicates whether to send a copy of the email to the recipient.' })
        .exactOptional(),
      additional_recipients: EmailAddressListSchema.exactOptional(),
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
    z.object({
      invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647),
      subject: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(4000)
        .meta({
          description:
            'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
        })
        .exactOptional(),
      note: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(4000)
        .meta({
          description:
            'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
        })
        .exactOptional(),
      send_to_invoicer: z
        .boolean()
        .default(false)
        .meta({ description: 'Indicates whether to send a copy of the email to the merchant.' })
        .exactOptional(),
      send_to_recipient: z
        .boolean()
        .default(true)
        .meta({ description: 'Indicates whether to send a copy of the email to the recipient.' })
        .exactOptional(),
      additional_recipients: EmailAddressListSchema.exactOptional(),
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
    z.object({
      invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647),
      type: PaymentTypeSchema.exactOptional(),
      payment_id: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(22)
        .meta({
          description:
            'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
        })
        .exactOptional(),
      payment_date: DateNoTimeSchema.exactOptional(),
      method: PaymentMethodSchema,
      note: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(2000)
        .meta({ description: 'A note associated with an external cash or check payment.' })
        .exactOptional(),
      amount: MoneySchema.exactOptional(),
      shipping_info: ContactNameAddressSchema.exactOptional(),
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
    z.object({
      invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647),
      transaction_id: z.string().regex(/^.*$/).min(0).max(2147483647),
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
    z.object({
      invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647),
      type: PaymentTypeSchema.exactOptional(),
      refund_id: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(22)
        .meta({
          description:
            'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
          readOnly: true,
        })
        .exactOptional(),
      refund_date: DateNoTimeSchema.exactOptional(),
      amount: MoneySchema.exactOptional(),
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
    z.object({
      invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647),
      transaction_id: z.string().regex(/^.*$/).min(0).max(2147483647),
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
    z.object({
      invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647),
      width: z
        .int()
        .min(150)
        .max(500)
        .default(500)
        .meta({
          description: 'The width, in pixels, of the QR code image. Value is from `150` to `500`.',
        })
        .exactOptional(),
      height: z
        .int()
        .min(150)
        .max(500)
        .default(500)
        .meta({
          description: 'The height, in pixels, of the QR code image. Value is from `150` to `500`.',
        })
        .exactOptional(),
      action: z
        .string()
        .regex(/(?i)^(pay|details)$/)
        .min(0)
        .max(7)
        .default('pay')
        .meta({
          description:
            'The type of URL for which to generate a QR code. Valid values are `pay` and `details`.',
        })
        .exactOptional(),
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
  .input(z.object({ invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647) }))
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
    z.object({
      invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647),
      send_to_recipient: z.stringbool().default(true).exactOptional(),
      send_to_invoicer: z.stringbool().default(true).exactOptional(),
      id: z
        .string()
        .regex(/^[\s\S]*$/)
        .min(0)
        .max(30)
        .meta({ description: 'The ID of the invoice.', readOnly: true })
        .exactOptional(),
      parent_id: z
        .string()
        .regex(/^[\s\S]*$/)
        .min(0)
        .max(30)
        .meta({
          description:
            'The parent ID to an invoice that defines the group invoice to which the invoice is related.',
          readOnly: true,
        })
        .exactOptional(),
      status: InvoiceStatusSchema.exactOptional(),
      detail: InvoiceDetailSchema,
      invoicer: InvoicerInfoSchema.exactOptional(),
      primary_recipients: RecipientInfoListSchema.exactOptional(),
      additional_recipients: EmailAddressListSchema.exactOptional(),
      items: ItemListSchema.exactOptional(),
      configuration: ConfigurationSchema.exactOptional(),
      amount: AmountSummaryDetailSchema.exactOptional(),
      due_amount: MoneySchema.exactOptional(),
      gratuity: MoneySchema.exactOptional(),
      payments: PaymentsSchema.exactOptional(),
      refunds: RefundsSchema.exactOptional(),
      links: LinkDescriptionListSchema.exactOptional(),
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
  .input(z.object({ invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647) }))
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(1)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
      total_required: z.stringbool().default(false).exactOptional(),
      recipient_email: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(254)
        .meta({ description: 'Filters the search by the email address.' })
        .exactOptional(),
      recipient_first_name: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(140)
        .meta({ description: 'Filters the search by the recipient first name.' })
        .exactOptional(),
      recipient_last_name: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(140)
        .meta({ description: 'Filters the search by the recipient last name.' })
        .exactOptional(),
      recipient_business_name: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(300)
        .meta({ description: 'Filters the search by the recipient business name.' })
        .exactOptional(),
      invoice_number: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(25)
        .meta({ description: 'Filters the search by the invoice number.' })
        .exactOptional(),
      status: InvoiceStatusListSchema.exactOptional(),
      reference: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(120)
        .meta({ description: 'The reference data. Includes a Purchase Order (PO) number.' })
        .exactOptional(),
      currency_code: CurrencyCodeSchema.exactOptional(),
      memo: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(500)
        .meta({ description: 'A private bookkeeping memo for the user.' })
        .exactOptional(),
      total_amount_range: AmountRangeSchema.exactOptional(),
      invoice_date_range: DateRangeSchema.exactOptional(),
      due_date_range: DateRangeSchema.exactOptional(),
      payment_date_range: DateTimeRangeSchema.exactOptional(),
      creation_date_range: DateTimeRangeSchema.exactOptional(),
      archived: z
        .boolean()
        .meta({
          description:
            'Indicates whether to list merchant-archived invoices in the response. Value is:<ul><li><code>true</code>. Response lists only merchant-archived invoices.</li><li><code>false</code>. Response lists only unarchived invoices.</li><li><code>null</code>. Response lists all invoices.</li></ul>',
        })
        .exactOptional(),
      fields: FieldsListSchema.exactOptional(),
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
    z.object({
      fields: z
        .string()
        .regex(/(?i)^(all|none)$/)
        .min(0)
        .max(2147483647)
        .default('all')
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(1)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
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
  .input(z.object({ template_id: z.string().regex(/^.*$/).min(0).max(2147483647) }))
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
    z.object({
      template_id: z.string().regex(/^.*$/).min(0).max(2147483647),
      id: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(30)
        .meta({ description: 'The ID of the template.', readOnly: true })
        .exactOptional(),
      name: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(1)
        .max(500)
        .meta({
          description:
            'The template name.<blockquote><strong>Note:</strong> The template name must be unique.</blockquote>',
        })
        .exactOptional(),
      default_template: z
        .boolean()
        .meta({
          description:
            'Indicates whether this template is the default template. A invoicer can have one default template.',
        })
        .exactOptional(),
      template_info: TemplateInfoSchema.exactOptional(),
      settings: TemplateSettingsSchema.exactOptional(),
      unit_of_measure: UnitOfMeasureSchema.exactOptional(),
      standard_template: z
        .boolean()
        .meta({
          description:
            'Indicates whether this template is a invoicer-created custom template. The system generates non-custom templates.',
          readOnly: true,
        })
        .exactOptional(),
      links: LinkDescriptionListSchema.exactOptional(),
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
  .input(z.object({ template_id: z.string().regex(/^.*$/).min(0).max(2147483647) }))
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
    z.object({
      id: z
        .string()
        .regex(/^[0-9]+$/)
        .min(1)
        .max(24),
    }),
  )
  .output(InvoiceConnectionDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
