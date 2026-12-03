import { os } from '@orpc/server'
import * as z from 'zod'
import { StoreSchema, StoreSingleSchema } from '../components'

export const getStores = os
  .route({
    method: 'GET',
    path: '/stores',
    tags: ['stores'],
    summary: 'Get a list of video game storefronts.',
  })
  .input(
    z.object({
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(StoreSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoresId = os
  .route({
    method: 'GET',
    path: '/stores/{id}',
    tags: ['stores'],
    summary: 'Get details of the store.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(StoreSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
