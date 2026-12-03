import { os } from '@orpc/server'
import * as v from 'valibot'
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
          v.metadata({ examples: ['bulk-codes-1'], deprecated: false }),
        ),
      ),
      name: v.optional(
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
          v.metadata({ examples: ['bulk-codes-1'], deprecated: false }),
        ),
      ),
      coupon_id: v.optional(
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
          v.metadata({ examples: ['OFF2008'], deprecated: false }),
        ),
      ),
      total_count: v.optional(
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
              is: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                v.metadata({ examples: [null] }),
              ),
              lt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              lte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              between: v.pipe(
                v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['10'], deprecated: false }),
        ),
      ),
      redeemed_count: v.optional(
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
              is: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                v.metadata({ examples: [null] }),
              ),
              lt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              lte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              between: v.pipe(
                v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['5'], deprecated: false }),
        ),
      ),
      archived_count: v.optional(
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
              is: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                v.metadata({ examples: [null] }),
              ),
              lt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              lte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gt: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              gte: v.pipe(v.pipe(v.string(), v.regex(/^-?\d+$/)), v.metadata({ examples: [null] })),
              between: v.pipe(
                v.pipe(v.string(), v.regex(/^\[-?\d+,-?\d+\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['2'], deprecated: false }),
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
                coupon_set: v.pipe(
                  CouponSetSchema,
                  v.description('Resource object representing coupon_set'),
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
    v.pipe(
      v.object({
        coupon_set: v.pipe(
          CouponSetSchema,
          v.description('Resource object representing coupon_set\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'coupon-set-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        coupon_set: v.pipe(
          CouponSetSchema,
          v.description('Resource object representing coupon_set\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'coupon-set-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        coupon_set: v.pipe(
          CouponSetSchema,
          v.description('Resource object representing coupon_set\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'coupon-set-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        coupon_set: v.pipe(
          CouponSetSchema,
          v.description('Resource object representing coupon_set\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'coupon-set-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        coupon_set: v.pipe(
          CouponSetSchema,
          v.description('Resource object representing coupon_set\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
  .input(v.object({ 'coupon-set-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        coupon_set: v.pipe(
          CouponSetSchema,
          v.description('Resource object representing coupon_set\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
