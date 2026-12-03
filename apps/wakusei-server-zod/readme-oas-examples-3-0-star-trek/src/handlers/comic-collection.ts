import { os } from '@orpc/server'
import * as z from 'zod'
import { ComicCollectionBaseResponseSchema, ComicCollectionFullResponseSchema } from '../components'

export const getComicCollection = os
  .route({
    method: 'GET',
    path: '/comicCollection',
    tags: ['ComicCollection'],
    description: 'Retrival of a single comic collection',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(ComicCollectionFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComicCollectionSearch = os
  .route({
    method: 'GET',
    path: '/comicCollection/search',
    tags: ['ComicCollection'],
    description: 'Pagination over comic collections',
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
  .output(ComicCollectionBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postComicCollectionSearch = os
  .route({
    method: 'POST',
    path: '/comicCollection/search',
    tags: ['ComicCollection'],
    description: 'Searching comic collections',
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
  .output(ComicCollectionBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
