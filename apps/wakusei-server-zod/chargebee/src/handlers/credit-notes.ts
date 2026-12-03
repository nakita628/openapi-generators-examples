import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreditNoteSchema,
  DownloadSchema,
  EmailLogSchema,
  InvoiceSchema,
  TransactionSchema,
} from '../components'

export const postCreditNotesCreditNoteIdRecordRefund = os
  .route({
    method: 'POST',
    path: '/credit_notes/{credit-note-id}/record_refund',
    tags: ['credit_notes'],
    summary: 'Record refund for a credit note',
    description:
      'Records a refund for a refundable credit note.\n\nThis API does not process an actual refund for online payments by returning money to customers.\n\nUse this API to record refunds processed outside Chargebee (for example, directly through a payment gateway or via offline methods such as bank transfers or checks) so you can reconcile them in Chargebee.\n\nTo process refunds via Chargebee for online payments and automatically return money to customers, use the [Refund a credit note](/docs/api/credit_notes/refund-a-credit-note) API instead.  \n\n### Prerequisites \\& Constraints\n\n* The credit note [`type`](/docs/api/credit_notes/credit_note-object#type) must be `refundable`.\n* The credit note [`status`](/docs/api/credit_notes/credit_note-object#status) must be `refund_due`.  \n\n### Impacts\n\n**Transactions**  \nChargebee records the refunds by creating transactions of [`type`](/docs/api/transactions/transaction-object#type) `refund` and links them to the credit note. The refund transactions are recorded in the following order:\n\n1. [`linked_payments`](/docs/api/invoices/invoice-object#linked_payments) of the invoice associated with the credit note. This is recorded as [`linked_refunds[]`](/docs/api/credit_notes/credit_note-object#linked_refunds) in the credit note.\n2. [`linked_taxes_withheld`](/docs/api/invoices/invoice-object#linked_taxes_withheld) (if available). This is recorded as [`linked_tax_withheld_refunds[]`](/docs/api/credit_notes/credit_note-object#linked_tax_withheld_refunds) in the credit note.  \n\n### Implementation Notes\n\nBefore using this API, ensure:\n\n* The credit note [`type`](/docs/api/credit_notes/credit_note-object#type) is `refundable`.\n* The credit note [`status`](/docs/api/credit_notes/credit_note-object#status) is `refund_due`.\n* If [reason codes](https://www.chargebee.com/docs/billing/2.0/site-configuration/reason-codes#managing-reason-codes-for-credit-notes) are mandatory in Chargebee Billing, include the `refund_reason_code` parameter with a value from the configured list of codes.\n',
  })
  .input(z.object({ 'credit-note-id': z.string() }))
  .output(
    z
      .object({
        credit_note: CreditNoteSchema.meta({
          description: 'Resource object representing credit_note\n',
        }),
        transaction: TransactionSchema.meta({
          description: 'Resource object representing transaction\n',
        }).exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotesImportCreditNote = os
  .route({
    method: 'POST',
    path: '/credit_notes/import_credit_note',
    tags: ['credit_notes'],
    summary: 'Import credit note',
    description:
      "Imports a credit note into Chargebee Billing. This endpoint allows you to import a credit note from external systems, such as accounting software, into Chargebee.\n\nUse this operation during data migration or reconciliation to ensure historical credits are represented in the system. The credit note is linked to a reference [invoice](/docs/api/invoices) and can be allocated to other invoices or recorded as refunded to the customer.  \n\n### Impacts\n\n**Credit Note**  \nThe credit note's [`billing_address`](/docs/api/credit_notes/credit-note-object#credit_note_billing_address), [`shipping_address`](/docs/api/credit_notes/credit-note-object#credit_note_shipping_address), and [`vat_number`](/docs/api/credit_notes/credit-note-object#credit_note_vat_number) are copied from the reference invoice.\n\n`line_items[tax_exempt_reason]` is not accepted. Chargebee copies the tax-exempt reason from the reference invoice.\n\n* When every invoice line has the same tax-exempt reason, that reason applies to the credit note.\n* When `line_items[reference_line_item_id][]` is sent on every credit note line, Chargebee copies each line's reason from that invoice line. If any tax on the invoice line has no exempt reason, the credit note line is not treated as exempt.\n* For `zero_rated`, [`line_items.is_taxed`](/docs/api/credit_notes/credit-note-object#line_items_is_taxed) matches the invoice line when `line_items[reference_line_item_id][]` is sent. A line imported with [`line_items[tax_exempt_reason]`](/docs/api/invoices/import-invoice) of `zero_rated` has `is_taxed` set to `true`. The credit note line that references it does too, including when every invoice line is `zero_rated`. If that reference is omitted, the credit note line is stored with `is_taxed` set to `false`. An invoice imported with `tax_override_reason` of `zero_rated` has `is_taxed` set to `false`, and the credit note line does too.\n* When a copied reason is `reverse_charge`, Chargebee copies `vat_number` from the reference invoice onto the credit note.  \n**Invoices**  \n\n##### Reference invoice\n\n* See [Impact on reference invoice](/docs/api/credit_notes/credit-note-object#ref-invoice-impact).\n\n##### Other invoices\n\n* If `allocations[]` are provided, then for each allocated invoice:\n  * the invoice's `amount_due` decreases by the allocated amount\n  * the invoice `status` changes to `paid` if the `amount_due` becomes zero\n* an [applied credit](/docs/api/invoices/invoice-object#applied_credits) record is created to track the allocation.  \n**Transactions**  \nIf `linked_refunds[]` are provided, then for each refund provided, a [`transaction`](/docs/api/transactions/transaction-object) of `type` `refund` is created with `status` set to `success`.  \n\n### Implementation Notes\n\n* Pass `line_items[reference_line_item_id][]` on every credit note line to keep each invoice line's tax-exempt reason. By default, import fails when the invoice lines have different reasons and any credit note line omits that reference. When `app.tax.allow_multiple_tax_override_reason_on_cn_import` is enabled, that import is allowed and every credit note line uses the first invoice line's tax-exempt reason.\n* For `zero_rated`, pass `line_items[reference_line_item_id][]` so `line_items.is_taxed` matches the invoice line. Omitting that reference stores `is_taxed` as `false`.\n* This operation does not accept `line_items[tax_exempt_reason]` or `vat_number`. The reference invoice must already have `vat_number` when a copied reason is `reverse_charge`.\n",
  })
  .output(
    z
      .object({
        credit_note: CreditNoteSchema.meta({
          description: 'Resource object representing credit_note\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotesCreditNoteIdDelete = os
  .route({
    method: 'POST',
    path: '/credit_notes/{credit-note-id}/delete',
    tags: ['credit_notes'],
    summary: 'Delete a credit note',
    description:
      'This API [deletes a credit note.](https://www.chargebee.com/docs/credit-notes.html#voiding-or-deleting-a-credit-note) A credit note once deleted, is deleted permanently. You cannot delete a credit which has already been deleted or refunded. If you try to delete a refunded or deleted credit note, an error message will be displayed.\n',
  })
  .input(z.object({ 'credit-note-id': z.string() }))
  .output(
    z
      .object({
        credit_note: CreditNoteSchema.meta({
          description: 'Resource object representing credit_note\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotesCreditNoteIdPdf = os
  .route({
    method: 'POST',
    path: '/credit_notes/{credit-note-id}/pdf',
    tags: ['credit_notes'],
    summary: 'Retrieve credit note as PDF',
    description:
      'Gets the credit note as PDF. The returned URL is secure and allows download. The URL will expire in 60 minutes.\n',
  })
  .input(z.object({ 'credit-note-id': z.string() }))
  .output(
    z
      .object({
        download: DownloadSchema.meta({ description: 'Resource object representing download\n' }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotesCreditNoteIdSendEinvoice = os
  .route({
    method: 'POST',
    path: '/credit_notes/{credit-note-id}/send_einvoice',
    tags: ['credit_notes'],
    summary: 'Send an einvoice for credit notes',
    description:
      'This endpoint is used to send an e-invoice for invoice.\nTo support cases like TDS and invoice edits, we need to stop auto e-invoice sending and be able to send e-invoices manually.\nThis endpoint schedules e-invoices manually. This operation is not allowed when any of the following condition matches:\n\n* If e-invoicing is not enabled at the site and customer level.\n\n* If there is an e-invoice generated already for the invoice.\n\n* If the **Use automatic e-invoicing** option is selected.\n\n* If there are no generated e-invoices with the `failed` or `skipped` status.\n\n* If the invoice status is `voided` or `pending`.\n\n',
  })
  .input(z.object({ 'credit-note-id': z.string() }))
  .output(
    z
      .object({
        credit_note: CreditNoteSchema.meta({
          description: 'Resource object representing credit_note\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotesCreditNoteIdVoid = os
  .route({
    method: 'POST',
    path: '/credit_notes/{credit-note-id}/void',
    tags: ['credit_notes'],
    summary: 'Void a credit note',
    description:
      'Void or invalidate the specified credit note.\n\nUse this operation for incorrectly generated credit notes, such as those with wrong details or created by mistake. This is a preferred method over [deleting the credit note](/docs/api/credit_notes/delete-a-credit-note), as it preserves the audit trail, allowing for future reference and compliance without removing the original record.  \n\n### Prerequisites \\& Constraints\n\n* The credit note `status` must not be `refunded` or `voided`.\n* For credit notes of `type` `refundable`, you must remove any allocations or linked refunds before voiding it. Note that only offline refunds can be removed; online refunds cannot.\n\nSee **Implementation Notes** for more details.  \n\n### Impacts\n\n**Invoices**  \nIf the credit note `type` is `adjustment`, the associated invoice `status` changes to `not_paid`, and the `amount_due` on the invoice increases by the amount that was allocated via the credit note.  \n\n### Implementation Notes\n\nBefore calling this API, ensure the following:\n\n* The credit note [`status`](/docs/api/credit_notes/credit_note-object#status) must not be `refunded` or `voided`.\n* For credit notes of [`type`](/docs/api/credit_notes/credit_note-object#type) `refundable`:\n  * Remove any [allocations](/docs/api/credit_notes/credit_note-object#allocations) of the credit note to invoices by calling the [Remove credit note from an invoice API](/docs/api/invoices/remove-credit-note-from-an-invoice).\n* Remove any [linked offline refunds](/docs/api/credit_notes/credit_note-object#linked_refunds) by calling the [Delete an offline transaction API](/docs/api/transactions/delete-an-offline-transaction).  \n\n#### Related APIs\n\n[Delete a credit note](/docs/api/credit_notes?prod_cat_ver=2#delete_a_credit_note)\n',
  })
  .input(z.object({ 'credit-note-id': z.string() }))
  .output(
    z
      .object({
        credit_note: CreditNoteSchema.meta({
          description: 'Resource object representing credit_note\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotesCreditNoteIdRefund = os
  .route({
    method: 'POST',
    path: '/credit_notes/{credit-note-id}/refund',
    tags: ['credit_notes'],
    summary: 'Refund a credit note',
    description:
      "Refunds a specified amount from a refundable credit note back to the customer's payment source.\n\nThis operation supports only refunds against online payments. The refund amount is returned to the customer through the [`payment_source`](/docs/api/payment_sources) associated with the transaction. If multiple transactions are associated with the credit note, call this API once for each transaction.\n\nTo record offline refunds, including those for [`linked_taxes_withheld`](/docs/api/invoices/invoice-object#linked_taxes_withheld), use the [Record refund for a credit note](/docs/api/credit_notes/refund-a-credit-note) API.  \n\n### Prerequisites \\& Constraints\n\n* The credit note [`type`](/docs/api/credit_notes/credit_note-object#type) is `refundable`.\n* The credit note [`status`](/docs/api/credit_notes/credit_note-object#status) is `refund_due`.\n* The credit note has an `amount_available` greater than 0.\n* Part or all of the credit note's `amount_available` is from online payments.\n* The credit note is not [standalone](https://www.chargebee.com/docs/billing/2.0/invoices-credit-notes-and-quotes/credit-notes#creating-standalone-credits); it has an associated invoice.\n* You can process partial refunds only if the associated payment gateway supports partial refund operations.  \n\n### Impacts\n\n**Credit note**  \n* The credit note's `amount_available` is reduced by the refunded amount.\n* The credit note's `status` is updated to `refunded` if the refunded amount is equal to the credit note's `amount_available`.\n* The credit note's [`linked_refunds`](/docs/api/credit_notes/credit_note-object#linked_refunds) is updated with the details of the refund transaction.  \n**Transaction**  \nChargebee creates a transaction of [`type`](/docs/api/transactions/transaction-object#type) `refund` and links it to the credit note under `credit_note.linked_refunds`.  \n\n### Implementation Notes\n\nBefore you call this API, make sure the following conditions are met:\n\n* The credit note [`type`](/docs/api/credit_notes/credit_note-object#type) is `refundable`.\n* The credit note [`status`](/docs/api/credit_notes/credit_note-object#status) is `refund_due`.\n* The credit note has an `amount_available` greater than 0.\n* The credit note has the `reference_invoice_id` set.\n",
  })
  .input(z.object({ 'credit-note-id': z.string() }))
  .output(
    z
      .object({
        credit_note: CreditNoteSchema.meta({
          description: 'Resource object representing credit_note\n',
        }),
        transaction: TransactionSchema.meta({
          description: 'Resource object representing transaction\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreditNotes = os
  .route({
    method: 'GET',
    path: '/credit_notes',
    tags: ['credit_notes'],
    summary: 'List credit notes',
    description: 'Lists all the Credit Notes.\n',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
      include_deleted: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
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
            .meta({ examples: ['CN_123'], deprecated: false }),
        )
        .exactOptional(),
      customer_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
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
            .meta({ examples: ['4gmiXbsjdm'], deprecated: false }),
        )
        .exactOptional(),
      subscription_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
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
            .meta({ examples: ['4gmiXbsjdm'], deprecated: false }),
        )
        .exactOptional(),
      reference_invoice_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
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
            .meta({ examples: ['INVOICE_876'], deprecated: false }),
        )
        .exactOptional(),
      type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .enum(['adjustment', 'refundable', 'store'])
                .meta({
                  description:
                    '* `adjustment` - Adjustment Credit Note\n* `refundable` - Refundable Credit Note\n* `store` - Store Credit Note',
                  examples: [null],
                })
                .exactOptional(),
              is_not: z
                .enum(['adjustment', 'refundable', 'store'])
                .meta({
                  description:
                    '* `adjustment` - Adjustment Credit Note\n* `refundable` - Refundable Credit Note\n* `store` - Store Credit Note',
                  examples: [null],
                })
                .exactOptional(),
              in: z
                .enum(['adjustment', 'refundable', 'store'])
                .meta({
                  description:
                    '* `adjustment` - Adjustment Credit Note\n* `refundable` - Refundable Credit Note\n* `store` - Store Credit Note',
                  examples: [null],
                })
                .exactOptional(),
              not_in: z
                .enum(['adjustment', 'refundable', 'store'])
                .meta({
                  description:
                    '* `adjustment` - Adjustment Credit Note\n* `refundable` - Refundable Credit Note\n* `store` - Store Credit Note',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: ['adjustment'], deprecated: false }),
        )
        .exactOptional(),
      reason_code: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .enum([
                  'write_off',
                  'subscription_change',
                  'subscription_cancellation',
                  'subscription_pause',
                  'chargeback',
                  'product_unsatisfactory',
                  'service_unsatisfactory',
                  'order_change',
                  'order_cancellation',
                  'waiver',
                  'other',
                  'fraudulent',
                ])
                .meta({
                  description:
                    '* `write_off` - This reason will be set automatically for the Credit Notes created during invoice [Write Off](https://www.chargebee.com/docs/invoice-operations.html#write-off) operation.\n* `subscription_change` - This reason will be set automatically for Credit Notes created during Change Subscription operation when [proration](https://www.chargebee.com/docs/proration.html) is enabled\n* `subscription_cancellation` - This reason will be set automatically for Credit Notes created during cancel subscription operation\n* `subscription_pause` - This reason will be automatically set to credit notes created during pause/resume subscription operation.\n* `chargeback` - Can be set when you are recording your customer Chargebacks\n* `product_unsatisfactory` - Product Unsatisfactory\n* `service_unsatisfactory` - Service Unsatisfactory\n* `order_change` - Order Change\n* `order_cancellation` - Order Cancellation\n* `waiver` - Waiver\n* `other` - Can be set when none of the above reason codes are applicable\n* `fraudulent` - FRAUDULENT\n',
                  examples: [null],
                })
                .exactOptional(),
              is_not: z
                .enum([
                  'write_off',
                  'subscription_change',
                  'subscription_cancellation',
                  'subscription_pause',
                  'chargeback',
                  'product_unsatisfactory',
                  'service_unsatisfactory',
                  'order_change',
                  'order_cancellation',
                  'waiver',
                  'other',
                  'fraudulent',
                ])
                .meta({
                  description:
                    '* `write_off` - This reason will be set automatically for the Credit Notes created during invoice [Write Off](https://www.chargebee.com/docs/invoice-operations.html#write-off) operation.\n* `subscription_change` - This reason will be set automatically for Credit Notes created during Change Subscription operation when [proration](https://www.chargebee.com/docs/proration.html) is enabled\n* `subscription_cancellation` - This reason will be set automatically for Credit Notes created during cancel subscription operation\n* `subscription_pause` - This reason will be automatically set to credit notes created during pause/resume subscription operation.\n* `chargeback` - Can be set when you are recording your customer Chargebacks\n* `product_unsatisfactory` - Product Unsatisfactory\n* `service_unsatisfactory` - Service Unsatisfactory\n* `order_change` - Order Change\n* `order_cancellation` - Order Cancellation\n* `waiver` - Waiver\n* `other` - Can be set when none of the above reason codes are applicable\n* `fraudulent` - FRAUDULENT\n',
                  examples: [null],
                })
                .exactOptional(),
              in: z
                .enum([
                  'write_off',
                  'subscription_change',
                  'subscription_cancellation',
                  'subscription_pause',
                  'chargeback',
                  'product_unsatisfactory',
                  'service_unsatisfactory',
                  'order_change',
                  'order_cancellation',
                  'waiver',
                  'other',
                  'fraudulent',
                ])
                .meta({
                  description:
                    '* `write_off` - This reason will be set automatically for the Credit Notes created during invoice [Write Off](https://www.chargebee.com/docs/invoice-operations.html#write-off) operation.\n* `subscription_change` - This reason will be set automatically for Credit Notes created during Change Subscription operation when [proration](https://www.chargebee.com/docs/proration.html) is enabled\n* `subscription_cancellation` - This reason will be set automatically for Credit Notes created during cancel subscription operation\n* `subscription_pause` - This reason will be automatically set to credit notes created during pause/resume subscription operation.\n* `chargeback` - Can be set when you are recording your customer Chargebacks\n* `product_unsatisfactory` - Product Unsatisfactory\n* `service_unsatisfactory` - Service Unsatisfactory\n* `order_change` - Order Change\n* `order_cancellation` - Order Cancellation\n* `waiver` - Waiver\n* `other` - Can be set when none of the above reason codes are applicable\n* `fraudulent` - FRAUDULENT\n',
                  examples: [null],
                })
                .exactOptional(),
              not_in: z
                .enum([
                  'write_off',
                  'subscription_change',
                  'subscription_cancellation',
                  'subscription_pause',
                  'chargeback',
                  'product_unsatisfactory',
                  'service_unsatisfactory',
                  'order_change',
                  'order_cancellation',
                  'waiver',
                  'other',
                  'fraudulent',
                ])
                .meta({
                  description:
                    '* `write_off` - This reason will be set automatically for the Credit Notes created during invoice [Write Off](https://www.chargebee.com/docs/invoice-operations.html#write-off) operation.\n* `subscription_change` - This reason will be set automatically for Credit Notes created during Change Subscription operation when [proration](https://www.chargebee.com/docs/proration.html) is enabled\n* `subscription_cancellation` - This reason will be set automatically for Credit Notes created during cancel subscription operation\n* `subscription_pause` - This reason will be automatically set to credit notes created during pause/resume subscription operation.\n* `chargeback` - Can be set when you are recording your customer Chargebacks\n* `product_unsatisfactory` - Product Unsatisfactory\n* `service_unsatisfactory` - Service Unsatisfactory\n* `order_change` - Order Change\n* `order_cancellation` - Order Cancellation\n* `waiver` - Waiver\n* `other` - Can be set when none of the above reason codes are applicable\n* `fraudulent` - FRAUDULENT\n',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: ['waiver'], deprecated: false }),
        )
        .exactOptional(),
      create_reason_code: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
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
            .meta({ examples: ['Other'], deprecated: false }),
        )
        .exactOptional(),
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .enum(['adjusted', 'refunded', 'refund_due', 'voided'])
                .meta({
                  description:
                    '* `adjusted` - When the Credit Note has been adjusted against an invoice.\n* `refunded` - When the entire credits (Credit Note amount) have been used (i.e either allocated to invoices or refunded).\n* `refund_due` - When the credits are yet to be used, or have been partially used.\n* `voided` - When the Credit Note has been cancelled.',
                  examples: [null],
                })
                .exactOptional(),
              is_not: z
                .enum(['adjusted', 'refunded', 'refund_due', 'voided'])
                .meta({
                  description:
                    '* `adjusted` - When the Credit Note has been adjusted against an invoice.\n* `refunded` - When the entire credits (Credit Note amount) have been used (i.e either allocated to invoices or refunded).\n* `refund_due` - When the credits are yet to be used, or have been partially used.\n* `voided` - When the Credit Note has been cancelled.',
                  examples: [null],
                })
                .exactOptional(),
              in: z
                .enum(['adjusted', 'refunded', 'refund_due', 'voided'])
                .meta({
                  description:
                    '* `adjusted` - When the Credit Note has been adjusted against an invoice.\n* `refunded` - When the entire credits (Credit Note amount) have been used (i.e either allocated to invoices or refunded).\n* `refund_due` - When the credits are yet to be used, or have been partially used.\n* `voided` - When the Credit Note has been cancelled.',
                  examples: [null],
                })
                .exactOptional(),
              not_in: z
                .enum(['adjusted', 'refunded', 'refund_due', 'voided'])
                .meta({
                  description:
                    '* `adjusted` - When the Credit Note has been adjusted against an invoice.\n* `refunded` - When the entire credits (Credit Note amount) have been used (i.e either allocated to invoices or refunded).\n* `refund_due` - When the credits are yet to be used, or have been partially used.\n* `voided` - When the Credit Note has been cancelled.',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: ['adjusted'], deprecated: false }),
        )
        .exactOptional(),
      date: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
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
            .meta({ examples: ['1435054328'], deprecated: false }),
        )
        .exactOptional(),
      total: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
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
            .meta({ examples: ['1200'], deprecated: false }),
        )
        .exactOptional(),
      price_type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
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
            .meta({ examples: ['tax_exclusive'], deprecated: false }),
        )
        .exactOptional(),
      amount_allocated: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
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
            .meta({ examples: ['1200'], deprecated: false }),
        )
        .exactOptional(),
      amount_refunded: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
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
            .meta({ examples: ['130'], deprecated: false }),
        )
        .exactOptional(),
      amount_available: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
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
            .meta({ examples: ['1400'], deprecated: false }),
        )
        .exactOptional(),
      voided_at: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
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
            .meta({ examples: ['1435054328'], deprecated: false }),
        )
        .exactOptional(),
      updated_at: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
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
            .meta({ examples: ['1243545465'], deprecated: false }),
        )
        .exactOptional(),
      sort_by: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .looseObject({
              asc: z
                .literal('date')
                .meta({ examples: [null] })
                .exactOptional(),
              desc: z
                .literal('date')
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: [null] }),
        )
        .exactOptional(),
      channel: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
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
            .meta({ examples: ['APP STORE'], deprecated: false }),
        )
        .exactOptional(),
      einvoice: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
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
            .meta({ examples: [null], deprecated: false }),
        )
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
                credit_note: CreditNoteSchema.meta({
                  description: 'Resource object representing credit_note',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotes = os
  .route({
    method: 'POST',
    path: '/credit_notes',
    tags: ['credit_notes'],
    summary: 'Create credit note',
    description:
      'Creates a credit note for the specified invoice.  \n\n### Impacts\n\n**Invoice**  \nSee [Impact on reference invoice](/docs/api/credit_notes/credit-note-object#ref-invoice-impact).  \n**Credit note**  \n* A new credit note of the specified `type` is created.\n* If the credit note `type` is `adjustment`:\n  * `total` and `amount_allocated` are set to the adjusted amount.\n  * `status` is set to `adjusted`.\n* If the credit note `type` is `refundable` or `store`:\n  * `total` and `amount_available` are set to the refundable amount.\n  * `status` is set to `refund_due`.\n* The `taxes[].amount` and `line_item_taxes[].tax_amount` are set to the corresponding values on the invoice, prorated by the ratio of `credit_note.total` to `invoice.total`.\n',
  })
  .output(
    z
      .object({
        credit_note: CreditNoteSchema.meta({
          description: 'Resource object representing credit_note\n',
        }),
        invoice: InvoiceSchema.meta({
          description: 'Resource object representing invoice\n',
        }).exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotesCreditNoteIdUpdate = os
  .route({
    method: 'POST',
    path: '/credit_notes/{credit-note-id}/update',
    tags: ['credit_notes'],
    summary: 'Update Credit Note Details',
    description:
      'Updates the [custom fields](/docs/api/advanced-features#custom-fields) and comment of a [credit note](/docs/api/credit_notes).\n\nUse this operation to add or change custom field values, or to attach an internal comment, without modifying other credit note attributes. Pass at least one credit note custom field or `comment`; otherwise the credit note is returned unchanged.  \n\n### Impacts\n\n**Credit note**  \n* Updates any credit note [custom fields](/docs/api/advanced-features#custom-fields) included in the request. Existing custom field values that you omit from the request are left unchanged.\n* Adds an internal [comment](/docs/api/comments) when you pass `comment`.\n',
  })
  .input(z.object({ 'credit-note-id': z.string() }))
  .output(
    z
      .object({
        credit_note: CreditNoteSchema.meta({
          description: 'Resource object representing credit_note\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreditNotesCreditNoteIdDownloadEinvoice = os
  .route({
    method: 'GET',
    path: '/credit_notes/{credit-note-id}/download_einvoice',
    tags: ['credit_notes'],
    summary: 'Download e-invoice for credit note',
    description:
      'Download the e-invoice for the credit note in both XML and PDF formats. The response consists of a `download` object for each format. The XML format follows the [structure as per Peppol BIS Billing v3.0](https://docs.peppol.eu/poacc/billing/3.0/syntax/ubl-creditnote/tree/).  \n**Note**\n\n* You can only download e-invoices when their `status` is `success` or `registered`.\n* There are some cases in which the PDF is not available for download. In such cases, you can obtain it from the XML by decoding the value for [cbc:EmbeddedDocumentBinaryObject](https://docs.peppol.eu/poacc/billing/3.0/syntax/ubl-creditnote/cac-AdditionalDocumentReference/cac-Attachment/cbc-EmbeddedDocumentBinaryObject/), which is the Base64-encoded version of the PDF.\n',
  })
  .input(z.object({ 'credit-note-id': z.string() }))
  .output(
    z
      .object({
        downloads: z
          .array(DownloadSchema.meta({ description: 'Resource object representing download' }))
          .meta({ description: 'Resource object representing download\n', examples: [null] }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotesCreditNoteIdResendEinvoice = os
  .route({
    method: 'POST',
    path: '/credit_notes/{credit-note-id}/resend_einvoice',
    tags: ['credit_notes'],
    summary: 'Resend failed einvoice in credit notes',
    description: 'Resend failed einvoice in credit notes.\n',
  })
  .input(z.object({ 'credit-note-id': z.string() }))
  .output(
    z
      .object({
        credit_note: CreditNoteSchema.meta({
          description: 'Resource object representing credit_note\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotesCreditNoteIdRemoveTaxWithheldRefund = os
  .route({
    method: 'POST',
    path: '/credit_notes/{credit-note-id}/remove_tax_withheld_refund',
    tags: ['credit_notes'],
    summary: 'Remove tax withheld refunds from a credit note',
    description:
      'Removes a [linked_tax_withheld_refunds](/docs/api/credit_notes/credit_note-object#linked_tax_withheld_refunds)\nrecord from the `credit_note`\n.\n',
  })
  .input(z.object({ 'credit-note-id': z.string() }))
  .output(
    z
      .object({
        credit_note: CreditNoteSchema.meta({
          description: 'Resource object representing credit_note\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreditNotesCreditNoteId = os
  .route({
    method: 'GET',
    path: '/credit_notes/{credit-note-id}',
    tags: ['credit_notes'],
    summary: 'Retrieve a credit note',
    description: 'Retrieves the Credit Note identified by the specified Credit Note number.\n',
  })
  .input(
    z.object({
      'credit-note-id': z.string(),
      line_items_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(300),
        )
        .default(100)
        .meta({ examples: [null], deprecated: false })
        .exactOptional(),
      line_items_offset: z
        .string()
        .max(1000)
        .meta({ examples: [null], deprecated: false })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        credit_note: CreditNoteSchema.meta({
          description: 'Resource object representing credit_note\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditNotesCreditNoteIdSendEmail = os
  .route({
    method: 'POST',
    path: '/credit_notes/{credit-note-id}/send_email',
    tags: ['credit_notes'],
    summary: 'Send Credit Note Email',
    description:
      "Sends the credit note email to the customer using the site's published **Send Credit Note Email** Engage notification template.\n\nUse this operation to resend or manually trigger the credit note email for a customer outside the normal notification schedule.  \n**Async-only**\nThis operation is [asynchronous only](/docs/api/async_response). You must send `Prefer: respond-async`, a unique `chargebee-request-id`, and a `chargebee-async-callback-url`. The HTTP response is `202 Accepted` with an empty body. When processing completes, Chargebee delivers the outcome to your [async callback URL](/docs/api/async_response) --- a successful `result` contains [`email_logs`](/docs/api/email_logs).  \n\n### Prerequisites \\& Constraints\n\n* Email Engage V2 must be enabled for the site.\n* The **Send Credit Note Email** notification template must be published and enabled.\n* The from address configured for the notification template must be verified.\n* The customer associated with the credit note must have a valid email address.\n* The credit note `status` must not be `voided`.\n* The credit note `reason_code` must not be `write_off`.  \n\n#### Related APIs\n\n[List email logs for a customer](/docs/api/email_logs?prod_cat_ver=2#list_email_logs_for_a_customer)\n",
  })
  .input(z.object({ 'credit-note-id': z.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
