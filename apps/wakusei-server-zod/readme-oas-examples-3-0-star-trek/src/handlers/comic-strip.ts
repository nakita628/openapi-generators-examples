import { os } from '@orpc/server'
import * as z from 'zod'
import { ComicStripBaseResponseSchema, ComicStripFullResponseSchema } from '../components'

export const getComicStrip = os
  .route({
    method: 'GET',
    path: '/comicStrip',
    tags: ['ComicStrip'],
    description: 'Retrival of a single comic strip',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(ComicStripFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComicStripSearch = os
  .route({
    method: 'GET',
    path: '/comicStrip/search',
    tags: ['ComicStrip'],
    description: 'Pagination over comic strips',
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
  .output(ComicStripBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postComicStripSearch = os
  .route({
    method: 'POST',
    path: '/comicStrip/search',
    tags: ['ComicStrip'],
    description: 'Searching comic strips',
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
  .output(ComicStripBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
