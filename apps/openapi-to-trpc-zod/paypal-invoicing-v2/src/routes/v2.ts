import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v2Router = t.router({
  getV2InvoicingInvoices: t.procedure
    .input(
      z.object({
        page: z.int().min(1).max(1000).default(1).exactOptional(),
        page_size: z.int().min(1).max(100).default(20).exactOptional(),
        total_required: z.boolean().default(false).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoices: t.procedure
    .input(InvoiceSchema)
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdSend: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdRemind: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdCancel: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdPayments: t.procedure
    .input(
      z.object({
        invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647),
        type: PaymentTypeSchema.meta({
          description:
            'The payment type in an invoicing flow which can be PayPal or an external cash or check payment.',
          readOnly: true,
        }).exactOptional(),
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
        payment_date: DateNoTimeSchema.meta({
          description:
            'The date when the invoice was paid, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *yyyy*-*MM*-*dd* *z*.',
        }).exactOptional(),
        method: PaymentMethodSchema.meta({
          description:
            'The payment mode or method through which the invoicer can accept the payment.',
        }),
        note: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2000)
          .meta({ description: 'A note associated with an external cash or check payment.' })
          .exactOptional(),
        amount: MoneySchema.meta({
          description:
            'The payment amount to record against the invoice. If you omit this parameter, the total invoice amount is marked as paid. This amount cannot exceed the amount due.',
        }).exactOptional(),
        shipping_info: ContactNameAddressSchema.meta({
          description:
            "The recipient's shipping information. Includes the user's contact information, which includes name and address.",
        }).exactOptional(),
      }),
    )
    .output(PaymentReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionId: t.procedure
    .input(
      z.object({
        invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647),
        transaction_id: z.string().regex(/^.*$/).min(0).max(2147483647),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdRefunds: t.procedure
    .input(
      z.object({
        invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647),
        type: PaymentTypeSchema.meta({
          description:
            'The PayPal refund type. Indicates whether the refund was paid through PayPal or externally in the invoicing flow. The record refund method supports the `EXTERNAL` refund type. The `PAYPAL` refund type is supported for backward compatibility.',
          readOnly: true,
        }).exactOptional(),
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
        refund_date: DateNoTimeSchema.meta({
          description:
            'The date when the invoice was refunded, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, `2014-02-27`.',
        }).exactOptional(),
        amount: MoneySchema.meta({
          description:
            'The amount to record as refunded. If you omit the amount, the total invoice paid amount is recorded as refunded.',
        }).exactOptional(),
        method: PaymentMethodSchema.meta({
          description:
            'The payment mode or method through which the invoicer can accept the payments.',
        }),
      }),
    )
    .output(RefundReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicingInvoicesInvoiceIdRefundsTransactionId: t.procedure
    .input(
      z.object({
        invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647),
        transaction_id: z.string().regex(/^.*$/).min(0).max(2147483647),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdGenerateQrCode: t.procedure
    .input(
      z.object({
        invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647),
        width: z
          .int()
          .min(150)
          .max(500)
          .default(500)
          .meta({
            description:
              'The width, in pixels, of the QR code image. Value is from `150` to `500`.',
          })
          .exactOptional(),
        height: z
          .int()
          .min(150)
          .max(500)
          .default(500)
          .meta({
            description:
              'The height, in pixels, of the QR code image. Value is from `150` to `500`.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingGenerateNextInvoiceNumber: t.procedure
    .input(FetchtypeSchema)
    .output(InvoiceNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicingInvoicesInvoiceId: t.procedure
    .input(z.object({ invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647) }))
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2InvoicingInvoicesInvoiceId: t.procedure
    .input(
      z.object({
        invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647),
        send_to_recipient: z.boolean().default(true).exactOptional(),
        send_to_invoicer: z.boolean().default(true).exactOptional(),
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
        status: InvoiceStatusSchema.meta({ readOnly: true }).exactOptional(),
        detail: InvoiceDetailSchema.meta({
          description:
            'The details of the invoice. Includes the invoice number, date, payment terms, and audit metadata.',
        }),
        invoicer: InvoicerInfoSchema.meta({
          description:
            'The invoicer information. Includes the business name, email, address, phone, fax, tax ID, additional notes, and logo URL.',
        }).exactOptional(),
        primary_recipients: RecipientInfoListSchema.exactOptional(),
        additional_recipients: EmailAddressListSchema.exactOptional(),
        items: ItemListSchema.exactOptional(),
        configuration: ConfigurationSchema.meta({
          description:
            'The invoice configuration details. Includes partial payment, tip, and tax calculated after discount.',
        }).exactOptional(),
        amount: AmountSummaryDetailSchema.meta({
          description:
            'The invoice amount summary of item total, discount, tax total and shipping..',
        }).exactOptional(),
        due_amount: MoneySchema.meta({
          description: 'The due amount, which is the balance amount outstanding after payments.',
          readOnly: true,
        }).exactOptional(),
        gratuity: MoneySchema.meta({
          description: 'The amount paid by the payer as gratuity to the invoicer.',
          readOnly: true,
        }).exactOptional(),
        payments: PaymentsSchema.meta({
          description: 'List of payments registered against the invoice..',
        }).exactOptional(),
        refunds: RefundsSchema.meta({
          description:
            'List of refunds against this invoice. The invoicing refund details includes refund type, date, amount, and method.',
        }).exactOptional(),
        links: LinkDescriptionListSchema.exactOptional(),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicingInvoicesInvoiceId: t.procedure
    .input(z.object({ invoice_id: z.string().regex(/^.*$/).min(0).max(2147483647) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingSearchInvoices: t.procedure
    .input(
      z.object({
        page: z.int().min(1).max(1000).default(1).exactOptional(),
        page_size: z.int().min(1).max(100).default(20).exactOptional(),
        total_required: z.boolean().default(false).exactOptional(),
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
        currency_code: CurrencyCodeSchema.meta({
          description:
            'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
        }).exactOptional(),
        memo: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(500)
          .meta({ description: 'A private bookkeeping memo for the user.' })
          .exactOptional(),
        total_amount_range: AmountRangeSchema.meta({
          description: 'Filters the search by the total amount.',
        }).exactOptional(),
        invoice_date_range: DateRangeSchema.meta({
          description:
            'Filters the search by a date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        }).exactOptional(),
        due_date_range: DateRangeSchema.meta({
          description:
            'Filters the search by a due date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        }).exactOptional(),
        payment_date_range: DateTimeRangeSchema.exactOptional(),
        creation_date_range: DateTimeRangeSchema.meta({
          description:
            'Filters the search by a creation date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicingTemplates: t.procedure
    .input(
      z.object({
        fields: z
          .string()
          .regex(/(?i)^(all|none)$/)
          .min(0)
          .max(2147483647)
          .default('all')
          .exactOptional(),
        page: z.int().min(1).max(1000).default(1).exactOptional(),
        page_size: z.int().min(1).max(100).default(20).exactOptional(),
      }),
    )
    .output(TemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingTemplates: t.procedure
    .input(TemplateSchema)
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicingTemplatesTemplateId: t.procedure
    .input(z.object({ template_id: z.string().regex(/^.*$/).min(0).max(2147483647) }))
    .output(TemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2InvoicingTemplatesTemplateId: t.procedure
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
        template_info: TemplateInfoSchema.meta({
          description:
            'The template details. Includes invoicer business information, invoice recipients, items, and configuration.',
        }).exactOptional(),
        settings: TemplateSettingsSchema.meta({
          description:
            'The template settings. Describes which fields to show or hide when you create an invoice.',
        }).exactOptional(),
        unit_of_measure: UnitOfMeasureSchema.meta({
          description: 'The unit of measure for the template. Value is quantity, hours, or amount.',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicingTemplatesTemplateId: t.procedure
    .input(z.object({ template_id: z.string().regex(/^.*$/).min(0).max(2147483647) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicingAccountingSyncMerchantConnections: t.procedure
    .output(ConnectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicingAccountingSyncInvoicesIdConnections: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
