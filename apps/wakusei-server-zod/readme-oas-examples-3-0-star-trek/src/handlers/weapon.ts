import { os } from '@orpc/server'
import * as z from 'zod'
import { WeaponBaseResponseSchema, WeaponFullResponseSchema } from '../components'

export const getWeapon = os
  .route({
    method: 'GET',
    path: '/weapon',
    tags: ['Weapon'],
    description: 'Retrival of a single weapon',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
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
    z.object({
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      apiKey: z.string().exactOptional(),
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
    z.object({
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      apiKey: z.string().exactOptional(),
    }),
  )
  .output(WeaponBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
