import { os } from '@orpc/server'
import { type } from 'arktype'
import { CouponSetSchema } from '../components'

export const getCouponSets = os
  .route({
    method: 'GET',
    path: '/coupon_sets',
    tags: ['coupon_sets'],
    summary: 'List coupon sets',
    description: 'Use this API to get the list of all the coupon sets.\n',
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
      'coupon_id?': type('unknown').pipe(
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
      'total_count?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').and(/^-?\d+$/),
          'is_not?': type('string').and(/^-?\d+$/),
          'lt?': type('string').and(/^-?\d+$/),
          'lte?': type('string').and(/^-?\d+$/),
          'gt?': type('string').and(/^-?\d+$/),
          'gte?': type('string').and(/^-?\d+$/),
          'between?': type('string').and(/^\[-?\d+,-?\d+\]$/),
        }),
      ),
      'redeemed_count?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').and(/^-?\d+$/),
          'is_not?': type('string').and(/^-?\d+$/),
          'lt?': type('string').and(/^-?\d+$/),
          'lte?': type('string').and(/^-?\d+$/),
          'gt?': type('string').and(/^-?\d+$/),
          'gte?': type('string').and(/^-?\d+$/),
          'between?': type('string').and(/^\[-?\d+,-?\d+\]$/),
        }),
      ),
      'archived_count?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').and(/^-?\d+$/),
          'is_not?': type('string').and(/^-?\d+$/),
          'lt?': type('string').and(/^-?\d+$/),
          'lte?': type('string').and(/^-?\d+$/),
          'gt?': type('string').and(/^-?\d+$/),
          'gte?': type('string').and(/^-?\d+$/),
          'between?': type('string').and(/^\[-?\d+,-?\d+\]$/),
        }),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({ coupon_set: CouponSetSchema.describe('Resource object representing coupon_set') }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCouponSets = os
  .route({
    method: 'POST',
    path: '/coupon_sets',
    tags: ['coupon_sets'],
    summary: 'Create a coupon set',
    description:
      'Create a coupon set with a coupon code compatible to your product offers and promotional discounts\n',
  })
  .output(
    type({ coupon_set: CouponSetSchema.describe('Resource object representing coupon_set\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCouponSetsCouponSetIdUpdate = os
  .route({
    method: 'POST',
    path: '/coupon_sets/{coupon-set-id}/update',
    tags: ['coupon_sets'],
    summary: 'Update a coupon set',
    description:
      'Use this API to update a specific coupon set by updating its `name` and the `meta_data`.\n',
  })
  .input(type({ 'coupon-set-id': type('string') }))
  .output(
    type({ coupon_set: CouponSetSchema.describe('Resource object representing coupon_set\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCouponSetsCouponSetId = os
  .route({
    method: 'GET',
    path: '/coupon_sets/{coupon-set-id}',
    tags: ['coupon_sets'],
    summary: 'Retrieve a coupon set',
    description: 'Use this API to retrieve a specific coupon set.\n',
  })
  .input(type({ 'coupon-set-id': type('string') }))
  .output(
    type({ coupon_set: CouponSetSchema.describe('Resource object representing coupon_set\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCouponSetsCouponSetIdAddCouponCodes = os
  .route({
    method: 'POST',
    path: '/coupon_sets/{coupon-set-id}/add_coupon_codes',
    tags: ['coupon_sets'],
    summary: 'Add coupon codes to coupon set',
    description: 'This API add coupon codes to an existing coupon set.\n',
  })
  .input(type({ 'coupon-set-id': type('string') }))
  .output(
    type({ coupon_set: CouponSetSchema.describe('Resource object representing coupon_set\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCouponSetsCouponSetIdDeleteUnusedCouponCodes = os
  .route({
    method: 'POST',
    path: '/coupon_sets/{coupon-set-id}/delete_unused_coupon_codes',
    tags: ['coupon_sets'],
    summary: 'Delete unused coupon codes',
    description:
      'Use this API to delete all the unutilised coupon codes from a specific coupon set.\n',
  })
  .input(type({ 'coupon-set-id': type('string') }))
  .output(
    type({ coupon_set: CouponSetSchema.describe('Resource object representing coupon_set\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCouponSetsCouponSetIdDelete = os
  .route({
    method: 'POST',
    path: '/coupon_sets/{coupon-set-id}/delete',
    tags: ['coupon_sets'],
    summary: 'Delete a coupon set',
    description: 'Use this endpoint to delete a specific coupon set\n',
  })
  .input(type({ 'coupon-set-id': type('string') }))
  .output(
    type({ coupon_set: CouponSetSchema.describe('Resource object representing coupon_set\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
