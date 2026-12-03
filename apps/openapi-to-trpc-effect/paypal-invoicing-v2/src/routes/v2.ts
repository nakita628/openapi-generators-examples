import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          total_required: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.String.check(
            Schema.isPattern(/(?i)^(all|none)$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoicesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoices: t.procedure
    .input(Schema.toStandardSchemaV1(InvoiceSchema))
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 4000, {
                expected: 'a string of at most 4000 characters',
              }),
            ).annotate({
              description:
                'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
            }),
          ),
          note: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 4000, {
                expected: 'a string of at most 4000 characters',
              }),
            ).annotate({
              description:
                'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
            }),
          ),
          send_to_invoicer: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Indicates whether to send a copy of the email to the merchant.',
          }),
          send_to_recipient: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Indicates whether to send a copy of the email to the recipient.',
          }),
          additional_recipients: Schema.optionalKey(EmailAddressListSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkDescriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdRemind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 4000, {
                expected: 'a string of at most 4000 characters',
              }),
            ).annotate({
              description:
                'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
            }),
          ),
          note: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 4000, {
                expected: 'a string of at most 4000 characters',
              }),
            ).annotate({
              description:
                'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
            }),
          ),
          send_to_invoicer: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Indicates whether to send a copy of the email to the merchant.',
          }),
          send_to_recipient: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Indicates whether to send a copy of the email to the recipient.',
          }),
          additional_recipients: Schema.optionalKey(EmailAddressListSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 4000, {
                expected: 'a string of at most 4000 characters',
              }),
            ).annotate({
              description:
                'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
            }),
          ),
          note: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 4000, {
                expected: 'a string of at most 4000 characters',
              }),
            ).annotate({
              description:
                'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
            }),
          ),
          send_to_invoicer: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Indicates whether to send a copy of the email to the merchant.',
          }),
          send_to_recipient: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Indicates whether to send a copy of the email to the recipient.',
          }),
          additional_recipients: Schema.optionalKey(EmailAddressListSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          type: Schema.optionalKey(
            PaymentTypeSchema.annotate({
              description:
                'The payment type in an invoicing flow which can be PayPal or an external cash or check payment.',
              readOnly: true,
            }),
          ),
          payment_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 22, {
                expected: 'a string of at most 22 characters',
              }),
            ).annotate({
              description:
                'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
            }),
          ),
          payment_date: Schema.optionalKey(
            DateNoTimeSchema.annotate({
              description:
                'The date when the invoice was paid, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *yyyy*-*MM*-*dd* *z*.',
            }),
          ),
          method: PaymentMethodSchema.annotate({
            description:
              'The payment mode or method through which the invoicer can accept the payment.',
          }),
          note: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ).annotate({
              description: 'A note associated with an external cash or check payment.',
            }),
          ),
          amount: Schema.optionalKey(
            MoneySchema.annotate({
              description:
                'The payment amount to record against the invoice. If you omit this parameter, the total invoice amount is marked as paid. This amount cannot exceed the amount due.',
            }),
          ),
          shipping_info: Schema.optionalKey(
            ContactNameAddressSchema.annotate({
              description:
                "The recipient's shipping information. Includes the user's contact information, which includes name and address.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          transaction_id: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdRefunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          type: Schema.optionalKey(
            PaymentTypeSchema.annotate({
              description:
                'The PayPal refund type. Indicates whether the refund was paid through PayPal or externally in the invoicing flow. The record refund method supports the `EXTERNAL` refund type. The `PAYPAL` refund type is supported for backward compatibility.',
              readOnly: true,
            }),
          ),
          refund_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 22, {
                expected: 'a string of at most 22 characters',
              }),
            ).annotate({
              description:
                'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
              readOnly: true,
            }),
          ),
          refund_date: Schema.optionalKey(
            DateNoTimeSchema.annotate({
              description:
                'The date when the invoice was refunded, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, `2014-02-27`.',
            }),
          ),
          amount: Schema.optionalKey(
            MoneySchema.annotate({
              description:
                'The amount to record as refunded. If you omit the amount, the total invoice paid amount is recorded as refunded.',
            }),
          ),
          method: PaymentMethodSchema.annotate({
            description:
              'The payment mode or method through which the invoicer can accept the payments.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RefundReferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicingInvoicesInvoiceIdRefundsTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          transaction_id: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingInvoicesInvoiceIdGenerateQrCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          width: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(150),
            Schema.isLessThanOrEqualTo(500),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(500)))
            .annotate({
              description:
                'The width, in pixels, of the QR code image. Value is from `150` to `500`.',
            }),
          height: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(150),
            Schema.isLessThanOrEqualTo(500),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(500)))
            .annotate({
              description:
                'The height, in pixels, of the QR code image. Value is from `150` to `500`.',
            }),
          action: Schema.String.check(
            Schema.isPattern(/(?i)^(pay|details)$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 7, {
              expected: 'a string of at most 7 characters',
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('pay')))
            .annotate({
              description:
                'The type of URL for which to generate a QR code. Valid values are `pay` and `details`.',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingGenerateNextInvoiceNumber: t.procedure
    .input(Schema.toStandardSchemaV1(FetchtypeSchema))
    .output(Schema.toStandardSchemaV1(InvoiceNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicingInvoicesInvoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2InvoicingInvoicesInvoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          send_to_recipient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          send_to_invoicer: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\s\S]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({ description: 'The ID of the invoice.', readOnly: true }),
          ),
          parent_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\s\S]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({
              description:
                'The parent ID to an invoice that defines the group invoice to which the invoice is related.',
              readOnly: true,
            }),
          ),
          status: Schema.optionalKey(InvoiceStatusSchema.annotate({ readOnly: true })),
          detail: InvoiceDetailSchema.annotate({
            description:
              'The details of the invoice. Includes the invoice number, date, payment terms, and audit metadata.',
          }),
          invoicer: Schema.optionalKey(
            InvoicerInfoSchema.annotate({
              description:
                'The invoicer information. Includes the business name, email, address, phone, fax, tax ID, additional notes, and logo URL.',
            }),
          ),
          primary_recipients: Schema.optionalKey(RecipientInfoListSchema),
          additional_recipients: Schema.optionalKey(EmailAddressListSchema),
          items: Schema.optionalKey(ItemListSchema),
          configuration: Schema.optionalKey(
            ConfigurationSchema.annotate({
              description:
                'The invoice configuration details. Includes partial payment, tip, and tax calculated after discount.',
            }),
          ),
          amount: Schema.optionalKey(
            AmountSummaryDetailSchema.annotate({
              description:
                'The invoice amount summary of item total, discount, tax total and shipping..',
            }),
          ),
          due_amount: Schema.optionalKey(
            MoneySchema.annotate({
              description:
                'The due amount, which is the balance amount outstanding after payments.',
              readOnly: true,
            }),
          ),
          gratuity: Schema.optionalKey(
            MoneySchema.annotate({
              description: 'The amount paid by the payer as gratuity to the invoicer.',
              readOnly: true,
            }),
          ),
          payments: Schema.optionalKey(
            PaymentsSchema.annotate({
              description: 'List of payments registered against the invoice..',
            }),
          ),
          refunds: Schema.optionalKey(
            RefundsSchema.annotate({
              description:
                'List of refunds against this invoice. The invoicing refund details includes refund type, date, amount, and method.',
            }),
          ),
          links: Schema.optionalKey(LinkDescriptionListSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicingInvoicesInvoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingSearchInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          total_required: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          recipient_email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ).annotate({ description: 'Filters the search by the email address.' }),
          ),
          recipient_first_name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 140, {
                expected: 'a string of at most 140 characters',
              }),
            ).annotate({ description: 'Filters the search by the recipient first name.' }),
          ),
          recipient_last_name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 140, {
                expected: 'a string of at most 140 characters',
              }),
            ).annotate({ description: 'Filters the search by the recipient last name.' }),
          ),
          recipient_business_name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({ description: 'Filters the search by the recipient business name.' }),
          ),
          invoice_number: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 25, {
                expected: 'a string of at most 25 characters',
              }),
            ).annotate({ description: 'Filters the search by the invoice number.' }),
          ),
          status: Schema.optionalKey(InvoiceStatusListSchema),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 120, {
                expected: 'a string of at most 120 characters',
              }),
            ).annotate({
              description: 'The reference data. Includes a Purchase Order (PO) number.',
            }),
          ),
          currency_code: Schema.optionalKey(
            CurrencyCodeSchema.annotate({
              description:
                'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
            }),
          ),
          memo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({ description: 'A private bookkeeping memo for the user.' }),
          ),
          total_amount_range: Schema.optionalKey(
            AmountRangeSchema.annotate({ description: 'Filters the search by the total amount.' }),
          ),
          invoice_date_range: Schema.optionalKey(
            DateRangeSchema.annotate({
              description:
                'Filters the search by a date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            }),
          ),
          due_date_range: Schema.optionalKey(
            DateRangeSchema.annotate({
              description:
                'Filters the search by a due date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            }),
          ),
          payment_date_range: Schema.optionalKey(DateTimeRangeSchema),
          creation_date_range: Schema.optionalKey(
            DateTimeRangeSchema.annotate({
              description:
                'Filters the search by a creation date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether to list merchant-archived invoices in the response. Value is:<ul><li><code>true</code>. Response lists only merchant-archived invoices.</li><li><code>false</code>. Response lists only unarchived invoices.</li><li><code>null</code>. Response lists all invoices.</li></ul>',
            }),
          ),
          fields: Schema.optionalKey(FieldsListSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoicesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicingTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.check(
            Schema.isPattern(/(?i)^(all|none)$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicingTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(TemplateSchema))
    .output(Schema.toStandardSchemaV1(TemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicingTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2InvoicingTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({ description: 'The ID of the template.', readOnly: true }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description:
                'The template name.<blockquote><strong>Note:</strong> The template name must be unique.</blockquote>',
            }),
          ),
          default_template: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether this template is the default template. A invoicer can have one default template.',
            }),
          ),
          template_info: Schema.optionalKey(
            TemplateInfoSchema.annotate({
              description:
                'The template details. Includes invoicer business information, invoice recipients, items, and configuration.',
            }),
          ),
          settings: Schema.optionalKey(
            TemplateSettingsSchema.annotate({
              description:
                'The template settings. Describes which fields to show or hide when you create an invoice.',
            }),
          ),
          unit_of_measure: Schema.optionalKey(
            UnitOfMeasureSchema.annotate({
              description:
                'The unit of measure for the template. Value is quantity, hours, or amount.',
            }),
          ),
          standard_template: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether this template is a invoicer-created custom template. The system generates non-custom templates.',
              readOnly: true,
            }),
          ),
          links: Schema.optionalKey(LinkDescriptionListSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicingTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.check(
            Schema.isPattern(/^.*$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicingAccountingSyncMerchantConnections: t.procedure
    .output(Schema.toStandardSchemaV1(ConnectionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicingAccountingSyncInvoicesIdConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 24, {
              expected: 'a string of at most 24 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceConnectionDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
