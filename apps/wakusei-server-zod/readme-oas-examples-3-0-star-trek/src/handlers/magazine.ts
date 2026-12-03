import { os } from '@orpc/server'
import * as z from 'zod'
import { MagazineBaseResponseSchema, MagazineFullResponseSchema } from '../components'

export const getMagazine = os
  .route({
    method: 'GET',
    path: '/magazine',
    tags: ['Magazine'],
    description: 'Retrival of a single magazine',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(MagazineFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMagazineSearch = os
  .route({
    method: 'GET',
    path: '/magazine/search',
    tags: ['Magazine'],
    description: 'Pagination over magazines',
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
  .output(MagazineBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMagazineSearch = os
  .route({
    method: 'POST',
    path: '/magazine/search',
    tags: ['Magazine'],
    description: 'Searching magazines',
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
  .output(MagazineBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
