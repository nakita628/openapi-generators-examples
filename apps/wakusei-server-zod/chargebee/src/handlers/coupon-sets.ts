import { os } from '@orpc/server'
import * as z from 'zod'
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
            .meta({ examples: ['bulk-codes-1'], deprecated: false }),
        )
        .exactOptional(),
      name: z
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
            .meta({ examples: ['bulk-codes-1'], deprecated: false }),
        )
        .exactOptional(),
      coupon_id: z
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
            .meta({ examples: ['OFF2008'], deprecated: false }),
        )
        .exactOptional(),
      total_count: z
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
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              is_not: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              lt: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              lte: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              gt: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              gte: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              between: z
                .string()
                .regex(/^\[-?\d+,-?\d+\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['10'], deprecated: false }),
        )
        .exactOptional(),
      redeemed_count: z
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
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              is_not: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              lt: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              lte: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              gt: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              gte: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              between: z
                .string()
                .regex(/^\[-?\d+,-?\d+\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['5'], deprecated: false }),
        )
        .exactOptional(),
      archived_count: z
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
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              is_not: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              lt: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              lte: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              gt: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              gte: z
                .string()
                .regex(/^-?\d+$/)
                .meta({ examples: [null] })
                .exactOptional(),
              between: z
                .string()
                .regex(/^\[-?\d+,-?\d+\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['2'], deprecated: false }),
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
                coupon_set: CouponSetSchema.meta({
                  description: 'Resource object representing coupon_set',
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
    z
      .object({
        coupon_set: CouponSetSchema.meta({
          description: 'Resource object representing coupon_set\n',
        }),
      })
      .meta({ examples: [null] }),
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
  .input(z.object({ 'coupon-set-id': z.string() }))
  .output(
    z
      .object({
        coupon_set: CouponSetSchema.meta({
          description: 'Resource object representing coupon_set\n',
        }),
      })
      .meta({ examples: [null] }),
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
  .input(z.object({ 'coupon-set-id': z.string() }))
  .output(
    z
      .object({
        coupon_set: CouponSetSchema.meta({
          description: 'Resource object representing coupon_set\n',
        }),
      })
      .meta({ examples: [null] }),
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
  .input(z.object({ 'coupon-set-id': z.string() }))
  .output(
    z
      .object({
        coupon_set: CouponSetSchema.meta({
          description: 'Resource object representing coupon_set\n',
        }),
      })
      .meta({ examples: [null] }),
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
  .input(z.object({ 'coupon-set-id': z.string() }))
  .output(
    z
      .object({
        coupon_set: CouponSetSchema.meta({
          description: 'Resource object representing coupon_set\n',
        }),
      })
      .meta({ examples: [null] }),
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
  .input(z.object({ 'coupon-set-id': z.string() }))
  .output(
    z
      .object({
        coupon_set: CouponSetSchema.meta({
          description: 'Resource object representing coupon_set\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
