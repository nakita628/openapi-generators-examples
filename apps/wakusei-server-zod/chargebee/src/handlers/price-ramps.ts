import { os } from '@orpc/server'
import * as z from 'zod'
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
            .meta({ examples: ['basic'], deprecated: false }),
        )
        .exactOptional(),
      item_price_id: z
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
            .meta({ examples: ['basic'], deprecated: false }),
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
                .enum(['active', 'archived'])
                .meta({
                  description: '* `active` - Active\n* `archived` - Archived',
                  examples: [null],
                })
                .exactOptional(),
              is_not: z
                .enum(['active', 'archived'])
                .meta({
                  description: '* `active` - Active\n* `archived` - Archived',
                  examples: [null],
                })
                .exactOptional(),
              in: z
                .enum(['active', 'archived'])
                .meta({
                  description: '* `active` - Active\n* `archived` - Archived',
                  examples: [null],
                })
                .exactOptional(),
              not_in: z
                .enum(['active', 'archived'])
                .meta({
                  description: '* `active` - Active\n* `archived` - Archived',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: ['active'], deprecated: false }),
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
      business_entity_id: z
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
              is_present: z
                .enum(['true', 'false'])
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['business_entity_id'], deprecated: false }),
        )
        .exactOptional(),
      include_site_level_resources: z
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
                .enum(['true', 'false'])
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: [null], deprecated: false }),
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
                .enum(['id', 'status', 'updated_at'])
                .meta({ examples: [null] })
                .exactOptional(),
              desc: z
                .enum(['id', 'status', 'updated_at'])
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
                price_ramp: PriceRampSchema.meta({
                  description: 'Resource object representing price_ramp',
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

export const postPriceRamps = os
  .route({
    method: 'POST',
    path: '/price_ramps',
    tags: ['price_ramps'],
    summary: 'Create a price ramp',
    description:
      "Creates a price ramp for an [item price](/docs/api/item_prices). Use this operation to schedule how the item price changes across a subscription's billing cycles by defining an ordered set of `ramp_intervals`.\n\nPass an overridden price for an interval using `price` (or `price_in_decimal` when [multi-decimal pricing](/docs/api/currencies) is enabled), or set `apply_catalog_price` to `true` to reuse the item price's catalog price for that interval.  \nChargebee merges adjacent `ramp_intervals` that have the same pricing before saving. Intervals are merged when they have the same `price`, or when consecutive intervals have `apply_catalog_price` set to `true`. Intervals with different prices, a mix of catalog and fixed pricing, or gaps in billing cycles aren't merged.\n\nThe ramp must contain at least two intervals after merging. If the submitted intervals merge into a single interval, the request is rejected.  \n\n### Prerequisites \\& Constraints\n\n* [Price Ramps](https://www.chargebee.com/docs/billing/2.0/product-catalog/price-ramps) must be enabled for the site. Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable them. Until they are enabled, this operation returns `API_RESTRICTED`.\n* The `item_price_id` must not already be linked to a price ramp. An item price can have at most one price ramp.\n",
  })
  .output(
    z.object({ price_ramp: PriceRampSchema.meta({ description: '' }) }).meta({ examples: [null] }),
  )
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
  .input(z.object({ 'price-ramp-id': z.string() }))
  .output(
    z.object({ price_ramp: PriceRampSchema.meta({ description: '' }) }).meta({ examples: [null] }),
  )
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
  .input(z.object({ 'price-ramp-id': z.string() }))
  .output(
    z.object({ price_ramp: PriceRampSchema.meta({ description: '' }) }).meta({ examples: [null] }),
  )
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
  .input(z.object({ 'price-ramp-id': z.string() }))
  .output(
    z.object({ price_ramp: PriceRampSchema.meta({ description: '' }) }).meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
