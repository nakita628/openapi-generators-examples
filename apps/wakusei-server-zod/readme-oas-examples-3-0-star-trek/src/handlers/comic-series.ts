import { os } from '@orpc/server'
import * as z from 'zod'
import { ComicSeriesBaseResponseSchema, ComicSeriesFullResponseSchema } from '../components'

export const getComicSeries = os
  .route({
    method: 'GET',
    path: '/comicSeries',
    tags: ['ComicSeries'],
    description: 'Retrival of a single comic series',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(ComicSeriesFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComicSeriesSearch = os
  .route({
    method: 'GET',
    path: '/comicSeries/search',
    tags: ['ComicSeries'],
    description: 'Pagination over comic series',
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
  .output(ComicSeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postComicSeriesSearch = os
  .route({
    method: 'POST',
    path: '/comicSeries/search',
    tags: ['ComicSeries'],
    description: 'Searching comic series',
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
  .output(ComicSeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
