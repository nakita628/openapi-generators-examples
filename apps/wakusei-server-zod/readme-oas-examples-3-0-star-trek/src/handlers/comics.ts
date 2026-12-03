import { os } from '@orpc/server'
import * as z from 'zod'
import { ComicsBaseResponseSchema, ComicsFullResponseSchema } from '../components'

export const getComics = os
  .route({
    method: 'GET',
    path: '/comics',
    tags: ['Comics'],
    description: 'Retrival of a single comics',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(ComicsFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComicsSearch = os
  .route({
    method: 'GET',
    path: '/comics/search',
    tags: ['Comics'],
    description: 'Pagination over comics',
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
  .output(ComicsBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postComicsSearch = os
  .route({
    method: 'POST',
    path: '/comics/search',
    tags: ['Comics'],
    description: 'Searching comics',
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
  .output(ComicsBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
