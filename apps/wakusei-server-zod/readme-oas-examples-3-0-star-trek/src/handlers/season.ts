import { os } from '@orpc/server'
import * as z from 'zod'
import { SeasonBaseResponseSchema, SeasonFullResponseSchema } from '../components'

export const getSeason = os
  .route({
    method: 'GET',
    path: '/season',
    tags: ['Season'],
    description: 'Retrival of a single season',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(SeasonFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeasonSearch = os
  .route({
    method: 'GET',
    path: '/season/search',
    tags: ['Season'],
    description: 'Pagination over seasons',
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
  .output(SeasonBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeasonSearch = os
  .route({
    method: 'POST',
    path: '/season/search',
    tags: ['Season'],
    description: 'Searching seasons',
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
  .output(SeasonBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
