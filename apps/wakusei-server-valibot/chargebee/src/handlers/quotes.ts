import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ 'quote-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
        quoted_subscription: v.optional(
          v.pipe(
            QuotedSubscriptionSchema,
            v.description('Resource object representing quoted_subscription\n'),
          ),
        ),
        quoted_charge: v.optional(
          v.pipe(QuotedChargeSchema, v.description('Resource object representing quoted_charge\n')),
        ),
        quoted_ramp: v.optional(
          v.pipe(QuotedRampSchema, v.description('Resource object representing quoted_ramp\n')),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'quote-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
        quoted_subscription: v.optional(
          v.pipe(
            QuotedSubscriptionSchema,
            v.description('Resource object representing quoted_subscription\n'),
          ),
        ),
        quoted_charge: v.optional(
          v.pipe(QuotedChargeSchema, v.description('Resource object representing quoted_charge\n')),
        ),
        quoted_ramp: v.optional(
          v.pipe(QuotedRampSchema, v.description('Resource object representing quoted_ramp\n')),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'quote-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
        quoted_subscription: v.optional(
          v.pipe(
            QuotedSubscriptionSchema,
            v.description('Resource object representing quoted_subscription\n'),
          ),
        ),
        quoted_charge: v.optional(
          v.pipe(QuotedChargeSchema, v.description('Resource object representing quoted_charge\n')),
        ),
        quoted_ramp: v.optional(
          v.pipe(QuotedRampSchema, v.description('Resource object representing quoted_ramp\n')),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'quote-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
        quoted_subscription: v.optional(
          v.pipe(
            QuotedSubscriptionSchema,
            v.description('Resource object representing quoted_subscription\n'),
          ),
        ),
        quoted_ramp: v.optional(
          v.pipe(QuotedRampSchema, v.description('Resource object representing quoted_ramp\n')),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
          v.metadata({ examples: ['123'], deprecated: false }),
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
          v.metadata({ examples: ['4gmiXbsjdm'], deprecated: false }),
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
          v.metadata({ examples: ['4gmiXbsjdm'], deprecated: false }),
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
                v.picklist([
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
                ]),
                v.description(
                  '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                ),
                v.metadata({ examples: [null] }),
              ),
              is_not: v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                ),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                ),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['open'], deprecated: false }),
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
          v.metadata({ examples: ['1435054328'], deprecated: false }),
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
              asc: v.pipe(v.literal('date'), v.metadata({ examples: [null] })),
              desc: v.pipe(v.literal('date'), v.metadata({ examples: [null] })),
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
                quote: v.pipe(QuoteSchema, v.description('Resource object representing quote')),
                quoted_subscription: v.optional(
                  v.pipe(
                    QuotedSubscriptionSchema,
                    v.description('Resource object representing quoted_subscription'),
                  ),
                ),
                quoted_ramp: v.optional(
                  v.pipe(
                    QuotedRampSchema,
                    v.description('Resource object representing quoted_ramp'),
                  ),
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

export const postQuotesQuoteIdConvert = os
  .route({
    method: 'POST',
    path: '/quotes/{quote-id}/convert',
    tags: ['quotes'],
    summary: 'Convert a quote',
    description: 'This API is to convert a quote to an invoice.\n',
  })
  .input(v.object({ 'quote-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
        quoted_subscription: v.optional(
          v.pipe(
            QuotedSubscriptionSchema,
            v.description('Resource object representing quoted_subscription\n'),
          ),
        ),
        quoted_charge: v.optional(
          v.pipe(QuotedChargeSchema, v.description('Resource object representing quoted_charge\n')),
        ),
        quoted_ramp: v.optional(
          v.pipe(QuotedRampSchema, v.description('Resource object representing quoted_ramp\n')),
        ),
        customer: v.pipe(CustomerSchema, v.description('Resource object representing customer\n')),
        subscription: v.optional(
          v.pipe(SubscriptionSchema, v.description('Resource object representing subscription\n')),
        ),
        invoice: v.optional(
          v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
        ),
        credit_note: v.optional(
          v.pipe(CreditNoteSchema, v.description('Resource object representing credit_note\n')),
        ),
        unbilled_charges: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                UnbilledChargeSchema,
                v.description('Resource object representing unbilled_charge'),
              ),
            ),
            v.description('Resource object representing unbilled_charge\n'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'quote-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
        quoted_subscription: v.optional(
          v.pipe(
            QuotedSubscriptionSchema,
            v.description('Resource object representing quoted_subscription\n'),
          ),
        ),
        quoted_charge: v.optional(
          v.pipe(QuotedChargeSchema, v.description('Resource object representing quoted_charge\n')),
        ),
        quoted_ramp: v.optional(
          v.pipe(QuotedRampSchema, v.description('Resource object representing quoted_ramp\n')),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'quote-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
        quoted_subscription: v.optional(
          v.pipe(
            QuotedSubscriptionSchema,
            v.description('Resource object representing quoted_subscription\n'),
          ),
        ),
        quoted_ramp: v.optional(
          v.pipe(QuotedRampSchema, v.description('Resource object representing quoted_ramp\n')),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
    v.pipe(
      v.object({
        quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
        quoted_subscription: v.optional(
          v.pipe(
            QuotedSubscriptionSchema,
            v.description('Resource object representing quoted_subscription\n'),
          ),
        ),
        quoted_ramp: v.optional(
          v.pipe(QuotedRampSchema, v.description('Resource object representing quoted_ramp\n')),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
    v.object({
      'quote-id': v.string(),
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
                quote_line_group: v.pipe(
                  QuoteLineGroupSchema,
                  v.description('Resource object representing quote_line_group'),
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

export const postQuotesQuoteIdEditForChargeItemsAndCharges = os
  .route({
    method: 'POST',
    path: '/quotes/{quote-id}/edit_for_charge_items_and_charges',
    tags: ['quotes'],
    summary: 'Edit a quote for charges and charge items',
    description: 'Changes the quote produced for adding one-time charges and charge items.\n',
  })
  .input(v.object({ 'quote-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
        quoted_charge: v.optional(
          v.pipe(QuotedChargeSchema, v.description('Resource object representing quoted_charge\n')),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'quote-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        download: v.pipe(DownloadSchema, v.description('Resource object representing download\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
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
    v.pipe(
      v.object({
        quote: v.pipe(QuoteSchema, v.description('Resource object representing quote\n')),
        quoted_charge: v.optional(
          v.pipe(QuotedChargeSchema, v.description('Resource object representing quoted_charge\n')),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
    v.object({
      'quote-id': v.string(),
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
      entity_id: v.optional(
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
            }),
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
      start_date: v.optional(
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
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: ['1780252200'], deprecated: false }),
        ),
      ),
      end_date: v.optional(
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
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: ['1782844200'], deprecated: false }),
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
                quote_entitlement: v.pipe(
                  QuoteEntitlementSchema,
                  v.description('Resource object representing quote_entitlement'),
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
