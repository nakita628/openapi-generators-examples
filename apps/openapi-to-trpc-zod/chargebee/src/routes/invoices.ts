import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRemoveCreditNote: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
          credit_note: CreditNoteSchema.meta({
            description: 'Resource object representing credit_note\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRemovePayment: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
          transaction: TransactionSchema.meta({
            description: 'Resource object representing transaction\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdStopDunning: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdApplyPayments: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdApplyPaymentScheduleScheme: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdVoid: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
          credit_note: CreditNoteSchema.meta({
            description: 'Resource object representing credit_note\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdAddCharge: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdSendEinvoice: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIdPaymentSchedules: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          payment_schedules: z
            .array(
              PaymentScheduleSchema.meta({
                description: 'Resource object representing payment_schedule',
              }),
            )
            .meta({
              description: 'Resource object representing payment_schedule\n',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdWriteOff: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
          credit_note: CreditNoteSchema.meta({
            description: 'Resource object representing credit_note\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdAddChargeItem: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdPauseDunning: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoices: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        include_deleted: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['INVOICE_654'], deprecated: false })
          .exactOptional(),
        subscription_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_present: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['3bdjnDnsdQn'], deprecated: false })
          .exactOptional(),
        customer_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['3bdjnDnsdQn'], deprecated: false })
          .exactOptional(),
        recurring: z
          .object({
            is: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['true'], deprecated: false })
          .exactOptional(),
        status: z
          .object({
            is: z
              .enum(['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'])
              .meta({
                description:
                  '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'])
              .meta({
                description:
                  '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'])
              .meta({
                description:
                  '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending'])
              .meta({
                description:
                  '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['paid'], deprecated: false })
          .exactOptional(),
        price_type: z
          .object({
            is: z
              .enum(['tax_exclusive', 'tax_inclusive'])
              .meta({
                description:
                  '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['tax_exclusive', 'tax_inclusive'])
              .meta({
                description:
                  '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['tax_exclusive', 'tax_inclusive'])
              .meta({
                description:
                  '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['tax_exclusive', 'tax_inclusive'])
              .meta({
                description:
                  '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['tax_exclusive'], deprecated: false })
          .exactOptional(),
        date: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1394532759'], deprecated: false })
          .exactOptional(),
        paid_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1394532759'], deprecated: false })
          .exactOptional(),
        total: z
          .object({
            is: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            lt: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            lte: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            gt: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            gte: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[-?\d+,-?\d+\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1000'], deprecated: false })
          .exactOptional(),
        amount_paid: z
          .object({
            is: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            lt: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            lte: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            gt: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            gte: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[-?\d+,-?\d+\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['800'], deprecated: false })
          .exactOptional(),
        amount_adjusted: z
          .object({
            is: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            lt: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            lte: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            gt: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            gte: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[-?\d+,-?\d+\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['100'], deprecated: false })
          .exactOptional(),
        credits_applied: z
          .object({
            is: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            lt: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            lte: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            gt: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            gte: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[-?\d+,-?\d+\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['100'], deprecated: false })
          .exactOptional(),
        amount_due: z
          .object({
            is: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            lt: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            lte: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            gt: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            gte: z
              .string()
              .regex(/^-?\d+$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[-?\d+,-?\d+\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['200'], deprecated: false })
          .exactOptional(),
        dunning_status: z
          .object({
            is: z
              .enum(['in_progress', 'exhausted', 'stopped', 'success'])
              .meta({
                description:
                  '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['in_progress', 'exhausted', 'stopped', 'success'])
              .meta({
                description:
                  '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['in_progress', 'exhausted', 'stopped', 'success'])
              .meta({
                description:
                  '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['in_progress', 'exhausted', 'stopped', 'success'])
              .meta({
                description:
                  '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                examples: [null],
              })
              .exactOptional(),
            is_present: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['in_progress'], deprecated: false })
          .exactOptional(),
        payment_owner: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['payment_customer'], deprecated: false })
          .exactOptional(),
        updated_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1243545465'], deprecated: false })
          .exactOptional(),
        channel: z
          .object({
            is: z
              .enum(['web', 'app_store', 'play_store'])
              .meta({
                description:
                  '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['web', 'app_store', 'play_store'])
              .meta({
                description:
                  '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['web', 'app_store', 'play_store'])
              .meta({
                description:
                  '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['web', 'app_store', 'play_store'])
              .meta({
                description:
                  '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['APP STORE'], deprecated: false })
          .exactOptional(),
        voided_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1394532759'], deprecated: false })
          .exactOptional(),
        void_reason_code: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['Other'], deprecated: false })
          .exactOptional(),
        sort_by: z
          .looseObject({
            asc: z
              .enum(['date', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
            desc: z
              .enum(['date', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null] })
          .exactOptional(),
        exclude: z
          .object({
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['line_items'], deprecated: false })
          .exactOptional(),
        einvoice: z
          .object({
            status: z
              .object({
                is: z
                  .enum([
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
                  ])
                  .meta({
                    description:
                      '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                    examples: [null],
                  })
                  .exactOptional(),
                is_not: z
                  .enum([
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
                  ])
                  .meta({
                    description:
                      '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                    examples: [null],
                  })
                  .exactOptional(),
                in: z
                  .enum([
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
                  ])
                  .meta({
                    description:
                      '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                    examples: [null],
                  })
                  .exactOptional(),
                not_in: z
                  .enum([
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
                  ])
                  .meta({
                    description:
                      '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                    examples: [null],
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'The status of processing the e-invoice. To obtain detailed information about the current `status`\n, see `message`\n.\n',
                examples: ['failed'],
                deprecated: false,
              })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  invoice: InvoiceSchema.meta({
                    description: 'Resource object representing invoice',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdVoidBeforeCapture: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
          credit_note: CreditNoteSchema.meta({
            description: 'Resource object representing credit_note\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdClose: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdApplyCredits: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdSendEmail: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          email_logs: z
            .array(EmailLogSchema.meta({ description: 'Resource object representing email_log' }))
            .meta({
              description:
                'List of [email log](/docs/api/email_logs) objects for the send request. Each entry describes one email that was sent or attempted.\n',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceId: t.procedure
    .input(
      z.object({
        line_items_limit: z
          .int32()
          .min(1)
          .max(300)
          .default(100)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        line_items_offset: z
          .string()
          .max(1000)
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        'invoice-id': z.string(),
      }),
    )
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesCreateForChargeItemsAndCharges: t.procedure
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdUpdateDetails: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRecordPayment: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
          transaction: TransactionSchema.meta({
            description: 'Resource object representing transaction\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdDelete: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesImportInvoice: t.procedure
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
          credit_note: CreditNoteSchema.meta({
            description: 'Resource object representing credit_note\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdResumeDunning: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRecordTaxWithheld: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdResendEinvoice: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRemoveTaxWithheld: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesPaymentReferenceNumbers: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['old_inv_001'], deprecated: false })
          .exactOptional(),
        payment_reference_number: z
          .object({
            number: z
              .object({
                is: z
                  .string()
                  .min(1)
                  .meta({ examples: [null] })
                  .exactOptional(),
                in: z
                  .string()
                  .regex(/^\[(.*)(,.*)*\]$/)
                  .meta({ examples: [null] })
                  .exactOptional(),
              })
              .meta({
                description:
                  'This parameter is used to identify the PRN in the system and retrieve its corresponding payment information.\n**Note**:\nTo retrieve the PRN, the API requires either the invoice ID or the payment reference number to be provided by the user. If both values are missing, an error will be returned by the API.\n',
                examples: ['001234'],
                deprecated: false,
              })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  payment_reference_number: PaymentReferenceNumberSchema.meta({
                    description: 'Resource object representing payment_reference_number',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRemovePaymentScheduleScheme: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdCollectPayment: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
          transaction: TransactionSchema.meta({
            description: 'Resource object representing transaction\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdSyncUsages: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRefund: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
          transaction: TransactionSchema.meta({
            description: 'Resource object representing transaction\n',
          }),
          credit_note: CreditNoteSchema.meta({
            description: 'Resource object representing credit_note\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRecordRefund: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          invoice: InvoiceSchema.meta({ description: 'Resource object representing invoice\n' }),
          transaction: TransactionSchema.meta({
            description: 'Resource object representing transaction\n',
          }).exactOptional(),
          credit_note: CreditNoteSchema.meta({
            description: 'Resource object representing credit_note\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdPdf: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          download: DownloadSchema.meta({ description: 'Resource object representing download\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIdDownloadEinvoice: t.procedure
    .input(z.object({ 'invoice-id': z.string() }))
    .output(
      z
        .object({
          downloads: z
            .array(DownloadSchema.meta({ description: 'Resource object representing download' }))
            .meta({ description: 'Resource object representing download\n', examples: [null] }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIdPayments: t.procedure
    .input(
      z.object({
        'invoice-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  transaction: TransactionSchema.meta({
                    description: 'Resource object representing transaction\n',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIdPaymentVouchers: t.procedure
    .input(
      z.object({
        'invoice-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        status: z
          .object({
            is: z
              .enum(['active', 'consumed', 'expired', 'failure'])
              .meta({
                description:
                  '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['active', 'consumed', 'expired', 'failure'])
              .meta({
                description:
                  '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['active', 'consumed', 'expired', 'failure'])
              .meta({
                description:
                  '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['active', 'consumed', 'expired', 'failure'])
              .meta({
                description:
                  '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['active, consumed, expired'], deprecated: false })
          .exactOptional(),
        sort_by: z
          .looseObject({
            asc: z
              .enum(['date', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
            desc: z
              .enum(['date', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  payment_voucher: PaymentVoucherSchema.meta({
                    description: 'Resource object representing payment_voucher',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
