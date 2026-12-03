import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRemoveCreditNote: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          credit_note: v.pipe(
            CreditNoteSchema,
            v.description('Resource object representing credit_note\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRemovePayment: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          transaction: v.pipe(
            TransactionSchema,
            v.description('Resource object representing transaction\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdStopDunning: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdApplyPayments: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdApplyPaymentScheduleScheme: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdVoid: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          credit_note: v.optional(
            v.pipe(CreditNoteSchema, v.description('Resource object representing credit_note\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdAddCharge: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdSendEinvoice: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIdPaymentSchedules: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          payment_schedules: v.pipe(
            v.array(
              v.pipe(
                PaymentScheduleSchema,
                v.description('Resource object representing payment_schedule'),
              ),
            ),
            v.description('Resource object representing payment_schedule\n'),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdWriteOff: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          credit_note: v.pipe(
            CreditNoteSchema,
            v.description('Resource object representing credit_note\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdAddChargeItem: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdPauseDunning: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoices: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        include_deleted: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['INVOICE_654'], deprecated: false }),
          ),
        ),
        subscription_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['3bdjnDnsdQn'], deprecated: false }),
          ),
        ),
        customer_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['3bdjnDnsdQn'], deprecated: false }),
          ),
        ),
        recurring: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['true'], deprecated: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending']),
                  v.description(
                    '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending']),
                  v.description(
                    '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending']),
                  v.description(
                    '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['paid', 'posted', 'payment_due', 'not_paid', 'voided', 'pending']),
                  v.description(
                    '* `paid` - Indicates a paid invoice.\n* `posted` - Indicates the payment is not yet collected and will be in this state till the due date to indicate the due period\n* `payment_due` - Indicates the payment is not yet collected and is being retried as per retry settings.\n* `not_paid` - Indicates the payment is not made and all attempts to collect is failed.\n* `voided` - Indicates a voided invoice.\n* `pending` -\n  The [invoice](/docs/api/invoices?prod_cat_ver=2#invoice_status) is yet to be closed (sent for payment collection). An invoice is generated with this `status` when it has line items that belong to items that are `metered` or when the `subscription.create_pending_invoices`attribute is set to `true`.  \n  The [invoice](/docs/api/invoices?prod_cat_ver=1#invoice_status) is yet to be closed (sent for payment collection). All invoices are generated with this `status` when [Metered Billing](https://www.chargebee.com/docs/1.0/metered_billing.html) is enabled for the site.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['paid'], deprecated: false }),
          ),
        ),
        price_type: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['tax_exclusive', 'tax_inclusive']),
                  v.description(
                    '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['tax_exclusive', 'tax_inclusive']),
                  v.description(
                    '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['tax_exclusive', 'tax_inclusive']),
                  v.description(
                    '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['tax_exclusive', 'tax_inclusive']),
                  v.description(
                    '* `tax_exclusive` - All amounts in the document are exclusive of tax.\n* `tax_inclusive` - All amounts in the document are inclusive of tax.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['tax_exclusive'], deprecated: false }),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1394532759'], deprecated: false }),
          ),
        ),
        paid_at: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1394532759'], deprecated: false }),
          ),
        ),
        total: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                lt: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                lte: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                gt: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                gte: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1000'], deprecated: false }),
          ),
        ),
        amount_paid: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                lt: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                lte: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                gt: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                gte: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['800'], deprecated: false }),
          ),
        ),
        amount_adjusted: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                lt: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                lte: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                gt: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                gte: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['100'], deprecated: false }),
          ),
        ),
        credits_applied: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                lt: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                lte: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                gt: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                gte: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['100'], deprecated: false }),
          ),
        ),
        amount_due: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                lt: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                lte: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                gt: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                gte: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['200'], deprecated: false }),
          ),
        ),
        dunning_status: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['in_progress', 'exhausted', 'stopped', 'success']),
                  v.description(
                    '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['in_progress', 'exhausted', 'stopped', 'success']),
                  v.description(
                    '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['in_progress', 'exhausted', 'stopped', 'success']),
                  v.description(
                    '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['in_progress', 'exhausted', 'stopped', 'success']),
                  v.description(
                    '* `in_progress` - Dunning is still in progress.\n* `exhausted` - Maximum number of attempts have been made.\n* `stopped` - Dunning has stopped for this invoice.\n* `success` - Payment successfully collected during dunning process.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_present: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: ['in_progress'], deprecated: false }),
          ),
        ),
        payment_owner: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['payment_customer'], deprecated: false }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1243545465'], deprecated: false }),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['web', 'app_store', 'play_store']),
                  v.description(
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['web', 'app_store', 'play_store']),
                  v.description(
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['web', 'app_store', 'play_store']),
                  v.description(
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['web', 'app_store', 'play_store']),
                  v.description(
                    '* `web` - The object was created (and is maintained) for the web channel directly in Chargebee via API or UI.\n* `app_store` - The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Apple App Store. Direct manipulation of this object via UI or API is disallowed.\n* `play_store` -\n  The object data is synchronized with data from [in-app subscription(s)](https://apidocs.chargebee.com/docs/api/in_app_subscriptions) created in Google Play Store. Direct manipulation of this object via UI or API is disallowed.  \n  In-App Subscriptions is currently in early access. Contact [eap@chargebee.com](mailto:eap@chargebee.com) for more information.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['APP STORE'], deprecated: false }),
          ),
        ),
        voided_at: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1394532759'], deprecated: false }),
          ),
        ),
        void_reason_code: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['Other'], deprecated: false }),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.partial(
              v.looseObject({
                asc: v.pipe(v.picklist(['date', 'updated_at']), v.metadata({ examples: [null] })),
                desc: v.pipe(v.picklist(['date', 'updated_at']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        exclude: v.optional(
          v.pipe(
            v.partial(
              v.object({
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['line_items'], deprecated: false }),
          ),
        ),
        einvoice: v.optional(
          v.pipe(
            v.partial(
              v.object({
                status: v.pipe(
                  v.partial(
                    v.object({
                      is: v.pipe(
                        v.picklist([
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
                        ]),
                        v.description(
                          '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                        ),
                        v.metadata({ examples: [null] }),
                      ),
                      is_not: v.pipe(
                        v.picklist([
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
                        ]),
                        v.description(
                          '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                        ),
                        v.metadata({ examples: [null] }),
                      ),
                      in: v.pipe(
                        v.picklist([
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
                        ]),
                        v.description(
                          '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                        ),
                        v.metadata({ examples: [null] }),
                      ),
                      not_in: v.pipe(
                        v.picklist([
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
                        ]),
                        v.description(
                          '* `scheduled` - Sending the e-invoice to the customer has been scheduled.\n* `skipped` - The e-invoice was not sent. This could be due to missing information or because the `entity_identifier` is not registered on the e-invoicing network.\n* `in_progress` - The e-invoice has been sent and Chargebee is waiting for confirmation from the receiving entity.\n* `success` - The e-invoice has been successfully delivered to the customer.\n* `failed` - The e-invoice was sent and there was an error due to which it was not delivered.\n* `registered` - The e-invoice was sent and there was an error due to which it was not delivered but got cleared in the IRP.\n* `accepted` - The e-invoice was sent and it was accepted by the receiving entity. The sending entity shall also accept the e-invoice.\n* `rejected` - The e-invoice was sent and it was rejected by the receiving entity due to some reason. The sending entity shall also reject the e-invoice.\n* `message_acknowledgement` - An acknowledgment confirming that the application response was successfully received by the receiving entity.\n* `in_process` - The e-invoice is currently being processed by the receiving entity.\n* `under_query` - The receiving entity has raised a query regarding the e-invoice. Additional information or clarification is required before proceeding.\n* `conditionally_accepted` - The e-invoice has been accepted with conditions.\n* `paid` - The receiving entity has confirmed that the e-invoice has been paid.\n',
                        ),
                        v.metadata({ examples: [null] }),
                      ),
                    }),
                  ),
                  v.description(
                    'The status of processing the e-invoice. To obtain detailed information about the current `status`\n, see `message`\n.\n',
                  ),
                  v.metadata({ examples: ['failed'], deprecated: false }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  invoice: v.pipe(
                    InvoiceSchema,
                    v.description('Resource object representing invoice'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdVoidBeforeCapture: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          credit_note: v.optional(
            v.pipe(CreditNoteSchema, v.description('Resource object representing credit_note\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdClose: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdApplyCredits: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdSendEmail: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          email_logs: v.pipe(
            v.array(
              v.pipe(EmailLogSchema, v.description('Resource object representing email_log')),
            ),
            v.description(
              'List of [email log](/docs/api/email_logs) objects for the send request. Each entry describes one email that was sent or attempted.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceId: t.procedure
    .input(
      v.object({
        line_items_limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(300),
            ),
            100,
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        line_items_offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        'invoice-id': v.string(),
      }),
    )
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesCreateForChargeItemsAndCharges: t.procedure
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdUpdateDetails: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRecordPayment: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          transaction: v.pipe(
            TransactionSchema,
            v.description('Resource object representing transaction\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdDelete: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesImportInvoice: t.procedure
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          credit_note: v.optional(
            v.pipe(CreditNoteSchema, v.description('Resource object representing credit_note\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdResumeDunning: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRecordTaxWithheld: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdResendEinvoice: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRemoveTaxWithheld: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesPaymentReferenceNumbers: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['old_inv_001'], deprecated: false }),
          ),
        ),
        payment_reference_number: v.optional(
          v.pipe(
            v.partial(
              v.object({
                number: v.pipe(
                  v.partial(
                    v.object({
                      is: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                      in: v.pipe(
                        v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                        v.metadata({ examples: [null] }),
                      ),
                    }),
                  ),
                  v.description(
                    'This parameter is used to identify the PRN in the system and retrieve its corresponding payment information.\n**Note**:\nTo retrieve the PRN, the API requires either the invoice ID or the payment reference number to be provided by the user. If both values are missing, an error will be returned by the API.\n',
                  ),
                  v.metadata({ examples: ['001234'], deprecated: false }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  payment_reference_number: v.pipe(
                    PaymentReferenceNumberSchema,
                    v.description('Resource object representing payment_reference_number'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRemovePaymentScheduleScheme: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdCollectPayment: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          transaction: v.pipe(
            TransactionSchema,
            v.description('Resource object representing transaction\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdSyncUsages: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRefund: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          transaction: v.pipe(
            TransactionSchema,
            v.description('Resource object representing transaction\n'),
          ),
          credit_note: v.optional(
            v.pipe(CreditNoteSchema, v.description('Resource object representing credit_note\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdRecordRefund: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          transaction: v.optional(
            v.pipe(TransactionSchema, v.description('Resource object representing transaction\n')),
          ),
          credit_note: v.optional(
            v.pipe(CreditNoteSchema, v.description('Resource object representing credit_note\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIdPdf: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          download: v.pipe(
            DownloadSchema,
            v.description('Resource object representing download\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIdDownloadEinvoice: t.procedure
    .input(v.object({ 'invoice-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          downloads: v.pipe(
            v.array(v.pipe(DownloadSchema, v.description('Resource object representing download'))),
            v.description('Resource object representing download\n'),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIdPayments: t.procedure
    .input(
      v.object({
        'invoice-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  transaction: v.pipe(
                    TransactionSchema,
                    v.description('Resource object representing transaction\n'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIdPaymentVouchers: t.procedure
    .input(
      v.object({
        'invoice-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        status: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['active', 'consumed', 'expired', 'failure']),
                  v.description(
                    '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['active', 'consumed', 'expired', 'failure']),
                  v.description(
                    '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['active', 'consumed', 'expired', 'failure']),
                  v.description(
                    '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['active', 'consumed', 'expired', 'failure']),
                  v.description(
                    '* `active` - Active and ready to be consumed\n* `consumed` - Consumed for a transaction and cannot be used again\n* `expired` - Expired before consumed and cannot be used again\n* `failure` - Failed to create the voucher due to gateway rejection',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['active, consumed, expired'], deprecated: false }),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.partial(
              v.looseObject({
                asc: v.pipe(v.picklist(['date', 'updated_at']), v.metadata({ examples: [null] })),
                desc: v.pipe(v.picklist(['date', 'updated_at']), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  payment_voucher: v.pipe(
                    PaymentVoucherSchema,
                    v.description('Resource object representing payment_voucher'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
