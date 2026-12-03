import { os } from '@orpc/server'
import { type } from 'arktype'
import { PriceVariantSchema } from '../components'

export const postPriceVariantsPriceVariantIdDelete = os
  .route({
    method: 'POST',
    path: '/price_variants/{price-variant-id}/delete',
    tags: ['price_variants'],
    summary: 'Delete a price variant',
    description:
      'Deletes the price variant. This is not allowed if price variant is attached to any [item price](/docs/api/item_prices). Once deleted, the `id` and `name` of the price variant can be reused.\n',
  })
  .input(type({ 'price-variant-id': type('string') }))
  .output(
    type({
      price_variant: PriceVariantSchema.describe('Resource object representing price_variant\n'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPriceVariants = os
  .route({
    method: 'GET',
    path: '/price_variants',
    tags: ['price_variants'],
    summary: 'List price variants',
    description: 'This endpoint is used to retrieve a list of price variants.\n',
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
      'name?': type('unknown').pipe(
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
      'created_at?': type('unknown').pipe(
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
          'asc?': "'name' | 'id' | 'status' | 'created_at' | 'updated_at'",
          'desc?': "'name' | 'id' | 'status' | 'created_at' | 'updated_at'",
          '+': 'delete',
        }),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({
          price_variant: PriceVariantSchema.describe('Resource object representing price_variant'),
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

export const postPriceVariants = os
  .route({
    method: 'POST',
    path: '/price_variants',
    tags: ['price_variants'],
    summary: 'Create a price variant',
    description:
      'This endpoint allows the creation of a new price variant that can be attached to [item prices](/docs/api/item_prices).\n',
  })
  .output(
    type({
      price_variant: PriceVariantSchema.describe('Resource object representing price_variant\n'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPriceVariantsPriceVariantId = os
  .route({
    method: 'GET',
    path: '/price_variants/{price-variant-id}',
    tags: ['price_variants'],
    summary: 'Retrieve a price variant',
    description:
      'This endpoint retrieves the details of a specific price variant using its unique identifier.\n',
  })
  .input(type({ 'price-variant-id': type('string') }))
  .output(
    type({
      price_variant: PriceVariantSchema.describe('Resource object representing price_variant\n'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPriceVariantsPriceVariantId = os
  .route({
    method: 'POST',
    path: '/price_variants/{price-variant-id}',
    tags: ['price_variants'],
    summary: 'Update a price variant',
    description: 'This endpoint modifies the details of an existing price variant.\n',
  })
  .input(type({ 'price-variant-id': type('string') }))
  .output(
    type({
      price_variant: PriceVariantSchema.describe('Resource object representing price_variant\n'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
