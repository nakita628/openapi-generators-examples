import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreditNoteSchema,
  CustomerSchema,
  DownloadSchema,
  InvoiceSchema,
  QuoteEntitlementSchema,
  QuoteLineGroupSchema,
  QuoteSchema,
  QuotedChargeSchema,
  QuotedRampSchema,
  QuotedSubscriptionSchema,
  SubscriptionSchema,
  UnbilledChargeSchema,
} from '../components'

const t = initTRPC.create()

export const quotesRouter = t.router({
  getQuotesQuoteId: t.procedure
    .input(z.object({ 'quote-id': z.string() }))
    .output(
      z
        .object({
          quote: QuoteSchema.meta({ description: 'Resource object representing quote\n' }),
          quoted_subscription: QuotedSubscriptionSchema.meta({
            description: 'Resource object representing quoted_subscription\n',
          }).exactOptional(),
          quoted_charge: QuotedChargeSchema.meta({
            description: 'Resource object representing quoted_charge\n',
          }).exactOptional(),
          quoted_ramp: QuotedRampSchema.meta({
            description: 'Resource object representing quoted_ramp\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdUpdateStatus: t.procedure
    .input(z.object({ 'quote-id': z.string() }))
    .output(
      z
        .object({
          quote: QuoteSchema.meta({ description: 'Resource object representing quote\n' }),
          quoted_subscription: QuotedSubscriptionSchema.meta({
            description: 'Resource object representing quoted_subscription\n',
          }).exactOptional(),
          quoted_charge: QuotedChargeSchema.meta({
            description: 'Resource object representing quoted_charge\n',
          }).exactOptional(),
          quoted_ramp: QuotedRampSchema.meta({
            description: 'Resource object representing quoted_ramp\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdExtendExpiryDate: t.procedure
    .input(z.object({ 'quote-id': z.string() }))
    .output(
      z
        .object({
          quote: QuoteSchema.meta({ description: 'Resource object representing quote\n' }),
          quoted_subscription: QuotedSubscriptionSchema.meta({
            description: 'Resource object representing quoted_subscription\n',
          }).exactOptional(),
          quoted_charge: QuotedChargeSchema.meta({
            description: 'Resource object representing quoted_charge\n',
          }).exactOptional(),
          quoted_ramp: QuotedRampSchema.meta({
            description: 'Resource object representing quoted_ramp\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdEditUpdateSubscriptionQuoteForItems: t.procedure
    .input(z.object({ 'quote-id': z.string() }))
    .output(
      z
        .object({
          quote: QuoteSchema.meta({ description: 'Resource object representing quote\n' }),
          quoted_subscription: QuotedSubscriptionSchema.meta({
            description: 'Resource object representing quoted_subscription\n',
          }).exactOptional(),
          quoted_ramp: QuotedRampSchema.meta({
            description: 'Resource object representing quoted_ramp\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotes: t.procedure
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
          .meta({ examples: ['123'], deprecated: false })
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
        status: z
          .object({
            is: z
              .enum([
                'open',
                'accepted',
                'declined',
                'invoiced',
                'closed',
                'pending_approval',
                'approval_rejected',
                'proposed',
                'voided',
                'expired',
              ])
              .meta({
                description:
                  '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum([
                'open',
                'accepted',
                'declined',
                'invoiced',
                'closed',
                'pending_approval',
                'approval_rejected',
                'proposed',
                'voided',
                'expired',
              ])
              .meta({
                description:
                  '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum([
                'open',
                'accepted',
                'declined',
                'invoiced',
                'closed',
                'pending_approval',
                'approval_rejected',
                'proposed',
                'voided',
                'expired',
              ])
              .meta({
                description:
                  '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum([
                'open',
                'accepted',
                'declined',
                'invoiced',
                'closed',
                'pending_approval',
                'approval_rejected',
                'proposed',
                'voided',
                'expired',
              ])
              .meta({
                description:
                  '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['open'], deprecated: false })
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
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  quote: QuoteSchema.meta({ description: 'Resource object representing quote' }),
                  quoted_subscription: QuotedSubscriptionSchema.meta({
                    description: 'Resource object representing quoted_subscription',
                  }).exactOptional(),
                  quoted_ramp: QuotedRampSchema.meta({
                    description: 'Resource object representing quoted_ramp',
                  }).exactOptional(),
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
  postQuotesQuoteIdConvert: t.procedure
    .input(z.object({ 'quote-id': z.string() }))
    .output(
      z
        .object({
          quote: QuoteSchema.meta({ description: 'Resource object representing quote\n' }),
          quoted_subscription: QuotedSubscriptionSchema.meta({
            description: 'Resource object representing quoted_subscription\n',
          }).exactOptional(),
          quoted_charge: QuotedChargeSchema.meta({
            description: 'Resource object representing quoted_charge\n',
          }).exactOptional(),
          quoted_ramp: QuotedRampSchema.meta({
            description: 'Resource object representing quoted_ramp\n',
          }).exactOptional(),
          customer: CustomerSchema.meta({ description: 'Resource object representing customer\n' }),
          subscription: SubscriptionSchema.meta({
            description: 'Resource object representing subscription\n',
          }).exactOptional(),
          invoice: InvoiceSchema.meta({
            description: 'Resource object representing invoice\n',
          }).exactOptional(),
          credit_note: CreditNoteSchema.meta({
            description: 'Resource object representing credit_note\n',
          }).exactOptional(),
          unbilled_charges: z
            .array(
              UnbilledChargeSchema.meta({
                description: 'Resource object representing unbilled_charge',
              }),
            )
            .meta({
              description: 'Resource object representing unbilled_charge\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdDelete: t.procedure
    .input(z.object({ 'quote-id': z.string() }))
    .output(
      z
        .object({
          quote: QuoteSchema.meta({ description: 'Resource object representing quote\n' }),
          quoted_subscription: QuotedSubscriptionSchema.meta({
            description: 'Resource object representing quoted_subscription\n',
          }).exactOptional(),
          quoted_charge: QuotedChargeSchema.meta({
            description: 'Resource object representing quoted_charge\n',
          }).exactOptional(),
          quoted_ramp: QuotedRampSchema.meta({
            description: 'Resource object representing quoted_ramp\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdEditCreateSubscriptionQuoteForItems: t.procedure
    .input(z.object({ 'quote-id': z.string() }))
    .output(
      z
        .object({
          quote: QuoteSchema.meta({ description: 'Resource object representing quote\n' }),
          quoted_subscription: QuotedSubscriptionSchema.meta({
            description: 'Resource object representing quoted_subscription\n',
          }).exactOptional(),
          quoted_ramp: QuotedRampSchema.meta({
            description: 'Resource object representing quoted_ramp\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesUpdateSubscriptionQuoteForItems: t.procedure
    .output(
      z
        .object({
          quote: QuoteSchema.meta({ description: 'Resource object representing quote\n' }),
          quoted_subscription: QuotedSubscriptionSchema.meta({
            description: 'Resource object representing quoted_subscription\n',
          }).exactOptional(),
          quoted_ramp: QuotedRampSchema.meta({
            description: 'Resource object representing quoted_ramp\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIdQuoteLineGroups: t.procedure
    .input(
      z.object({
        'quote-id': z.string(),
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
                  quote_line_group: QuoteLineGroupSchema.meta({
                    description: 'Resource object representing quote_line_group',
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
  postQuotesQuoteIdEditForChargeItemsAndCharges: t.procedure
    .input(z.object({ 'quote-id': z.string() }))
    .output(
      z
        .object({
          quote: QuoteSchema.meta({ description: 'Resource object representing quote\n' }),
          quoted_charge: QuotedChargeSchema.meta({
            description: 'Resource object representing quoted_charge\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIdPdf: t.procedure
    .input(z.object({ 'quote-id': z.string() }))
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
  postQuotesCreateForChargeItemsAndCharges: t.procedure
    .output(
      z
        .object({
          quote: QuoteSchema.meta({ description: 'Resource object representing quote\n' }),
          quoted_charge: QuotedChargeSchema.meta({
            description: 'Resource object representing quoted_charge\n',
          }).exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIdQuoteEntitlements: t.procedure
    .input(
      z.object({
        'quote-id': z.string(),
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
        entity_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        start_date: z
          .object({
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1780252200'], deprecated: false })
          .exactOptional(),
        end_date: z
          .object({
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1782844200'], deprecated: false })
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
                  quote_entitlement: QuoteEntitlementSchema.meta({
                    description: 'Resource object representing quote_entitlement',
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
