import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreditNoteSchema,
  DownloadSchema,
  EmailLogSchema,
  InvoiceSchema,
  TransactionSchema,
} from '../components'

const t = initTRPC.create()

export const creditNotesRouter = t.router({
  postCreditNotesCreditNoteIdRecordRefund: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesImportCreditNote: t.procedure
    .output(
      z
        .object({
          credit_note: CreditNoteSchema.meta({
            description: 'Resource object representing credit_note\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesCreditNoteIdDelete: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesCreditNoteIdPdf: t.procedure
    .input(z.object({ 'credit-note-id': z.string() }))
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
  postCreditNotesCreditNoteIdSendEinvoice: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesCreditNoteIdVoid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesCreditNoteIdRefund: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditNotes: t.procedure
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
          .meta({ examples: ['CN_123'], deprecated: false })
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
          .meta({ examples: ['4gmiXbsjdm'], deprecated: false })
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
          .meta({ examples: ['4gmiXbsjdm'], deprecated: false })
          .exactOptional(),
        reference_invoice_id: z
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
          .meta({ examples: ['INVOICE_876'], deprecated: false })
          .exactOptional(),
        type: z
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
          .meta({ examples: ['adjustment'], deprecated: false })
          .exactOptional(),
        reason_code: z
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
          .meta({ examples: ['waiver'], deprecated: false })
          .exactOptional(),
        create_reason_code: z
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
        status: z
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
          .meta({ examples: ['adjusted'], deprecated: false })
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
          .meta({ examples: ['1435054328'], deprecated: false })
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
          .meta({ examples: ['1200'], deprecated: false })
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
        amount_allocated: z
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
          .meta({ examples: ['1200'], deprecated: false })
          .exactOptional(),
        amount_refunded: z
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
          .meta({ examples: ['130'], deprecated: false })
          .exactOptional(),
        amount_available: z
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
          .meta({ examples: ['1400'], deprecated: false })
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
          .meta({ examples: ['1435054328'], deprecated: false })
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
        sort_by: z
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
          .meta({ examples: [null] })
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotes: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesCreditNoteIdUpdate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditNotesCreditNoteIdDownloadEinvoice: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesCreditNoteIdResendEinvoice: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesCreditNoteIdRemoveTaxWithheldRefund: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditNotesCreditNoteId: t.procedure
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
        'credit-note-id': z.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesCreditNoteIdSendEmail: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
