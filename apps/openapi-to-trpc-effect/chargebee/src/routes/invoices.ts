import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreditNoteSchema,
  DownloadSchema,
  EmailLogSchema,
  InvoiceSchema,
  PaymentReferenceNumberSchema,
  PaymentScheduleSchema,
  PaymentVoucherSchema,
  TransactionSchema,
} from '../components'

const t = initTRPC.create()

export const invoicesRouter = t.router({
  postInvoicesInvoiceIdDeleteLineItems: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRemoveCreditNote: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
          credit_note: CreditNoteSchema.annotate({
            description: 'Resource object representing credit_note\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRemovePayment: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
          transaction: TransactionSchema.annotate({
            description: 'Resource object representing transaction\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdStopDunning: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdApplyPayments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdApplyPaymentScheduleScheme: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdVoid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
          credit_note: Schema.optionalKey(
            CreditNoteSchema.annotate({
              description: 'Resource object representing credit_note\n',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdAddCharge: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdSendEinvoice: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIdPaymentSchedules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_schedules: Schema.Array(
            PaymentScheduleSchema.annotate({
              description: 'Resource object representing payment_schedule',
            }),
          ).annotate({
            description: 'Resource object representing payment_schedule\n',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdWriteOff: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
          credit_note: CreditNoteSchema.annotate({
            description: 'Resource object representing credit_note\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdAddChargeItem: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdPauseDunning: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          include_deleted: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [null] }),
          id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['INVOICE_654'], jsonSchemaDeprecated: false }),
          ),
          subscription_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_present: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['3bdjnDnsdQn'], jsonSchemaDeprecated: false }),
          ),
          customer_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['3bdjnDnsdQn'], jsonSchemaDeprecated: false }),
          ),
          recurring: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['true'], jsonSchemaDeprecated: false }),
          ),
          status: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals([
                  'paid',
                  'posted',
                  'payment_due',
                  'not_paid',
                  'voided',
                  'pending',
                ]).annotate({
                  description:
                    '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals([
                  'paid',
                  'posted',
                  'payment_due',
                  'not_paid',
                  'voided',
                  'pending',
                ]).annotate({
                  description:
                    '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals([
                  'paid',
                  'posted',
                  'payment_due',
                  'not_paid',
                  'voided',
                  'pending',
                ]).annotate({
                  description:
                    '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals([
                  'paid',
                  'posted',
                  'payment_due',
                  'not_paid',
                  'voided',
                  'pending',
                ]).annotate({
                  description:
                    '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['paid'], jsonSchemaDeprecated: false }),
          ),
          price_type: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['tax_exclusive', 'tax_inclusive']).annotate({
                  description:
                    '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals(['tax_exclusive', 'tax_inclusive']).annotate({
                  description:
                    '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals(['tax_exclusive', 'tax_inclusive']).annotate({
                  description:
                    '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals(['tax_exclusive', 'tax_inclusive']).annotate({
                  description:
                    '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['tax_exclusive'], jsonSchemaDeprecated: false }),
          ),
          date: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1394532759'], jsonSchemaDeprecated: false }),
          ),
          paid_at: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1394532759'], jsonSchemaDeprecated: false }),
          ),
          total: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              lt: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              lte: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              gt: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              gte: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[-?\d+,-?\d+\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1000'], jsonSchemaDeprecated: false }),
          ),
          amount_paid: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              lt: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              lte: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              gt: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              gte: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[-?\d+,-?\d+\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['800'], jsonSchemaDeprecated: false }),
          ),
          amount_adjusted: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              lt: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              lte: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              gt: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              gte: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[-?\d+,-?\d+\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['100'], jsonSchemaDeprecated: false }),
          ),
          credits_applied: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              lt: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              lte: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              gt: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              gte: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[-?\d+,-?\d+\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['100'], jsonSchemaDeprecated: false }),
          ),
          amount_due: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              lt: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              lte: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              gt: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              gte: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?\d+$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[-?\d+,-?\d+\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['200'], jsonSchemaDeprecated: false }),
          ),
          dunning_status: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['in_progress', 'exhausted', 'stopped', 'success']).annotate({
                  description:
                    '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals(['in_progress', 'exhausted', 'stopped', 'success']).annotate({
                  description:
                    '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals(['in_progress', 'exhausted', 'stopped', 'success']).annotate({
                  description:
                    '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals(['in_progress', 'exhausted', 'stopped', 'success']).annotate({
                  description:
                    '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_present: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['in_progress'], jsonSchemaDeprecated: false }),
          ),
          payment_owner: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['payment_customer'], jsonSchemaDeprecated: false }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1243545465'], jsonSchemaDeprecated: false }),
          ),
          channel: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['web', 'app_store', 'play_store']).annotate({
                  description:
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals(['web', 'app_store', 'play_store']).annotate({
                  description:
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals(['web', 'app_store', 'play_store']).annotate({
                  description:
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals(['web', 'app_store', 'play_store']).annotate({
                  description:
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['APP STORE'], jsonSchemaDeprecated: false }),
          ),
          voided_at: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1394532759'], jsonSchemaDeprecated: false }),
          ),
          void_reason_code: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['Other'], jsonSchemaDeprecated: false }),
          ),
          sort_by: Schema.optionalKey(
            Schema.Struct({
              asc: Schema.optionalKey(
                Schema.Literals(['date', 'updated_at']).annotate({ jsonSchemaExamples: [null] }),
              ),
              desc: Schema.optionalKey(
                Schema.Literals(['date', 'updated_at']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: [null] }),
          ),
          exclude: Schema.optionalKey(
            Schema.Struct({
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['line_items'], jsonSchemaDeprecated: false }),
          ),
          einvoice: Schema.optionalKey(
            Schema.Struct({
              status: Schema.optionalKey(
                Schema.Struct({
                  is: Schema.optionalKey(
                    Schema.Literals([
                      'scheduled',
                      'skipped',
                      'in_progress',
                      'success',
                      'failed',
                      'registered',
                      'accepted',
                      'rejected',
                      'message_acknowledgement',
                      'in_process',
                      'under_query',
                      'conditionally_accepted',
                      'paid',
                    ]).annotate({
                      description:
                        '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                      jsonSchemaExamples: [null],
                    }),
                  ),
                  is_not: Schema.optionalKey(
                    Schema.Literals([
                      'scheduled',
                      'skipped',
                      'in_progress',
                      'success',
                      'failed',
                      'registered',
                      'accepted',
                      'rejected',
                      'message_acknowledgement',
                      'in_process',
                      'under_query',
                      'conditionally_accepted',
                      'paid',
                    ]).annotate({
                      description:
                        '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                      jsonSchemaExamples: [null],
                    }),
                  ),
                  in: Schema.optionalKey(
                    Schema.Literals([
                      'scheduled',
                      'skipped',
                      'in_progress',
                      'success',
                      'failed',
                      'registered',
                      'accepted',
                      'rejected',
                      'message_acknowledgement',
                      'in_process',
                      'under_query',
                      'conditionally_accepted',
                      'paid',
                    ]).annotate({
                      description:
                        '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                      jsonSchemaExamples: [null],
                    }),
                  ),
                  not_in: Schema.optionalKey(
                    Schema.Literals([
                      'scheduled',
                      'skipped',
                      'in_progress',
                      'success',
                      'failed',
                      'registered',
                      'accepted',
                      'rejected',
                      'message_acknowledgement',
                      'in_process',
                      'under_query',
                      'conditionally_accepted',
                      'paid',
                    ]).annotate({
                      description:
                        '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                      jsonSchemaExamples: [null],
                    }),
                  ),
                }).annotate({
                  description:
                    'The status of processing the e-invoice. To obtain detailed information about the current `status`\n, see `message`\n.\n',
                  jsonSchemaExamples: ['failed'],
                  jsonSchemaDeprecated: false,
                }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              invoice: InvoiceSchema.annotate({
                description: 'Resource object representing invoice',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdVoidBeforeCapture: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
          credit_note: Schema.optionalKey(
            CreditNoteSchema.annotate({
              description: 'Resource object representing credit_note\n',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdClose: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdApplyCredits: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdSendEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_logs: Schema.Array(
            EmailLogSchema.annotate({ description: 'Resource object representing email_log' }),
          ).annotate({
            description:
              'List of [email log](/docs/api/email_logs) objects for the send request. Each entry describes one email that was sent or attempted.\n',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          line_items_limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(300),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          line_items_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
          'invoice-id': Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesCreateForChargeItemsAndCharges: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdUpdateDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRecordPayment: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
          transaction: TransactionSchema.annotate({
            description: 'Resource object representing transaction\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdDelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesImportInvoice: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
          credit_note: Schema.optionalKey(
            CreditNoteSchema.annotate({
              description: 'Resource object representing credit_note\n',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdResumeDunning: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRecordTaxWithheld: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdResendEinvoice: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRemoveTaxWithheld: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesPaymentReferenceNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['old_inv_001'], jsonSchemaDeprecated: false }),
          ),
          payment_reference_number: Schema.optionalKey(
            Schema.Struct({
              number: Schema.optionalKey(
                Schema.Struct({
                  is: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ).annotate({ jsonSchemaExamples: [null] }),
                  ),
                  in: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                      jsonSchemaExamples: [null],
                    }),
                  ),
                }).annotate({
                  description:
                    'This parameter is used to identify the PRN in the system and retrieve its corresponding payment information.\n**Note**:\nTo retrieve the PRN, the API requires either the invoice ID or the payment reference number to be provided by the user. If both values are missing, an error will be returned by the API.\n',
                  jsonSchemaExamples: ['001234'],
                  jsonSchemaDeprecated: false,
                }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              payment_reference_number: PaymentReferenceNumberSchema.annotate({
                description: 'Resource object representing payment_reference_number',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRemovePaymentScheduleScheme: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdCollectPayment: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
          transaction: TransactionSchema.annotate({
            description: 'Resource object representing transaction\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdSyncUsages: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRefund: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
          transaction: TransactionSchema.annotate({
            description: 'Resource object representing transaction\n',
          }),
          credit_note: Schema.optionalKey(
            CreditNoteSchema.annotate({
              description: 'Resource object representing credit_note\n',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRecordRefund: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice: InvoiceSchema.annotate({
            description: 'Resource object representing invoice\n',
          }),
          transaction: Schema.optionalKey(
            TransactionSchema.annotate({
              description: 'Resource object representing transaction\n',
            }),
          ),
          credit_note: Schema.optionalKey(
            CreditNoteSchema.annotate({
              description: 'Resource object representing credit_note\n',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdPdf: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          download: DownloadSchema.annotate({
            description: 'Resource object representing download\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIdDownloadEinvoice: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          downloads: Schema.Array(
            DownloadSchema.annotate({ description: 'Resource object representing download' }),
          ).annotate({
            description: 'Resource object representing download\n',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIdPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'invoice-id': Schema.String,
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              transaction: TransactionSchema.annotate({
                description: 'Resource object representing transaction\n',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIdPaymentVouchers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'invoice-id': Schema.String,
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          status: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['active', 'consumed', 'expired', 'failure']).annotate({
                  description:
                    '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals(['active', 'consumed', 'expired', 'failure']).annotate({
                  description:
                    '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals(['active', 'consumed', 'expired', 'failure']).annotate({
                  description:
                    '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals(['active', 'consumed', 'expired', 'failure']).annotate({
                  description:
                    '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({
              jsonSchemaExamples: ['active, consumed, expired'],
              jsonSchemaDeprecated: false,
            }),
          ),
          sort_by: Schema.optionalKey(
            Schema.Struct({
              asc: Schema.optionalKey(
                Schema.Literals(['date', 'updated_at']).annotate({ jsonSchemaExamples: [null] }),
              ),
              desc: Schema.optionalKey(
                Schema.Literals(['date', 'updated_at']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              payment_voucher: PaymentVoucherSchema.annotate({
                description: 'Resource object representing payment_voucher',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
