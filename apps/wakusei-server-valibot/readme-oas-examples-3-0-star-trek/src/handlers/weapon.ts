import { os } from '@orpc/server'
import * as v from 'valibot'
import { WeaponBaseResponseSchema, WeaponFullResponseSchema } from '../components'

export const getWeapon = os
  .route({
    method: 'GET',
    path: '/weapon',
    tags: ['Weapon'],
    description: 'Retrival of a single weapon',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(WeaponFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWeaponSearch = os
  .route({
    method: 'GET',
    path: '/weapon/search',
    tags: ['Weapon'],
    description: 'Pagination over weapons',
  })
  .input(
    v.object({
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      apiKey: v.optional(v.string()),
    }),
  )
  .output(WeaponBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWeaponSearch = os
  .route({
    method: 'POST',
    path: '/weapon/search',
    tags: ['Weapon'],
    description: 'Searching weapons',
  })
  .input(
    v.object({
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort: v.optional(v.string()),
      apiKey: v.optional(v.string()),
    }),
  )
  .output(WeaponBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
