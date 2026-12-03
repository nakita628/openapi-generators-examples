import { os } from '@orpc/server'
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

export const postInvoicesInvoiceIdDeleteLineItems = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/delete_line_items',
    tags: ['invoices'],
    summary: 'Delete line items',
    description: 'This endpoint is used to delete line items from "Pending" invoice.\n',
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdRemoveCreditNote = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/remove_credit_note',
    tags: ['invoices'],
    summary: 'Remove credit note from an invoice',
    description:
      'Removes the specified adjustment credit or refundable credit allocation applied to the invoice.  \n\n### Prerequisites \\& Constraints\n\n* The invoice status must not be `voided` or `pending`.\n* The credit note status must not be `voided`.\n* The credit note type must be `adjustment` or `refundable`.\n* Refundable credit allocation cannot be removed if the amount allocated exceeds the refundable amount on the invoice. See **Implementation Notes** for more details.  \n\n### Impacts\n\n**Invoice**  \n* The [`amount_due`](/docs/api/invoices/invoice-object#amount_due) increases by the [`allocations[i].allocated_amount`](/docs/api/credit_notes/credit-note-object#allocations) of the credit note.\n* The [`amount_adjusted`](/docs/api/invoices/invoice-object#amount_adjusted) decreases by the `allocations[i].allocated_amount` of the credit note if the `credit_note.type` is `adjustment`.\n* The [`write_off_amount`](/docs/api/invoices/invoice-object#write_off_amount) decreases by the `allocations[i].allocated_amount` of the credit note if the `credit_note.create_reason_code` is `Write Off`.\n* If the invoice [status](/docs/api/invoices/invoice-object#status) was `payment_due`, `not_paid`, or `posted`, the status does not change after the credit note is removed.\n* If the invoice status was `paid`:\n  * The status changes to `posted` if the [`due_date`](/docs/api/invoices/invoice-object#due_date) is in the future.\n* The status changes to `not_paid` if the due date is in the past.  \n**Credit note**  \n* The `amount_allocated` decreases and the `amount_available` increases by the `allocations[i].allocated_amount`, where `i` is such that `allocations[i].invoice_id` = `invoice.id`.  \n\n### Implementation Notes\n\nBefore you call this API, make sure that:\n\n* The invoice status is not `voided` or `pending`.\n* The credit note status is not `voided`.\n* The credit note type is `adjustment` or `refundable`.\n* For refundable credit notes, the amount allocated to the invoice via the credit note must not exceed the refundable amount on the invoice. The refundable amount on the invoice is calculated as: (total amount paid) + (total refundable credits allocated to the invoice) + (total tax withheld recorded on the invoice) - (total refundable credits issued against the invoice). Each of these amounts can be obtained as follows:\n  * amount allocated to the invoice via the credit note: `credit_note.allocations[i].allocated_amount` where `credit_note.allocations[i].invoice_id` == `invoice.id`.\n  * total amount paid: `invoice.amount_paid`.\n  * total refundable credits allocated to the invoice: sum of `invoice.applied_credits[i].applied_amount`\n  * total tax withheld recorded on the invoice: sum of `invoice.linked_taxes_withheld[i].amount`\n  * total refundable credits issued against the invoice: sum of `invoice.issued_credit_notes[i].cn_total`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdRemovePayment = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/remove_payment',
    tags: ['invoices'],
    summary: 'Remove payment from an invoice',
    description:
      "Removes a [payment](/docs/api/invoices/apply-payments-for-an-invoice) [transaction](/docs/api/invoices) that was applied to an invoice and moves the amount to the customer's excess payments balance.\n\nThis API does not refund the payment to the customer. To refund a payment transaction, use one of the following APIs:\n\n* For online payments, use [Refund a payment](/docs/api/transactions/refund-a-payment).\n* For offline payments, use [Record an offline refund](/docs/api/transactions/record-an-offline-refund).  \n\n### Prerequisites \\& Constraints\n\n* The invoice must not have any refunds or refundable credits issued. Specifically, there must be no [`issued_credit_notes`](/docs/api/invoices/invoice-object#issued_credit_notes) with a `cn_status` value of `refunded` or `refund_due` for the invoice.\n* The specified transaction must be linked to the invoice. It must match one of the [`linked_payments[].txn_id`](#invoice_linked_payments) for the invoice.\n* The [`status`](/docs/api/transactions/transaction-object#status) of the transaction must be `success`, `in_progress`, or `needs_attention`.  \n\n### Impacts\n\n**Invoice**  \n* The [`amount_due`](/docs/api/invoices/invoice-object#amount_due) on the invoice increases by the amount of the removed payment.\n* If the invoice [status](/docs/api/invoices/invoice-object#status) was `payment_due`, `not_paid`, or `posted`, the status does not change after a payment is removed.\n* If the invoice status was `paid`:\n  * The status changes to `posted` if the [`due_date`](/docs/api/invoices/invoice-object#due_date) is in the future.\n  * The status changes to `payment_due` if the `due_date` is in the past and [`auto_collection`](/docs/api/customers/customer-object#auto_collection) is `off`, or if `auto_collection` is `on` and dunning is in progress for the invoice.\n* The status changes to `not_paid` if the due date is in the past, [`auto_collection`](/docs/api/customers/customer-object#auto_collection) is `on`, and dunning was **not** in progress for the invoice.  \n**Transaction**  \nThe [`amount_unused`](/docs/api/transactions/transaction-object#amount_unused) on the transaction increases by the amount of the removed payment.  \n**Customer excess payments balance**  \nThe customer's [`excess_payments`](/docs/api/customers/customer-object#excess_payments) balance increases by the amount of the removed payment.  \n**Invoice dunning process**  \n* If the invoice status was `payment_due` before this operation, and dunning was in progress for the invoice, the dunning process continues as configured.\n* If the invoice status was `paid` before this operation, the dunning process **does not** resume.  \n\n### Implementation Notes\n\nBefore you call this API, make sure that:\n\n* There are no [`issued_credit_notes`](/docs/api/invoices/invoice-object#issued_credit_notes) with a `cn_status` value of `refunded` or `refund_due` for the invoice.\n* The specified transaction matches one of the [`linked_payments[].txn_id`](#invoice_linked_payments) for the invoice.\n* The [`status`](/docs/api/transactions/transaction-object#status) of the transaction is `success`, `in_progress`, or `needs_attention`.  \n\n#### Related APIs\n\n[Refund a payment](/docs/api/transactions?prod_cat_ver=2#refund_a_payment)[Record an offline refund](/docs/api/transactions?prod_cat_ver=2#record_an_offline_refund)  \n\n### FAQs\n\n#### Can I remove payments from multiple invoices at once?\n\nYes. To remove payments from multiple invoices in bulk, go to **Settings** \\> **Import** \\> **Export Data** \\> **Bulk Operation** , and select **Remove payment from Invoice**.  \n\n#### How can I track the history of payments removed from invoices?\n\nYou can view the history of payments removed from invoices in the **Activity Log** section of the invoice. The log shows all actions taken, including payments removed.\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdStopDunning = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/stop_dunning',
    tags: ['invoices'],
    summary: 'Stop dunning for invoice',
    description:
      'This API is used to stop dunning for "Payment Due" invoices that have been enabled for Auto Collection. When dunning is stopped, the status of the invoice will be changed to "Not Paid".\n',
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdApplyPayments = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/apply_payments',
    tags: ['invoices'],
    summary: 'Apply payments for an invoice',
    description:
      "Applies payment to a single invoice. You can either specify individual payment [transactions](/docs/api/transactions) as parameters, or Chargebee applies any available [excess payments](/docs/api/customers/customer-object#excess_payments) for that customer. If you specify individual transactions then any [un-applied amount](/docs/api/transactions/transaction-object#amount_unused) in those transactions will be used.  \n\n### Prerequisites \\& Constraints\n\n* The invoice's `status` must be `payment_due`, `posted`, or `not_paid`.\n* The customer must have excess payments available.  \n\n### Impacts\n\n**Invoice**  \nInvoice's [`amount_due`](/docs/api/invoices/invoice-object#amount_due) is updated to reflect the applied payment. If no amount remains, the invoice `status` becomes `paid`.  \n**Transactions**  \nWhen a payment is applied to an invoice, the [`amount_unused`](/docs/api/transactions/transaction-object#amount_unused) field of the associated transaction(s) is reduced accordingly.  \n**Payment Schedules**  \nIf a [`payment_schedule`](/docs/api/payment_schedules) exists for the invoice:\n\n* Chargebee reduces [`schedule_entries[].amount`](/docs/api/payment_schedules/payment_schedule-object#schedule_entries) for the entries the payment covers. An entry whose remaining amount reaches `0` is marked `paid`.\n* Chargebee adds the payment to [`reference_transactions[]`](/docs/api/payment_schedules/payment_schedule-object#reference_transactions).  \n**Accounting Integrations**  \nSynchronization to the accounting system will not proceed if the linked transaction contains a surplus balance.  \n\n### Implementation Notes\n\nBefore calling this API, ensure the following:\n\n* The `invoice` status is `not_paid`, `payment_due`, or `posted`.\n* Customer has [excess_payments](/docs/api/customers/customer-object#excess_payments) .\n",
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdApplyPaymentScheduleScheme = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/apply_payment_schedule_scheme',
    tags: ['invoices'],
    summary: 'Apply payment schedule scheme to an invoice',
    description:
      'Applying a payment schedule scheme to an invoice creates payment schedules, enabling the invoice to be paid in multiple, scheduled payments.  \n**Note:**\nThe invoice must be in `payment_due`\n.\n',
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdVoid = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/void',
    tags: ['invoices'],
    summary: 'Void an invoice',
    description:
      'Voids the specified invoice.\n\nUse this operation when:\n\n* The invoice was generated in error.\n* The invoice amount is incorrect.\n* The customer requests a change to the invoice.\n* The customer cancels the order.\n\nVoiding preserves the audit trail and allows for future reference and compliance without removing the original record.\n\n#### Regenerate or import an invoice\n\n* If the invoice is for the current term of a subscription, you can regenerate it using the [Regenerate an invoice API](/docs/api/subscriptions/regenerate-an-invoice).\n* If the invoice is not for the current term of a subscription, you can import it using the [Import an invoice API](/docs/api/invoices/import-invoice) or the UI [bulk import](https://www.chargebee.com/docs/2.0/bulk-operations.html#overview_available-bulk-operations) action.  \n\n### Prerequisites \\& Constraints\n\n* The invoice `status` must be `payment_due`, `posted`, or `not_paid`.\n* The invoice must not have any [`linked_payments`](/docs/api/invoices/invoice-object#linked_payments) with `txn_status` set to `success` or `in_progress`.\n* The `amount_adjusted` on the invoice must be zero.\n* The invoice must not have any [`applied_credits`](/docs/api/invoices/invoice-object#applied_credits) with `cn_status` set to `refunded` or `refund_due`.\n* The invoice must not have any [`issued_credit_notes`](/docs/api/invoices/invoice-object#issued_credit_notes) with `cn_status` set to `refunded` or `refund_due`.\n* The invoice must not have any [`linked_taxes_withheld`](/docs/api/invoices/invoice-object#linked_taxes_withheld).  \n\n### Impacts\n\n**Invoices**  \n* Chargebee sets the invoice `status` to `voided`.  \n**Subscription**  \n* If the invoice is for the current term of a subscription and you change the subscription later within the same term with [proration](/docs/api/subscriptions/update-subscription-for-items#prorate) enabled, Chargebee does not issue prorated credits.  \n**Customer**  \n* Chargebee adds back any promotional credits that were applied to the invoice to [`customer.balances.promotional_credits`](/docs/api/customers/customer-object#balances).  \n**Credit Note**  \n* If the [**Void invoices with credit note**](https://www.chargebee.com/docs/billing/2.0/kb/billing/how-to-enable-void-invoice-with-credit-note-setting) setting is enabled, Chargebee creates a credit note for the voided invoice:\n  * The credit note `type` is `adjustment`.\n  * The credit note `status` is `adjusted`.\n* The credit note `create_reason_code` is `Invoice Void`.  \n**Usages**  \n* Chargebee delinks the [`usage`](/docs/api/usages) resources associated with the invoice by clearing the `invoice_id` attribute.  \n**Integrations**  \n* Review how voiding an invoice impacts your [accounting](https://www.chargebee.com/docs/billing/2.0/integrations/finance-integration-index) integrations.  \n**Email**  \n* Voiding an invoice does not send a customer email. After the invoice is `voided`, send it with the [Send invoice email](/docs/api/invoices/send-invoice-email) API, from invoice details (**Send Email**), or from the Invoices index (bulk custom email).  \n\n### Implementation Notes\n\nBefore calling this API, ensure the following:\n\n* The invoice `status` is `payment_due`, `posted`, or `not_paid`.\n* [Remove](/docs/api/invoices/remove-payment-from-an-invoice) any `linked_payments` with `txn_status` set to `success` or `in_progress`.\n* [Remove](/docs/api/invoices/remove-credit-note-from-an-invoice) the following credits:\n  * any `applied_credits` with `cn_status` set to `refunded` or `refund_due`\n  * any `issued_credit_notes` with `cn_status` set to `refunded` or `refund_due`\n  * any `adjustment_credit_notes` with `cn_status` set to `adjusted`\n* [Remove](/docs/api/invoices/remove-tax-withheld-for-an-invoice) any `linked_taxes_withheld`.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdAddCharge = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/add_charge',
    tags: ['invoices'],
    summary: 'Add one-time charge to a pending invoice',
    description:
      'Adds a one-time charge to a [pending](/docs/api/invoices/invoice-object#status) invoice. A one-time charge is a charge that is added ad hoc to the invoice and does not represent a predefined [item price](/docs/api/item_prices). It appears in the invoice as a [line_item](/docs/api/invoices/invoice-object#line_items) of [entity_type](/docs/api/invoices/invoice-object#line_items_entity_type) `adhoc`.\n',
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdSendEinvoice = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/send_einvoice',
    tags: ['invoices'],
    summary: 'Send an einvoice for invoices',
    description:
      'This endpoint is used to send an e-invoice for invoice.\nTo support cases like TDS and invoice edits, we need to stop auto e-invoice sending and be able to send e-invoices manually.\nThis endpoint schedules e-invoices manually. This operation is not allowed when any of the following condition matches:\n\n* If e-invoicing is not enabled at the site and customer level.\n\n* If there is an e-invoice generated already for the invoice.\n\n* If the **Use automatic e-invoicing** option is selected.\n\n* If there are no generated e-invoices with the `failed` or `skipped` status.\n\n* If the invoice status is `voided` or `pending`.\n\n',
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesInvoiceIdPaymentSchedules = os
  .route({
    method: 'GET',
    path: '/invoices/{invoice-id}/payment_schedules',
    tags: ['invoices'],
    summary: 'Retrieve payment schedules for an invoice',
    description: 'This endpoint retrieves payment schedules created for an invoice.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdWriteOff = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/write_off',
    tags: ['invoices'],
    summary: 'Write off an invoice',
    description:
      'Write off the specified invoice.\n\nUse this operation to mark invoices as settled when they remain unpaid after multiple attempts to collect payment.\n\n#### Reverse a write-off\n\nYou can reverse the write-off by [removing the linked credit note](/docs/api/invoices/remove-credit-note-from-an-invoice).  \n\n### Prerequisites \\& Constraints\n\n* There must be no in-progress payments for the invoice.\n* The invoice `status` must be `payment_due`, `posted`, or `not_paid`.  \n\n### Impacts\n\n**Invoice**  \n* Chargebee sets the invoice `status` to `paid`.\n* Chargebee sets the invoice `write_off_amount` to the invoice `amount_due`.  \n**Credit Note**  \n* Chargebee creates a credit note with the following attributes:\n  * `type` is `adjustment`.\n  * `create_reason_code` is `Write Off`.\n* `total` is `invoice.amount_due`.  \n**Payment Schedules**  \n* If the invoice has an associated [`payment_schedule`](/docs/api/payment_schedules) [created](/docs/api/invoices/apply-payment-schedule-scheme-to-an-invoice) against it, Chargebee marks the schedule as paid. Chargebee sets [`schedule_entries[].status`](/docs/api/payment_schedules/payment_schedule-object#schedule_entries) to `paid`.  \n**RevRec**  \n* To understand how write-offs sync to RevRec, see the [write-off sync documentation](https://www.chargebee.com/docs/revrec/revenue-recognition/recognizing-chargebee-credit-notes#use-case-cancel-write-off).\n* To understand how write-offs affect bad debt expenses in RevRec, see the [bad debt expense documentation](https://www.chargebee.com/docs/revrec/revenue-recognition/bad-debt-expense).  \n**Accounting Integrations**  \n* Write-offs sync to accounting platforms based on configured sync rules. For more details, see the following documentation:\n  * [Intacct](https://www.chargebee.com/docs/billing/2.0/integrations/intacct-config#account-mapping-for-invoice-line-items)\n* [NetSuite](https://www.chargebee.com/docs/billing/2.0/integrations/netsuite-config)  \n\n### Implementation Notes\n\nBefore calling this API, ensure the following:\n\n* `invoice.status` is `payment_due`, `posted`, or `not_paid`.\n* `invoice.linked_payments[i].txn_status` is not `in_progress`. If it is, then wait for the `txn_status` to be finalized.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdAddChargeItem = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/add_charge_item',
    tags: ['invoices'],
    summary: 'Add a charge-item to a pending invoice',
    description:
      'This endpoint is used when [metered billing](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing) is enabled and it adds a [charge-item price](/docs/api/item_prices) to a `pending` invoice. To collect the accumulated charges by closing the invoice, call [Close a pending invoice](/docs/api/invoices/close-a-pending-invoice).\n',
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdPauseDunning = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/pause_dunning',
    tags: ['invoices'],
    summary: 'Pause dunning for invoice',
    description:
      'Pause [dunning](https://www.chargebee.com/docs/payments/2.0/dunning-v2.html) for the specified invoice until `expected_payment_date`. Chargebee cancels all configured payment collection [retry attempts](https://www.chargebee.com/docs/payments/2.0/dunning-v2.html) and dunning [email notifications](https://www.chargebee.com/docs/payments/2.0/dunning-v2.html#dunning-email-notifications) for the invoice until `expected_payment_date`.\n\n#### Prerequisites\n\nThis operation is only permitted for an invoice that meets *all* the following conditions:\n\n* The [status](/docs/api/invoices/invoice-object#status) of the invoice is `payment_due`.\n* The invoice belongs to a [subscription](/docs/api/subscriptions) or [customer](/docs/api/customers) with [`auto_collection`](/docs/api/v2/pcv-1/subscriptions/subscription-object#auto_collection) set to `on`.\n* The invoice does not have dunning paused currently.\n\n#### Automatic dunning resumption {#dunning_resume_process}\n\nUnless you [resume dunning](/docs/api/invoices/resume-dunning-for-invoice) for the invoice, Chargebee attempts to collect payment on the `expected_payment_date`. If payment collection fails, the next action is taken as follows:\n\n* If the `expected_payment_date` is within the dunning period for the invoice, Chargebee resumes any dunning retries and email notifications that remain after the pause period, and not attempt the retries or notifications that were canceled during the pause period.\n* If the `expected_payment_date` is after the dunning period for the invoice, the [final action](https://www.chargebee.com/docs/payments/2.0/dunning-v2.html) configured in Billing is initiated for the invoice and, if applicable, for the subscription.\n',
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoices = os
  .route({
    method: 'GET',
    path: '/invoices',
    tags: ['invoices'],
    summary: 'List invoices',
    description: 'Lists all the Invoices.\n',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      include_deleted: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                v.metadata({ examples: [null] }),
              ),
              lt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              lte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                v.metadata({ examples: [null] }),
              ),
              lt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              lte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                v.metadata({ examples: [null] }),
              ),
              lt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              lte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                v.metadata({ examples: [null] }),
              ),
              lt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              lte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                v.metadata({ examples: [null] }),
              ),
              lt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              lte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdVoidBeforeCapture = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/void_before_capture',
    tags: ['invoices'],
    summary: 'Void authorizations before capture',
    description:
      'Voids all outstanding scheduled-capture authorizations linked to an invoice before capture, then voids or writes off the invoice.\n\nUse this operation when an invoice has an outstanding delayed-capture authorization that must be released before the invoice is either voided or written off. Use `invoice_action` to choose whether the invoice is voided or written off.  \n\n### Prerequisites \\& Constraints\n\n* The invoice must have at least one outstanding scheduled-capture authorization with a capturable amount greater than zero.\n* The invoice `status` must be `payment_due`, `posted`, or `not_paid`.\n* The invoice must not have successful payments, taxes withheld, applied credit notes, adjustment amounts, refundable credits, or refunds in progress.\n* The outstanding authorization must not already have a successful or in-progress capture.\n* This operation is not supported for 2Checkout.  \n\n### Impacts\n\n**Authorizations**  \n* Chargebee voids all eligible outstanding scheduled-capture authorizations linked to the invoice at the payment gateway.  \n**Invoice**  \n* When `invoice_action` is `void`, Chargebee voids the invoice. The invoice `status` becomes `voided`.\n* When `invoice_action` is `write_off`, Chargebee writes off the invoice. The invoice `status` becomes `paid`, and `write_off_amount` is set to the invoice `amount_due`.  \n**Credit Note**  \n* When `invoice_action` is `write_off`, Chargebee creates an adjustment credit note for the write-off. The response includes the `credit_note` resource when one is generated.  \n\n### Implementation Notes\n\nBefore calling this API, ensure that the scheduled-capture authorization is still outstanding. If it has already been captured, if no eligible authorization remains, or if another conflicting payment operation is in progress, the API returns HTTP `409` with `api_error_code` set to `invalid_state_for_request`.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdClose = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/close',
    tags: ['invoices'],
    summary: 'Close a pending invoice',
    description:
      'Invoices for a subscription are created with a `pending` `status` when the subscription has `create_pending_invoices` attribute set to `true`. This API call finalizes a `pending` invoice. Any `refundable_credits` and `excess_payments` for the customer are applied to the invoice, and any payment due is collected automatically if `auto_collection` is `on` for the customer.\n\n#### Automation\n\nThis operation can be automated by using a [site setting](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/metered_billing#configuring-metered-billing). Moreover, the automation can be overridden at the [customer](/docs/api/customers/customer-object#auto_close_invoices) and [subscription](/docs/api/subscriptions/subscription-object#auto_close_invoices) level.\n',
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdApplyCredits = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/apply_credits',
    tags: ['invoices'],
    summary: 'Apply credits for an invoice',
    description:
      "Applies a customer's [refundable credits](/docs/api/customers/customer-object#refundable_credits) to a specified invoice.\n\nYou can either specify the credit notes to be applied, or let Chargebee apply the available credit notes automatically.  \n\n### Prerequisites \\& Constraints\n\n* The customer must have refundable credits available.\n* The invoice `status` must be `not_paid`, `payment_due`, or `posted`.  \n\n### Impacts\n\n**Invoice**  \n* The `amount_due` decreases by the amount of credits applied.\n* The invoice `status`:\n  * changes to `paid` if the applied credits fully cover the amount due.\n* remains unchanged if the applied credits only partially cover the amount due.  \n**Credit Notes**  \nThe credit note `status`:\n\n* changes to `refunded` if the entire `credit_note.amount_available` is applied to the invoice.\n* remains `refund_due` if only part of the `credit_note.amount_available` is applied.  \n\n### Implementation Notes\n\nBefore calling this API, make sure the following conditions are met:\n\n* `customer.refundable_credits` is non-zero.\n* The invoice `status` is `not_paid`, `payment_due`, or `posted`.\n* The `credit_note.customer_id` matches the `invoice.customer_id`.  \n\n#### Related APIs\n\n[Apply payments for an invoice](/docs/api/invoices?prod_cat_ver=2#apply_payments_for_an_invoice)[Collect payment for an invoice](/docs/api/invoices?prod_cat_ver=2#collect_payment_for_an_invoice)[Record an invoice payment](/docs/api/invoices?prod_cat_ver=2#record_an_invoice_payment)\n",
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdSendEmail = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/send_email',
    tags: ['invoices'],
    summary: 'Send Invoice Email',
    description:
      "Sends the invoice email to the customer using the site's published **Send Invoice Email** Engage notification template.\n\nUse this operation to resend or manually trigger the invoice email for a customer outside the normal notification schedule.  \n**Async-only**\nThis operation is [asynchronous only](/docs/api/async_response). You must send `Prefer: respond-async`, a unique `chargebee-request-id`, and a `chargebee-async-callback-url`. The HTTP response is `202 Accepted` with an empty body. When processing completes, Chargebee delivers the outcome to your [async callback URL](/docs/api/async_response) --- a successful `result` contains [`email_logs`](/docs/api/email_logs).  \n\n### Prerequisites \\& Constraints\n\n* Email Engage V2 must be enabled for the site.\n* The **Send Invoice Email** notification template must be published and enabled.\n* The from address configured for the notification template must be verified.\n* The customer associated with the invoice must have a valid email address.\n* The invoice `status` must be `paid`, `payment_due`, `not_paid`, `posted`, or `voided`.  \n\n#### Related APIs\n\n[List email logs for a customer](/docs/api/email_logs?prod_cat_ver=2#list_email_logs_for_a_customer)  \n\n#### Related APIs\n\n[List email logs for a customer](/docs/api/email_logs?prod_cat_ver=2#list_email_logs_for_a_customer)\n",
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        email_logs: v.pipe(
          v.array(v.pipe(EmailLogSchema, v.description('Resource object representing email_log'))),
          v.description(
            'List of [email log](/docs/api/email_logs) objects for the send request. Each entry describes one email that was sent or attempted.\n',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesInvoiceId = os
  .route({
    method: 'GET',
    path: '/invoices/{invoice-id}',
    tags: ['invoices'],
    summary: 'Retrieve an invoice',
    description: 'Retrieve the invoice for the specified invoice id.\n',
  })
  .input(
    v.object({
      'invoice-id': v.string(),
      line_items_limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(300),
            ),
            '100',
          ),
          v.metadata({ examples: [null], deprecated: false, default: 100 }),
        ),
      ),
      line_items_offset: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesCreateForChargeItemsAndCharges = os
  .route({
    method: 'POST',
    path: '/invoices/create_for_charge_items_and_charges',
    tags: ['invoices'],
    summary: 'Create invoice for items and one-time charges',
    description:
      'Creates an invoice for [charge-items](/docs/api/items) and [one-time charges](https://www.chargebee.com/docs/billing/2.0/product-catalog/charges#adding-quick-charges). The item prices must belong to items of `type` `charge`.\n\nYou can optionally override the line item name and description displayed on the invoice for charge-item prices and one-time charges. When `create_pending_invoice` is `true`, the invoice is created in `pending` status without collecting payment. You can review the invoice, add more charges if needed, and close it later via the [close a pending invoice](/docs/api/invoices/close-a-pending-invoice) operation.  \nOne-time charges are represented in an invoice as `line_items` with `entity_type` `adhoc`.\n',
  })
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdUpdateDetails = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/update_details',
    tags: ['invoices'],
    summary: 'Update invoice details',
    description:
      'This API allows you to update the invoice Billing/Shipping address, VAT, custom fields, and PO number. During this operation if Billing Info (Billing Address, vat_number), Shipping info and PO number are not already present in the system the data will be added. If data is already present, the existing values will be replaced. If info is present in the system, but not passed as part of the request, the info will not be removed from the system.  \n**Note:**\nThis updates the invoice only; it does not change the corresponding customer or subscription details. You cannot update the VAT number if the billing address is not present in the API request. If tax would change due to an address update, the update is rejected. For [AvaTax for Sales](https://www.chargebee.com/docs/avalara.html), `line1`--`line3`, `city`, `state`, `state_code`, and `zip` may be updated when the Avalara document is `SUCCESS` and `UNCOMMITTED` and a re-estimate shows unchanged tax. Updates that change `country` or `vat_number`, use line-item-level addresses, or apply to other third-party tax integrations are rejected.\n',
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdRecordPayment = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/record_payment',
    tags: ['invoices'],
    summary: 'Record an invoice payment',
    description:
      "Records an [offline payment](https://www.chargebee.com/docs/payments/2.0/offline-checkout/offline_payments) for an [invoice](/docs/api/invoices).\n\nUse this API to record payments that you receive outside Chargebee, such as bank transfers or checks, so that you can reconcile them against invoices.  \n\n### Prerequisites \\& Constraints\n\n* The invoice [`status`](/docs/api/invoices/invoice-object#status) must be `payment_due`, `posted`, or `not_paid`.  \n\n### Impacts\n\n**Invoice**  \n* The `amount_due` on the invoice decreases by `transaction[amount]` when the `transaction[status]` is `success`.\n* The invoice `status` changes to `paid` if the `amount_due` on the invoice becomes zero because of this payment. Otherwise, the `status` remains unchanged.  \n**Customer**  \nIf the recorded payment exceeds the invoice's `amount_due`, the excess is added to the customer's [`excess_payments`](/docs/api/customers/customer-object#excess_payments) balance.  \n**Payment Schedules**  \nIf a [`payment_schedule`](/docs/api/payment_schedules) exists for the invoice:\n\n* For a successful payment, Chargebee reduces [`schedule_entries[].amount`](/docs/api/payment_schedules/payment_schedule-object#schedule_entries) for the entries the payment covers. An entry whose remaining amount reaches `0` is marked `paid`.\n* Chargebee adds the payment to [`reference_transactions[]`](/docs/api/payment_schedules/payment_schedule-object#reference_transactions), including failed and in-progress attempts with `applied_amount` `0`.  \n\n### Implementation Notes\n\nBefore calling this API, ensure the following:\n\n* The invoice `status` must be `payment_due`, `posted`, or `not_paid`.\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdDelete = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/delete',
    tags: ['invoices'],
    summary: 'Delete an invoice',
    description:
      'Deletes the specified invoice.\n\n#### Void the invoice\n\nIf the invoice was generated incorrectly, [void](/docs/api/invoices/void-an-invoice) it instead of deleting it. Voiding preserves the audit trail and allows for future reference and compliance without removing the original record.\n\n#### Regenerate or import an invoice\n\n* If the invoice is for the current term of a subscription, you may regenerate it using the [Regenerate an invoice API](/docs/api/subscriptions/regenerate-an-invoice).\n* If the invoice is not for the current term of a subscription, you may import it using the [Import an invoice API](/docs/api/invoices/import-invoice) or the UI [bulk import](https://www.chargebee.com/docs/2.0/bulk-operations.html#overview_available-bulk-operations) action.  \n\n### Prerequisites \\& Constraints\n\n* The invoice should not have any [`linked_payments`](/docs/api/invoices/invoice-object#linked_payments) with `txn_status` as `success` or `in_progress`.\n* The `amount_adjusted` on the invoice should be zero.\n* The invoice should not have any [`applied_credits`](/docs/api/invoices/invoice-object#applied_credits) with `cn_status` as `refunded` or `refund_due`.\n* The invoice should not have any [`issued_credit_notes`](/docs/api/invoices/invoice-object#issued_credit_notes) with `cn_status` as `refunded` or `refund_due`.\n* The invoice should not have any [`linked_taxes_withheld`](/docs/api/invoices/invoice-object#linked_taxes_withheld).\n* The invoice must not belong to a [gift subscription](/docs/api/gifts).  \n\n### Impacts\n\n**Invoices**  \n* The invoice is marked as `deleted` = `true` and can only be retrieved using the [List invoices API](/docs/api/invoices/list-invoices) by using the parameter `include_deleted=true`.\n* If the invoice is the first invoice for a subscription or customer (`invoice.first_invoice` = `true`), the next invoice generated for the subscription or customer is marked as the first invoice.  \n**Subscription**  \n* If the invoice is for the current term of a subscription and the subscription is changed later with [proration](/docs/api/subscriptions/update-subscription-for-items#prorate) enabled, no prorated credits are issued.  \n**Usages**  \n* Deleting an invoice permanently deletes all associated [usages](/docs/api/usages). To regenerate the data, [add](/docs/api/usages/create-a-usage) or [bulk import](https://www.chargebee.com/docs/2.0/bulk-operations.html#overview_available-bulk-operations) usages and then regenerate the invoice.  \n**Usage Events**  \n* Deleting an invoice does **not** delete the associated [`usage_event`](/docs/api/usage_events) resources.  \n**Integrations**  \n* Verify the impacts of deleting an invoice on your [accounting](https://www.chargebee.com/docs/billing/2.0/integrations/finance-integration-index) integrations.  \n\n### Implementation Notes\n\nBefore calling this API, ensure the following:\n\n* [Remove](/docs/api/invoices/remove-payment-from-an-invoice) any `linked_payments` with `txn_status` as `success` or `in_progress`.\n* [Remove](/docs/api/invoices/remove-credit-note-from-an-invoice) the following credits:\n  * any `applied_credits` with `cn_status` as `refunded` or `refund_due`\n  * any `issued_credit_notes` with `cn_status` as `refunded` or `refund_due`\n  * any `adjustment_credit_notes` with `cn_status` as `adjusted`\n* [Remove](/docs/api/invoices/remove-tax-withheld-for-an-invoice) any `linked_taxes_withheld`.\n',
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesImportInvoice = os
  .route({
    method: 'POST',
    path: '/invoices/import_invoice',
    tags: ['invoices'],
    summary: 'Import invoice',
    description:
      'Imports an invoice into Chargebee Billing.\n\nUse this API to import invoices from your other billing or accounting system into Chargebee Billing. You can import both current-term and historical invoices.  \n**Caution: Importing current-term invoices**\nTo ensure accurate [proration](https://www.chargebee.com/docs/billing/2.0/subscriptions/proration#proration) for any changes to the subscription in the current term, import only one current-term invoice. Chargebee considers only the first imported invoice for the current term when calculating proration. If you have multiple invoices for the current term in the source system, consolidate them into a single invoice before importing it into Chargebee.  \n\n### Impacts\n\n**RevenueStory**  \n* You must run the [MRR History Builder](https://www.chargebee.com/docs/billing/2.0/reports-and-analytics/monthly-recurring-revenue#how-are-the-metrics-calculated-from-historical-data) to update Revenue Story metrics after importing invoices. [Contact Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to do this.  \n**Accounting Integrations**  \n* Chargebee Billing [accounting integrations](https://www.chargebee.com/docs/billing/2.0/integrations/finance-integration-index) sync imported invoices, unless you disable them from syncing.  \n\n### Implementation Notes\n\n* If discounts are present on the invoice, then the following parameters must be passed:\n  * `discounts[entity_type][]`\n  * `discounts[amount][]`\n  * `discounts[line_item_id][i]` if `discounts[entity_type][i]` is `item_level_coupon` or `document_level_coupon`.\n* If taxes are present on the invoice, then the following parameters must be passed:\n  * `taxes[name][]`\n  * `taxes[rate][]`\n  * `line_items[tax*_name][]`\n  * `line_items[tax*_amount][]`\n  * `line_items[is_partial_tax_applied][]` and `line_items[taxable_amount][]` when tax applies to only a portion of the line item amount. When `line_items[is_partial_tax_applied][]` is `true`, `line_items[taxable_amount][]` is required.\n* To exempt one line, pass `line_items[tax_exempt_reason][]` and omit taxes for that line. Do not pass it together with `tax_override_reason`. `reverse_charge` requires `vat_number`. Omit this parameter when `status` is `pending`. Do not send `tax_not_configured`.\n* `zero_rated` may include line item taxes only when every matching `taxes[rate]` and `line_items[tax*_amount]` is `0`.\n* `line_items.is_taxed` depends on where `zero_rated` is set:\n  * `line_items[tax_exempt_reason][]` of `zero_rated` stores the line with tax rate `0`, tax amount `0`, and [`line_items.is_taxed`](/docs/api/invoices/invoice-object#line_items_is_taxed) set to `true`.\n  * `tax_override_reason` of `zero_rated` stores each line with [`line_items.is_taxed`](/docs/api/invoices/invoice-object#line_items_is_taxed) set to `false`.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdResumeDunning = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/resume_dunning',
    tags: ['invoices'],
    summary: 'Resume dunning for invoice',
    description:
      'Immediately resumes [dunning](https://www.chargebee.com/docs/payments/2.0/dunning-v2.html) for the specified invoice.\n\n* If the current time is within the dunning period for the invoice, Chargebee resumes any dunning [retries](https://www.chargebee.com/docs/payments/2.0/dunning-v2.html) and [email notifications](https://www.chargebee.com/docs/payments/2.0/dunning-v2.html#dunning-email-notifications) that remain after the pause period, and not attempt the retries or notifications that were canceled during the pause period.\n* If the current time is after the dunning period for the invoice, the [final action](https://www.chargebee.com/docs/payments/2.0/dunning-v2.html) configured in Billing is initiated for the invoice and, if applicable, for the subscription.\n\n#### Prerequisites\n\nThis operation is only permitted for an invoice with a [status](/docs/api/invoices/invoice-object#status) of `payment_due` and for which dunning was previously [paused](/docs/api/invoices/pause-dunning-for-invoice).\n',
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdRecordTaxWithheld = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/record_tax_withheld',
    tags: ['invoices'],
    summary: 'Record tax withheld for an invoice',
    description:
      'Records [tax_withheld](/docs/api/tax_withheld) by the customer against the invoice specified. This operation is allowed only when all of the following conditions are true:\n\n* Tax Amount Withheld is enabled.\n* The `invoice` does not have a `linked_taxes_withheld` record associated with it already.\n* `invoice.amount_due` is greater than zero.\n* `invoice.status` is one of the following: `payment_due`, `not_paid`, or `posted`.\n',
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdResendEinvoice = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/resend_einvoice',
    tags: ['invoices'],
    summary: 'Resend failed einvoice in invoices',
    description: 'Resend failed einvoice of an invoice to the customer using this API.\n',
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdRemoveTaxWithheld = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/remove_tax_withheld',
    tags: ['invoices'],
    summary: 'Remove tax withheld for an invoice',
    description:
      'Removes a [linked_taxes_withheld](/docs/api/invoices/invoice-object#linked_taxes_withheld) record from the `invoice` specified. This operation is allowed only when all of the following conditions are true:\n\n* [invoice.status](/docs/api/invoices/invoice-object#status) is one of the following: `payment_due`, `not_paid`, or `posted`.\n* There are no [adjustment_credit_notes](/docs/api/invoices/invoice-object#adjustment_credit_notes) associated with the invoice.\n* There are no [issued_credit_notes](/docs/api/invoices/invoice-object#issued_credit_notes) associated with the invoice.\n',
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesPaymentReferenceNumbers = os
  .route({
    method: 'GET',
    path: '/invoices/payment_reference_numbers',
    tags: ['invoices'],
    summary: 'List payment reference numbers',
    description:
      'This API endpoint allows users to retrieve the payment reference numbers (PRNs) associated with an invoice. Only one PRN is allowed per payment type. You can use the `invoice_id`\nor the `payment_reference_number[number]`\nto retrieve the PRN.\n',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdRemovePaymentScheduleScheme = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/remove_payment_schedule_scheme',
    tags: ['invoices'],
    summary: 'Remove payment schedule scheme from an invoice',
    description:
      'Cancels remaining unpaid [schedule entries](/docs/api/payment_schedules/payment_schedule-object#schedule_entries) on an invoice.\n\nUse this when a payment schedule was [applied](/docs/api/invoices/apply-payment-schedule-scheme-to-an-invoice) in error or is no longer required. Unpaid schedule entries are set to `voided`; paid entries and their payments are preserved. After this operation, Chargebee no longer collects the invoice through scheduled installments.  \n**Note:**\nThe invoice must be in `payment_due`, `posted`, or `not_paid` status and must have an associated payment schedule. Use [Retrieve payment schedules for an invoice](/docs/api/invoices/retrieve-payment-schedules-for-an-invoice) to verify.  \n\n### Prerequisites \\& Constraints\n\n* The invoice [status](/docs/api/invoices/invoice-object#status) must be `payment_due`, `posted`, or `not_paid`.\n* The invoice must have a payment schedule created via [Apply payment schedule scheme to an invoice](/docs/api/invoices/apply-payment-schedule-scheme-to-an-invoice).\n* The invoice must not have any [`linked_payments`](/docs/api/invoices/invoice-object#linked_payments) with `txn_status` set to `in_progress`.\n* The operation is not allowed if all [`schedule_entries[].status`](/docs/api/payment_schedules/payment_schedule-object#schedule_entries) on the payment schedule are `paid`.  \n\n### Impacts\n\n**Invoice**  \nReturns the updated invoice. Unpaid installment collection stops; any payments already collected for paid schedule entries remain applied on the invoice.  \n**Payment schedule**  \n* The parent [`payment_schedule`](/docs/api/payment_schedules) is retained on the invoice.\n* Paid [`schedule_entries`](/docs/api/payment_schedules/payment_schedule-object#schedule_entries) are preserved.\n* Unpaid `schedule_entries[].status` values (`posted` or `payment_due`) are set to `voided`.  \n\n#### Related APIs\n\n[Apply payment schedule scheme to an invoice](/docs/api/invoices?prod_cat_ver=2#apply_payment_schedule_scheme_to_an_invoice)[Retrieve payment schedules for an invoice](/docs/api/invoices?prod_cat_ver=2#retrieve_payment_schedules_for_an_invoice)\n',
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdCollectPayment = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/collect_payment',
    tags: ['invoices'],
    summary: 'Collect payment for an invoice',
    description:
      "Collects a specified amount of payment for an invoice, via a specified online payment method.  \n\n#### Offline payments\n\nWhen there is no payment method available, and if you wish to record an offline payment, use the [Record an offline payment API](/docs/api/invoices/record-an-invoice-payment) instead.  \n\n### Prerequisites \\& Constraints\n\n* The invoice `status` must be `payment_due`, `posted`, or `not_paid`.\n* The invoice `channel` must not be `app_store` or `play_store`.\n* The invoice's [`amount_to_collect`](/docs/api/invoices/invoice-object#amount_to_collect) must be greater than 0.\n* A valid `payment_source` must be associated with the customer.  \n\n### Impacts\n\n**Invoice**  \n* The invoice `status` changes to `paid` if the `amount_due` on the invoice becomes zero because of this payment. Otherwise, the `status` remains unchanged.  \n**Payment Schedules**  \nIf a [`payment_schedule`](/docs/api/payment_schedules) exists for the invoice:\n\n* For a successful payment, Chargebee reduces [`schedule_entries[].amount`](/docs/api/payment_schedules/payment_schedule-object#schedule_entries) for the entries the payment covers. An entry whose remaining amount reaches `0` is marked `paid`.\n* Chargebee adds the payment to [`reference_transactions[]`](/docs/api/payment_schedules/payment_schedule-object#reference_transactions), including failed and in-progress attempts with `applied_amount` `0`.  \n\n#### Related APIs\n\n[Record an offline payment](/docs/api/invoices?prod_cat_ver=2#record_an_invoice_payment)\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdSyncUsages = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/sync_usages',
    tags: ['invoices'],
    summary: 'Sync usages',
    description:
      'Updates the [`quantity`](/docs/api/invoices/invoice-object#line_items_quantity) for `metered` [`line_items`](/docs/api/invoices/invoice-object#line_items) of an invoice to reflect the latest [usage](/docs/api/usages) data.\n**Note:** This operation is done automatically while [closing](/docs/api/invoices/close-a-pending-invoice) the invoice.\n',
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        invoice: v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdRefund = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/refund',
    tags: ['invoices'],
    summary: 'Refund an invoice',
    description:
      'Refunds online payments or online refundable credit notes applied to an invoice.\n\nIf multiple [transactions](/docs/api/invoices/invoice-object#linked_payments) or [credit note allocations](/docs/api/invoices/invoice-object#applied_credits) are associated with the invoice, the refund can be processed only for one transaction or allocation at a time. The refund amount is returned to the customer through the [`payment_source`](/docs/api/payment_sources) associated with the transaction.\n\nFor recording offline refunds, including those for [`linked_taxes_withheld`](/docs/api/invoices/invoice-object#linked_taxes_withheld), use the [Record refund for an invoice](/docs/api/invoices/record-refund-for-an-invoice) API.  \n\n### Prerequisites \\& Constraints\n\n* The invoice must have a [refundable amount](/docs/api/invoices/invoice-object#refundable-amount) derived from online transactions.\n* There must be no `linked_payments` with a status of `in-progress`.\n* Partial refunds can be processed only if the associated payment gateway supports partial refund operations.\n* Ensure that all parameter-level requirements are met.  \n\n### Impacts\n\n**Invoice**  \n* The invoice status does **not** change after this operation.  \n**Credit note**  \n* A refundable [credit note](/docs/api/credit_notes) is created for the invoice to capture the refund details.  \n\n### Implementation Notes\n\nBefore calling this API, ensure the following:\n\n* The invoice must have a refundable amount derived from online transactions. The refundable amount is calculated as: `linked_payments[].amount` for online payments + `applied_credits[].applied_amount` - `issued_credit_notes[].cn_total`\n* There must be no `linked_payments` with a status of `in-progress`.\n* All parameter-level requirements are met.  \n\n#### Related APIs\n\n[Record refund for an invoice](/docs/api/invoices?prod_cat_ver=2#record_refund_for_an_invoice)\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdRecordRefund = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/record_refund',
    tags: ['invoices'],
    summary: 'Record refund for an invoice',
    description:
      'Record a full or partial offline refund for an invoice.\n\nUse this API to record refunds processed outside Chargebee (for example, directly through a payment gateway or via offline methods such as bank transfers or checks) so you can reconcile them in Chargebee.\n\n**Important:** This API does not process actual refunds for online payments or return money to customers through the payment gateway. To process refunds for online payments and return money to customers, use the [Refund an invoice](/docs/api/invoices/refund-an-invoice) API instead.  \n\n### Prerequisites \\& Constraints\n\nThe invoice must have a [refundable amount](/docs/api/invoices/invoice-object#refundable-amount). (See Implementation Notes for details.)  \n\n### Impacts\n\n**Credit note**  \nChargebee creates a `refundable` [credit note](/docs/api/credit_notes/credit-note-object) with [`status`](/docs/api/credit_notes/credit_note-object#status) set to `refunded`.  \n**Transactions**  \nChargebee records the refunds by creating transactions of [`type`](/docs/api/transactions/transaction-object#type) `refund` and links them to the credit note. The refund transactions are recorded in the following order:\n\n1. [`linked_payments`](/docs/api/invoices/invoice-object#linked_payments) for offline transactions. This is recorded as [`linked_refunds[]`](/docs/api/credit_notes/credit_note-object#linked_refunds) in the credit note.\n2. [`linked_taxes_withheld`](/docs/api/invoices/invoice-object#linked_taxes_withheld) (if available). This is recorded as [`linked_tax_withheld_refunds[]`](/docs/api/credit_notes/credit_note-object#linked_tax_withheld_refunds) in the credit note.\n3. `linked_payments` for online transactions (after offline payments and taxes withheld are exhausted). This is recorded as [`linked_refunds[]`](/docs/api/credit_notes/credit_note-object#linked_refunds) in the credit note.\n\n**Example**\n\nConsider an invoice with the following payments and tax withheld:\n\n* Offline payments: $30\n* Online payments: $20\n* Tax withheld: $5\n\nWhen you record a refund of $40, Chargebee allocates the refund as follows:\n\n* Refund against offline payments: $30\n* Refund against tax withheld: $5\n* Refund against online payments: $5  \n\n### Implementation Notes\n\nBefore calling this API, perform the following checks:\n\n* The invoice must have a [refundable amount](/docs/api/invoices/invoice-object#refundable-amount).\n* Ensure the `transaction[date]` is on or after the invoice date and not in the future.\n* Include the `transaction[amount]` parameter to specify the refund amount. If you omit this parameter, the system records the entire refundable amount as refunded.\n* If [reason codes](https://www.chargebee.com/docs/billing/2.0/site-configuration/reason-codes#managing-reason-codes-for-credit-notes) are mandatory in Chargebee Billing, include the `credit_note[create_reason_code]` parameter with a value from the configured list of codes.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoicesInvoiceIdPdf = os
  .route({
    method: 'POST',
    path: '/invoices/{invoice-id}/pdf',
    tags: ['invoices'],
    summary: 'Retrieve invoice as PDF',
    description:
      'Gets the invoice as PDF. The returned URL is secure and allows download. The URL will expire in 60 minutes.\n\n#### Related Tutorial\n\n* [Check out customer portal tutorial on how to download invoice as PDF.](https://www.chargebee.com/tutorials/customer-portal-sample.html#downloading_invoices_as_pdf)\n',
  })
  .input(v.object({ 'invoice-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        download: v.pipe(DownloadSchema, v.description('Resource object representing download\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesInvoiceIdDownloadEinvoice = os
  .route({
    method: 'GET',
    path: '/invoices/{invoice-id}/download_einvoice',
    tags: ['invoices'],
    summary: 'Download e-invoice',
    description:
      'Download the e-invoice in both XML and PDF formats. The response consists of a `download` object for each format. The XML format follows the [structure as per Peppol BIS Billing v3.0](https://docs.peppol.eu/poacc/billing/3.0/syntax/ubl-invoice/tree/).  \n**Note**\n\n* You can only download e-invoices when their `status` is `success`.\n* There are some cases in which the PDF is not available for download. In such cases, you can obtain it from the XML by decoding the value for [cbc:EmbeddedDocumentBinaryObject](https://docs.peppol.eu/poacc/billing/3.0/syntax/ubl-invoice/cac-AdditionalDocumentReference/cac-Attachment/cbc-EmbeddedDocumentBinaryObject/), which is the Base64-encoded version of the PDF.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesInvoiceIdPayments = os
  .route({
    method: 'GET',
    path: '/invoices/{invoice-id}/payments',
    tags: ['invoices'],
    summary: 'List payments for an invoice',
    description:
      'Retrieves the payments for an invoice with the recent ones on top. This returns all the payment attempts(manual \\& automatic) made for this invoice.\n',
  })
  .input(
    v.object({
      'invoice-id': v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesInvoiceIdPaymentVouchers = os
  .route({
    method: 'GET',
    path: '/invoices/{invoice-id}/payment_vouchers',
    tags: ['invoices'],
    summary: 'List vouchers for an invoice',
    description: 'Retrieves vouchers for an invoice in reverse chronological order.\n',
  })
  .input(
    v.object({
      'invoice-id': v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
