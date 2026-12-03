import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'quote-id': type('string') }))
  .output(
    type({
      quote: QuoteSchema.describe('Resource object representing quote\n'),
      'quoted_subscription?': QuotedSubscriptionSchema.describe(
        'Resource object representing quoted_subscription\n',
      ),
      'quoted_charge?': QuotedChargeSchema.describe('Resource object representing quoted_charge\n'),
      'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp\n'),
    }),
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
  .input(type({ 'quote-id': type('string') }))
  .output(
    type({
      quote: QuoteSchema.describe('Resource object representing quote\n'),
      'quoted_subscription?': QuotedSubscriptionSchema.describe(
        'Resource object representing quoted_subscription\n',
      ),
      'quoted_charge?': QuotedChargeSchema.describe('Resource object representing quoted_charge\n'),
      'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp\n'),
    }),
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
  .input(type({ 'quote-id': type('string') }))
  .output(
    type({
      quote: QuoteSchema.describe('Resource object representing quote\n'),
      'quoted_subscription?': QuotedSubscriptionSchema.describe(
        'Resource object representing quoted_subscription\n',
      ),
      'quoted_charge?': QuotedChargeSchema.describe('Resource object representing quoted_charge\n'),
      'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp\n'),
    }),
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
  .input(type({ 'quote-id': type('string') }))
  .output(
    type({
      quote: QuoteSchema.describe('Resource object representing quote\n'),
      'quoted_subscription?': QuotedSubscriptionSchema.describe(
        'Resource object representing quoted_subscription\n',
      ),
      'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp\n'),
    }),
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
      'include_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
      'customer_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
      'subscription_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_present?': "'true' | 'false'",
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type(
            "'open' | 'accepted' | 'declined' | 'invoiced' | 'closed' | 'pending_approval' | 'approval_rejected' | 'proposed' | 'voided' | 'expired'",
          ).describe(
            '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
          ),
          'is_not?': type(
            "'open' | 'accepted' | 'declined' | 'invoiced' | 'closed' | 'pending_approval' | 'approval_rejected' | 'proposed' | 'voided' | 'expired'",
          ).describe(
            '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
          ),
          'in?': type(
            "'open' | 'accepted' | 'declined' | 'invoiced' | 'closed' | 'pending_approval' | 'approval_rejected' | 'proposed' | 'voided' | 'expired'",
          ).describe(
            '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
          ),
          'not_in?': type(
            "'open' | 'accepted' | 'declined' | 'invoiced' | 'closed' | 'pending_approval' | 'approval_rejected' | 'proposed' | 'voided' | 'expired'",
          ).describe(
            '* `open` - Open\n* `accepted` - Accepted.\n* `declined` - Declined.\n* `invoiced` - Invoiced\n* `closed` - Closed\n* `pending_approval` - Pending Approval\n* `approval_rejected` - Approval Rejected\n* `proposed` - Proposed.\n* `voided` - Voided.\n* `expired` - Expired',
          ),
        }),
      ),
      'date?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
      ),
      'updated_at?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
      ),
      'sort_by?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({ 'asc?': "'date'", 'desc?': "'date'", '+': 'delete' }),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({
          quote: QuoteSchema.describe('Resource object representing quote'),
          'quoted_subscription?': QuotedSubscriptionSchema.describe(
            'Resource object representing quoted_subscription',
          ),
          'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp'),
        }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        ),
    }),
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
  .input(type({ 'quote-id': type('string') }))
  .output(
    type({
      quote: QuoteSchema.describe('Resource object representing quote\n'),
      'quoted_subscription?': QuotedSubscriptionSchema.describe(
        'Resource object representing quoted_subscription\n',
      ),
      'quoted_charge?': QuotedChargeSchema.describe('Resource object representing quoted_charge\n'),
      'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp\n'),
      customer: CustomerSchema.describe('Resource object representing customer\n'),
      'subscription?': SubscriptionSchema.describe('Resource object representing subscription\n'),
      'invoice?': InvoiceSchema.describe('Resource object representing invoice\n'),
      'credit_note?': CreditNoteSchema.describe('Resource object representing credit_note\n'),
      'unbilled_charges?': type(
        UnbilledChargeSchema.describe('Resource object representing unbilled_charge'),
      )
        .array()
        .describe('Resource object representing unbilled_charge\n'),
    }),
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
  .input(type({ 'quote-id': type('string') }))
  .output(
    type({
      quote: QuoteSchema.describe('Resource object representing quote\n'),
      'quoted_subscription?': QuotedSubscriptionSchema.describe(
        'Resource object representing quoted_subscription\n',
      ),
      'quoted_charge?': QuotedChargeSchema.describe('Resource object representing quoted_charge\n'),
      'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp\n'),
    }),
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
  .input(type({ 'quote-id': type('string') }))
  .output(
    type({
      quote: QuoteSchema.describe('Resource object representing quote\n'),
      'quoted_subscription?': QuotedSubscriptionSchema.describe(
        'Resource object representing quoted_subscription\n',
      ),
      'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp\n'),
    }),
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
    type({
      quote: QuoteSchema.describe('Resource object representing quote\n'),
      'quoted_subscription?': QuotedSubscriptionSchema.describe(
        'Resource object representing quoted_subscription\n',
      ),
      'quoted_ramp?': QuotedRampSchema.describe('Resource object representing quoted_ramp\n'),
    }),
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
    type({
      'quote-id': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({
          quote_line_group: QuoteLineGroupSchema.describe(
            'Resource object representing quote_line_group',
          ),
        }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        ),
    }),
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
  .input(type({ 'quote-id': type('string') }))
  .output(
    type({
      quote: QuoteSchema.describe('Resource object representing quote\n'),
      'quoted_charge?': QuotedChargeSchema.describe('Resource object representing quoted_charge\n'),
    }),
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
  .input(type({ 'quote-id': type('string') }))
  .output(type({ download: DownloadSchema.describe('Resource object representing download\n') }))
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
    type({
      quote: QuoteSchema.describe('Resource object representing quote\n'),
      'quoted_charge?': QuotedChargeSchema.describe('Resource object representing quoted_charge\n'),
    }),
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
    type({
      'quote-id': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
      'entity_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
      ),
      'start_date?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({ 'on?': type('string').and(/^\d{10}$/) }),
      ),
      'end_date?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({ 'on?': type('string').and(/^\d{10}$/) }),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({
          quote_entitlement: QuoteEntitlementSchema.describe(
            'Resource object representing quote_entitlement',
          ),
        }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
