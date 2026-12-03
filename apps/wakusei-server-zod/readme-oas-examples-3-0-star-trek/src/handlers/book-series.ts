import { os } from '@orpc/server'
import * as z from 'zod'
import { BookSeriesBaseResponseSchema, BookSeriesFullResponseSchema } from '../components'

export const getBookSeries = os
  .route({
    method: 'GET',
    path: '/bookSeries',
    tags: ['BookSeries'],
    description: 'Retrival of a single book series',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(BookSeriesFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBookSeriesSearch = os
  .route({
    method: 'GET',
    path: '/bookSeries/search',
    tags: ['BookSeries'],
    description: 'Pagination over book series',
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
  .output(BookSeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBookSeriesSearch = os
  .route({
    method: 'POST',
    path: '/bookSeries/search',
    tags: ['BookSeries'],
    description: 'Searching book series',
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
  .output(BookSeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
