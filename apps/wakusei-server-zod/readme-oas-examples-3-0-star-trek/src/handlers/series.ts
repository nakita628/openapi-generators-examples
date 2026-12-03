import { os } from '@orpc/server'
import * as z from 'zod'
import { SeriesBaseResponseSchema, SeriesFullResponseSchema } from '../components'

export const getSeries = os
  .route({
    method: 'GET',
    path: '/series',
    tags: ['Series'],
    description: 'Retrival of a single series',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(SeriesFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesSearch = os
  .route({
    method: 'GET',
    path: '/series/search',
    tags: ['Series'],
    description: 'Pagination over series',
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
  .output(SeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeriesSearch = os
  .route({
    method: 'POST',
    path: '/series/search',
    tags: ['Series'],
    description: 'Searching series',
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
  .output(SeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
