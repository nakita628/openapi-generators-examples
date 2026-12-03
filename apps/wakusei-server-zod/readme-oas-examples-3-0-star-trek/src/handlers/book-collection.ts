import { os } from '@orpc/server'
import * as z from 'zod'
import { BookCollectionBaseResponseSchema, BookCollectionFullResponseSchema } from '../components'

export const getBookCollection = os
  .route({
    method: 'GET',
    path: '/bookCollection',
    tags: ['BookCollection'],
    description: 'Retrival of a single book collection',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(BookCollectionFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBookCollectionSearch = os
  .route({
    method: 'GET',
    path: '/bookCollection/search',
    tags: ['BookCollection'],
    description: 'Pagination over book collections',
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
  .output(BookCollectionBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBookCollectionSearch = os
  .route({
    method: 'POST',
    path: '/bookCollection/search',
    tags: ['BookCollection'],
    description: 'Searching book collections',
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
  .output(BookCollectionBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
