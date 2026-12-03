import { os } from '@orpc/server'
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

export const getQuotesQuoteId = os
  .route({
    method: 'GET',
    path: '/quotes/{quote-id}',
    tags: ['quotes'],
    summary: 'Retrieve a quote',
    description: "Retrieves the quotes identified by the 'number' specified in the url.\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteIdUpdateStatus = os
  .route({
    method: 'POST',
    path: '/quotes/{quote-id}/update_status',
    tags: ['quotes'],
    summary: 'Update quote status',
    description: 'Updates the status of the quote.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteIdExtendExpiryDate = os
  .route({
    method: 'POST',
    path: '/quotes/{quote-id}/extend_expiry_date',
    tags: ['quotes'],
    summary: 'Extend expiry date',
    description: 'Can be used to extend the expiry date of a quote.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteIdEditUpdateSubscriptionQuoteForItems = os
  .route({
    method: 'POST',
    path: '/quotes/{quote-id}/edit_update_subscription_quote_for_items',
    tags: ['quotes'],
    summary: 'Edit a quote for subscription update',
    description:
      'Edits a quote for updating a subscription.  \n\n### Impacts\n\n**#### Quote and related resources**  \nIf the quote is for a scheduled change, then the following resources are updated:\n\n* When [Ramps](ramps) are disabled, the `quote` and the [`quoted_subscription`](quoted_subscriptions) are updated.\n* When [Ramps](ramps) are enabled with compatibility mode, the `quote`, the [`quoted_ramp`](quoted_ramps), and the [`quoted_subscription`](quoted_subscriptions) are updated.\n\nFor more details, see [Ramps API compatibility mode](subscriptions#ramps-compat-mode).\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotes = os
  .route({
    method: 'GET',
    path: '/quotes',
    tags: ['quotes'],
    summary: 'List quotes',
    description: 'List all quotes.\n',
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
            .meta({ examples: ['123'], deprecated: false }),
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
            .meta({ examples: ['open'], deprecated: false }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteIdConvert = os
  .route({
    method: 'POST',
    path: '/quotes/{quote-id}/convert',
    tags: ['quotes'],
    summary: 'Convert a quote',
    description: 'This API is to convert a quote to an invoice.\n',
  })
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
          .meta({ description: 'Resource object representing unbilled_charge\n', examples: [null] })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteIdDelete = os
  .route({
    method: 'POST',
    path: '/quotes/{quote-id}/delete',
    tags: ['quotes'],
    summary: 'Delete a quote',
    description: 'Delete a quote using this API.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteIdEditCreateSubscriptionQuoteForItems = os
  .route({
    method: 'POST',
    path: '/quotes/{quote-id}/edit_create_subscription_quote_for_items',
    tags: ['quotes'],
    summary: 'Edit a quote for subscription creation',
    description: 'Changes the quote produced for creating a new subscription items\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesUpdateSubscriptionQuoteForItems = os
  .route({
    method: 'POST',
    path: '/quotes/update_subscription_quote_for_items',
    tags: ['quotes'],
    summary: 'Create a quote for subscription update',
    description:
      "Creates a quote for updating a subscription. Use this endpoint for amendments, and for renewals when Chargebee CPQ is enabled.\n\n* **Amendment:** Changes the subscription within its current term, for example adding items or changing quantities or prices.\n* **Renewal:** With Chargebee CPQ, continues a fixed-term subscription into its next term. Set the dates for the new term using `change_option`, `changes_scheduled_at`, and each item's `start_date` and `end_date`. See the renewal note under `changes_scheduled_at`, and `start_date` and `end_date` under `subscription_items`.  \n\n### Impacts\n\n**#### Quote and related resources**  \nIf the quote is for a scheduled change, then the following resources are created:\n\n* When [Ramps](/docs/api/ramps) are disabled, a `quote` and a [`quoted_subscription`](/docs/api/quoted_subscriptions) are created.\n* When [Ramps](/docs/api/ramps) are enabled with compatibility mode, a `quote`, a [`quoted_ramp`](/docs/api/quoted_ramps), and a [`quoted_subscription`](/docs/api/quoted_subscriptions) are created.\n\nFor more details, see [Ramps API compatibility mode](/docs/api/subscriptions#ramps-compat-mode).\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIdQuoteLineGroups = os
  .route({
    method: 'GET',
    path: '/quotes/{quote-id}/quote_line_groups',
    tags: ['quotes'],
    summary: 'List quote line groups',
    description: 'This API retrieves all the quote line groups and lineitems for a quote.\n',
  })
  .input(
    z.object({
      'quote-id': z.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteIdEditForChargeItemsAndCharges = os
  .route({
    method: 'POST',
    path: '/quotes/{quote-id}/edit_for_charge_items_and_charges',
    tags: ['quotes'],
    summary: 'Edit a quote for charges and charge items',
    description: 'Changes the quote produced for adding one-time charges and charge items.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteIdPdf = os
  .route({
    method: 'POST',
    path: '/quotes/{quote-id}/pdf',
    tags: ['quotes'],
    summary: 'Retrieve a quote as PDF',
    description:
      'Retrieves the quote as a PDF. The returned URL is secure, allows download and expires in 60 minutes.\n',
  })
  .input(z.object({ 'quote-id': z.string() }))
  .output(
    z
      .object({
        download: DownloadSchema.meta({ description: 'Resource object representing download\n' }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesCreateForChargeItemsAndCharges = os
  .route({
    method: 'POST',
    path: '/quotes/create_for_charge_items_and_charges',
    tags: ['quotes'],
    summary: 'Create a quote for charges and charge items',
    description: 'Creates a quote using charge-items and one-time charges.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIdQuoteEntitlements = os
  .route({
    method: 'GET',
    path: '/quotes/{quote-id}/quote_entitlements',
    tags: ['quotes'],
    summary: 'List Quote Entitlements',
    description: 'Retrieves the list of `quote_entitlements` for the [quote](/docs/api/quotes).\n',
  })
  .input(
    z.object({
      'quote-id': z.string(),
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
      entity_id: z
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
            })
            .meta({ examples: [null], deprecated: false }),
        )
        .exactOptional(),
      start_date: z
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
              on: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['1780252200'], deprecated: false }),
        )
        .exactOptional(),
      end_date: z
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
              on: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['1782844200'], deprecated: false }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
