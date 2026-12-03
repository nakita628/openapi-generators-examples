import { os } from '@orpc/server'
import { type } from 'arktype'
import { ItemFamilySchema } from '../components'

export const postItemFamiliesItemFamilyIdDelete = os
  .route({
    method: 'POST',
    path: '/item_families/{item-family-id}/delete',
    tags: ['item_families'],
    summary: 'Delete an item family',
    description:
      'Deletes an item family, marking its `status`\nas `deleted`\n. This is not allowed if there are `active`\nitems under the item family. Once deleted, the `id`\nand `name`\nof the item family can be reused to create a new item family.\n',
  })
  .input(type({ 'item-family-id': type('string') }))
  .output(
    type({ item_family: ItemFamilySchema.describe('Resource object representing item_family\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemFamilies = os
  .route({
    method: 'GET',
    path: '/item_families',
    tags: ['item_families'],
    summary: 'List item families',
    description:
      'Returns a list of item families satisfying **all**\nthe conditions specified in the filter parameters below. The list is sorted by date of creation, in descending order.\n',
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
    }),
  )
  .output(
    type({
      list: type(
        type({
          item_family: ItemFamilySchema.describe('Resource object representing item_family'),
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

export const postItemFamilies = os
  .route({
    method: 'POST',
    path: '/item_families',
    tags: ['item_families'],
    summary: 'Create an item family',
    description: 'This endpoint creates an item family for your product line or service.\n',
  })
  .output(
    type({ item_family: ItemFamilySchema.describe('Resource object representing item_family\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemFamiliesItemFamilyId = os
  .route({
    method: 'GET',
    path: '/item_families/{item-family-id}',
    tags: ['item_families'],
    summary: 'Retrieve an item family',
    description: 'This endpoint retrieves an item family based on the item family id.\n',
  })
  .input(type({ 'item-family-id': type('string') }))
  .output(
    type({ item_family: ItemFamilySchema.describe('Resource object representing item_family\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemFamiliesItemFamilyId = os
  .route({
    method: 'POST',
    path: '/item_families/{item-family-id}',
    tags: ['item_families'],
    summary: 'Update an item family',
    description: 'This endpoint updates the name and/or description of the item family.\n',
  })
  .input(type({ 'item-family-id': type('string') }))
  .output(
    type({ item_family: ItemFamilySchema.describe('Resource object representing item_family\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
