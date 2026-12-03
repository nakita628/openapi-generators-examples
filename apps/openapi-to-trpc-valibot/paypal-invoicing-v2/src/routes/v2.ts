import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v2Router = t.router({
  getV2InvoicingInvoices: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 1),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        total_required: v.optional(v.boolean(), false),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(?i)^(all|none)$/),
            v.minCodePoints(0),
            v.maxCodePoints(2147483647),
          ),
          'all',
        ),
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
        send_to_invoicer: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates whether to send a copy of the email to the merchant.'),
        ),
        send_to_recipient: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Indicates whether to send a copy of the email to the recipient.'),
        ),
        additional_recipients: v.optional(EmailAddressListSchema),
      }),
    )
    .output(LinkDescriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdRemind: t.procedure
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
        send_to_invoicer: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates whether to send a copy of the email to the merchant.'),
        ),
        send_to_recipient: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Indicates whether to send a copy of the email to the recipient.'),
        ),
        additional_recipients: v.optional(EmailAddressListSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdCancel: t.procedure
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
        send_to_invoicer: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates whether to send a copy of the email to the merchant.'),
        ),
        send_to_recipient: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Indicates whether to send a copy of the email to the recipient.'),
        ),
        additional_recipients: v.optional(EmailAddressListSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdPayments: t.procedure
    .input(
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
        type: v.optional(
          v.pipe(
            PaymentTypeSchema,
            v.description(
              'The payment type in an invoicing flow which can be PayPal or an external cash or check payment.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        payment_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(22)),
            v.description(
              'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
            ),
          ),
        ),
        payment_date: v.optional(
          v.pipe(
            DateNoTimeSchema,
            v.description(
              'The date when the invoice was paid, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *yyyy*-*MM*-*dd* *z*.',
            ),
          ),
        ),
        method: v.pipe(
          PaymentMethodSchema,
          v.description(
            'The payment mode or method through which the invoicer can accept the payment.',
          ),
        ),
        note: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2000)),
            v.description('A note associated with an external cash or check payment.'),
          ),
        ),
        amount: v.optional(
          v.pipe(
            MoneySchema,
            v.description(
              'The payment amount to record against the invoice. If you omit this parameter, the total invoice amount is marked as paid. This amount cannot exceed the amount due.',
            ),
          ),
        ),
        shipping_info: v.optional(
          v.pipe(
            ContactNameAddressSchema,
            v.description(
              "The recipient's shipping information. Includes the user's contact information, which includes name and address.",
            ),
          ),
        ),
      }),
    )
    .output(PaymentReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdRefunds: t.procedure
    .input(
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
        type: v.optional(
          v.pipe(
            PaymentTypeSchema,
            v.description(
              'The PayPal refund type. Indicates whether the refund was paid through PayPal or externally in the invoicing flow. The record refund method supports the `EXTERNAL` refund type. The `PAYPAL` refund type is supported for backward compatibility.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        refund_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(22)),
            v.description(
              'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        refund_date: v.optional(
          v.pipe(
            DateNoTimeSchema,
            v.description(
              'The date when the invoice was refunded, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, `2014-02-27`.',
            ),
          ),
        ),
        amount: v.optional(
          v.pipe(
            MoneySchema,
            v.description(
              'The amount to record as refunded. If you omit the amount, the total invoice paid amount is recorded as refunded.',
            ),
          ),
        ),
        method: v.pipe(
          PaymentMethodSchema,
          v.description(
            'The payment mode or method through which the invoicer can accept the payments.',
          ),
        ),
      }),
    )
    .output(RefundReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicingInvoicesInvoiceIdRefundsTransactionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdGenerateQrCode: t.procedure
    .input(
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
        width: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(150), v.maxValue(500)), 500),
          v.description(
            'The width, in pixels, of the QR code image. Value is from `150` to `500`.',
          ),
        ),
        height: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(150), v.maxValue(500)), 500),
          v.description(
            'The height, in pixels, of the QR code image. Value is from `150` to `500`.',
          ),
        ),
        action: v.pipe(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2InvoicingInvoicesInvoiceId: t.procedure
    .input(
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(/^.*$/),
          v.minCodePoints(0),
          v.maxCodePoints(2147483647),
        ),
        send_to_recipient: v.optional(v.boolean(), true),
        send_to_invoicer: v.optional(v.boolean(), true),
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
        status: v.optional(v.pipe(InvoiceStatusSchema, v.metadata({ readOnly: true }))),
        detail: v.pipe(
          InvoiceDetailSchema,
          v.description(
            'The details of the invoice. Includes the invoice number, date, payment terms, and audit metadata.',
          ),
        ),
        invoicer: v.optional(
          v.pipe(
            InvoicerInfoSchema,
            v.description(
              'The invoicer information. Includes the business name, email, address, phone, fax, tax ID, additional notes, and logo URL.',
            ),
          ),
        ),
        primary_recipients: v.optional(RecipientInfoListSchema),
        additional_recipients: v.optional(EmailAddressListSchema),
        items: v.optional(ItemListSchema),
        configuration: v.optional(
          v.pipe(
            ConfigurationSchema,
            v.description(
              'The invoice configuration details. Includes partial payment, tip, and tax calculated after discount.',
            ),
          ),
        ),
        amount: v.optional(
          v.pipe(
            AmountSummaryDetailSchema,
            v.description(
              'The invoice amount summary of item total, discount, tax total and shipping..',
            ),
          ),
        ),
        due_amount: v.optional(
          v.pipe(
            MoneySchema,
            v.description(
              'The due amount, which is the balance amount outstanding after payments.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        gratuity: v.optional(
          v.pipe(
            MoneySchema,
            v.description('The amount paid by the payer as gratuity to the invoicer.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        payments: v.optional(
          v.pipe(
            PaymentsSchema,
            v.description('List of payments registered against the invoice..'),
          ),
        ),
        refunds: v.optional(
          v.pipe(
            RefundsSchema,
            v.description(
              'List of refunds against this invoice. The invoicing refund details includes refund type, date, amount, and method.',
            ),
          ),
        ),
        links: v.optional(LinkDescriptionListSchema),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicingInvoicesInvoiceId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingSearchInvoices: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 1),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        total_required: v.optional(v.boolean(), false),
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
        currency_code: v.optional(
          v.pipe(
            CurrencyCodeSchema,
            v.description(
              'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
            ),
          ),
        ),
        memo: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(500)),
            v.description('A private bookkeeping memo for the user.'),
          ),
        ),
        total_amount_range: v.optional(
          v.pipe(AmountRangeSchema, v.description('Filters the search by the total amount.')),
        ),
        invoice_date_range: v.optional(
          v.pipe(
            DateRangeSchema,
            v.description(
              'Filters the search by a date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            ),
          ),
        ),
        due_date_range: v.optional(
          v.pipe(
            DateRangeSchema,
            v.description(
              'Filters the search by a due date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            ),
          ),
        ),
        payment_date_range: v.optional(DateTimeRangeSchema),
        creation_date_range: v.optional(
          v.pipe(
            DateTimeRangeSchema,
            v.description(
              'Filters the search by a creation date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            ),
          ),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicingTemplates: t.procedure
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(?i)^(all|none)$/),
            v.minCodePoints(0),
            v.maxCodePoints(2147483647),
          ),
          'all',
        ),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 1),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2InvoicingTemplatesTemplateId: t.procedure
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
        template_info: v.optional(
          v.pipe(
            TemplateInfoSchema,
            v.description(
              'The template details. Includes invoicer business information, invoice recipients, items, and configuration.',
            ),
          ),
        ),
        settings: v.optional(
          v.pipe(
            TemplateSettingsSchema,
            v.description(
              'The template settings. Describes which fields to show or hide when you create an invoice.',
            ),
          ),
        ),
        unit_of_measure: v.optional(
          v.pipe(
            UnitOfMeasureSchema,
            v.description(
              'The unit of measure for the template. Value is quantity, hours, or amount.',
            ),
          ),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicingTemplatesTemplateId: t.procedure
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
      v.object({
        id: v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(24)),
      }),
    )
    .output(InvoiceConnectionDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
