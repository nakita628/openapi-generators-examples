import { os } from '@orpc/server'
import * as z from 'zod'
import { MagazineSeriesBaseResponseSchema, MagazineSeriesFullResponseSchema } from '../components'

export const getMagazineSeries = os
  .route({
    method: 'GET',
    path: '/magazineSeries',
    tags: ['MagazineSeries'],
    description: 'Retrival of a single magazine series',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(MagazineSeriesFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMagazineSeriesSearch = os
  .route({
    method: 'GET',
    path: '/magazineSeries/search',
    tags: ['MagazineSeries'],
    description: 'Pagination over magazine series',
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
  .output(MagazineSeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMagazineSeriesSearch = os
  .route({
    method: 'POST',
    path: '/magazineSeries/search',
    tags: ['MagazineSeries'],
    description: 'Searching magazine series',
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
  .output(MagazineSeriesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
