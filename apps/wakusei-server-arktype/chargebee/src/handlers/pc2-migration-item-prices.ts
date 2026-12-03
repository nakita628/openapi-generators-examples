import { os } from '@orpc/server'
import { type } from 'arktype'
import { Pc2MigrationItemPriceSchema } from '../components'

export const getPc2MigrationItemPrices = os
  .route({
    method: 'GET',
    path: '/pc2_migration_item_prices',
    tags: ['pc2_migration_item_prices'],
    summary: 'List pc2 migration item prices',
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
        )
        .describe('The number of resources to be returned.'),
      'offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          "Determines your position in the list for pagination. To ensure that the next page is retrieved correctly, always set 'offset' to the value of 'next_offset' obtained in the previous iteration of the API call.",
        ),
      'pc2_migration_id?': type('unknown').pipe(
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
        }).describe('pc2_migration reference key'),
      ),
      'pc2_migration_item_id?': type('unknown').pipe(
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
        }).describe('item reference key'),
      ),
      'is_invalid_pc1_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({ 'is?': "'true' | 'false'" }).describe('check if pc1 autocorrection required'),
      ),
      'pc1_item_type?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type("'plan' | 'addon'").describe('* `plan` - PLAN\n* `addon` - ADDON'),
          'is_not?': type("'plan' | 'addon'").describe('* `plan` - PLAN\n* `addon` - ADDON'),
          'in?': type("'plan' | 'addon'").describe('* `plan` - PLAN\n* `addon` - ADDON'),
          'not_in?': type("'plan' | 'addon'").describe('* `plan` - PLAN\n* `addon` - ADDON'),
        }),
      ),
      'is_recurring?': type('unknown').pipe(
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
    }),
  )
  .output(
    type({
      list: type(
        type({
          pc2_migration_item_price: Pc2MigrationItemPriceSchema.describe(
            'Resource object representing pc2_migration_item_price',
          ),
        }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPc2MigrationItemPricesPc2MigrationItemPriceIdDelete = os
  .route({
    method: 'POST',
    path: '/pc2_migration_item_prices/{pc2-migration-item-price-id}/delete',
    tags: ['pc2_migration_item_prices'],
    summary: 'Delete draft item price',
  })
  .input(type({ 'pc2-migration-item-price-id': type('string') }))
  .output(type({ is_deleted: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPc2MigrationItemPricesPc2MigrationItemPriceId = os
  .route({
    method: 'GET',
    path: '/pc2_migration_item_prices/{pc2-migration-item-price-id}',
    tags: ['pc2_migration_item_prices'],
    summary: 'Retrieve a pc2 migration item price',
  })
  .input(type({ 'pc2-migration-item-price-id': type('string') }))
  .output(
    type({
      pc2_migration_item_price: Pc2MigrationItemPriceSchema.describe(
        'Resource object representing pc2_migration_item_price',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPc2MigrationItemPricesPc2MigrationItemPriceId = os
  .route({
    method: 'POST',
    path: '/pc2_migration_item_prices/{pc2-migration-item-price-id}',
    tags: ['pc2_migration_item_prices'],
    summary: 'Update a pc2_migration_item_price',
  })
  .input(type({ 'pc2-migration-item-price-id': type('string') }))
  .output(
    type({
      pc2_migration_item_price: Pc2MigrationItemPriceSchema.describe(
        'Resource object representing pc2_migration_item_price',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
