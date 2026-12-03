import { os } from '@orpc/server'
import { type } from 'arktype'
import { PriceRampSchema } from '../components'

export const getPriceRamps = os
  .route({
    method: 'GET',
    path: '/price_ramps',
    tags: ['price_ramps'],
    summary: 'List price ramps',
    description:
      'Retrieves a list of price ramps for your site. You can filter the results by attributes such as `id`, `item_price_id`, `status`, and `updated_at`, and sort them using `sort_by`.  \nOnly `active` and `archived` price ramps are returned by this operation. `deleted` price ramps are not listed.  \n\n### Prerequisites \\& Constraints\n\n* [Price Ramps](https://www.chargebee.com/docs/billing/2.0/product-catalog/price-ramps) must be enabled for the site. Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable them. Until they are enabled, this operation returns `API_RESTRICTED`.\n',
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
      'item_price_id?': type('unknown').pipe(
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
          'is?': type("'active' | 'archived'").describe(
            '* `active` - Active\n* `archived` - Archived',
          ),
          'is_not?': type("'active' | 'archived'").describe(
            '* `active` - Active\n* `archived` - Archived',
          ),
          'in?': type("'active' | 'archived'").describe(
            '* `active` - Active\n* `archived` - Archived',
          ),
          'not_in?': type("'active' | 'archived'").describe(
            '* `active` - Active\n* `archived` - Archived',
          ),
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
      'business_entity_id?': type('unknown').pipe(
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
          'is_present?': "'true' | 'false'",
        }),
      ),
      'include_site_level_resources?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({ 'is?': "'true' | 'false'" }),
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
        type({
          'asc?': "'id' | 'status' | 'updated_at'",
          'desc?': "'id' | 'status' | 'updated_at'",
          '+': 'delete',
        }),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({ price_ramp: PriceRampSchema.describe('Resource object representing price_ramp') }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPriceRamps = os
  .route({
    method: 'POST',
    path: '/price_ramps',
    tags: ['price_ramps'],
    summary: 'Create a price ramp',
    description:
      "Creates a price ramp for an [item price](/docs/api/item_prices). Use this operation to schedule how the item price changes across a subscription's billing cycles by defining an ordered set of `ramp_intervals`.\n\nPass an overridden price for an interval using `price` (or `price_in_decimal` when [multi-decimal pricing](/docs/api/currencies) is enabled), or set `apply_catalog_price` to `true` to reuse the item price's catalog price for that interval.  \nChargebee merges adjacent `ramp_intervals` that have the same pricing before saving. Intervals are merged when they have the same `price`, or when consecutive intervals have `apply_catalog_price` set to `true`. Intervals with different prices, a mix of catalog and fixed pricing, or gaps in billing cycles aren't merged.\n\nThe ramp must contain at least two intervals after merging. If the submitted intervals merge into a single interval, the request is rejected.  \n\n### Prerequisites \\& Constraints\n\n* [Price Ramps](https://www.chargebee.com/docs/billing/2.0/product-catalog/price-ramps) must be enabled for the site. Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable them. Until they are enabled, this operation returns `API_RESTRICTED`.\n* The `item_price_id` must not already be linked to a price ramp. An item price can have at most one price ramp.\n",
  })
  .output(type({ price_ramp: PriceRampSchema.describe('') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPriceRampsPriceRampIdDelete = os
  .route({
    method: 'POST',
    path: '/price_ramps/{price-ramp-id}/delete',
    tags: ['price_ramps'],
    summary: 'Delete a price ramp',
    description:
      "Deletes a price ramp. Its `status` is set to `deleted` and the linked item price's `price_ramp_id` is cleared, so new subscriptions no longer inherit the ramp and a new ramp can be created for the item price. Subscriptions that already captured the ramp keep that schedule.  \n\n### Prerequisites \\& Constraints\n\n* [Price Ramps](https://www.chargebee.com/docs/billing/2.0/product-catalog/price-ramps) must be enabled for the site. Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable them. Until they are enabled, this operation returns `API_RESTRICTED`.\n",
  })
  .input(type({ 'price-ramp-id': type('string') }))
  .output(type({ price_ramp: PriceRampSchema.describe('') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPriceRampsPriceRampId = os
  .route({
    method: 'GET',
    path: '/price_ramps/{price-ramp-id}',
    tags: ['price_ramps'],
    summary: 'Retrieve a price ramp',
    description:
      'Retrieves a price ramp using its unique ID, including its `status` and the ordered list of `ramp_intervals`.  \n\n### Prerequisites \\& Constraints\n\n* [Price Ramps](https://www.chargebee.com/docs/billing/2.0/product-catalog/price-ramps) must be enabled for the site. Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable them. Until they are enabled, this operation returns `API_RESTRICTED`.\n',
  })
  .input(type({ 'price-ramp-id': type('string') }))
  .output(type({ price_ramp: PriceRampSchema.describe('') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPriceRampsPriceRampId = os
  .route({
    method: 'POST',
    path: '/price_ramps/{price-ramp-id}',
    tags: ['price_ramps'],
    summary: 'Update a price ramp',
    description:
      "Updates a price ramp. You can either change its `status` (to activate or archive it) or replace its `ramp_intervals`. These two changes are mutually exclusive within a single request.\n\nWhen `ramp_intervals` is provided, the existing intervals are replaced in full with the new ordered set. Each interval in that set must include `starting_billing_cycle`.  \nChargebee merges adjacent `ramp_intervals` that have the same pricing before saving. Intervals are merged when they have the same `price`, or when consecutive intervals have `apply_catalog_price` set to `true`. Intervals with different prices, a mix of catalog and fixed pricing, or gaps in billing cycles aren't merged.\n\nThe ramp must contain at least two intervals after merging. If the submitted intervals merge into a single interval, the request is rejected.\n\nChanges apply to **new subscriptions only**. Existing subscribers keep the ramp schedule captured when their subscription was created.  \n\n### Prerequisites \\& Constraints\n\n* [Price Ramps](https://www.chargebee.com/docs/billing/2.0/product-catalog/price-ramps) must be enabled for the site. Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable them. Until they are enabled, this operation returns `API_RESTRICTED`.\n* The price ramp's `status` must not be `archived` when replacing `ramp_intervals`.\n* The linked item price must not be archived.\n",
  })
  .input(type({ 'price-ramp-id': type('string') }))
  .output(type({ price_ramp: PriceRampSchema.describe('') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
