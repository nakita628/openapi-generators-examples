import { os } from '@orpc/server'
import * as z from 'zod'
import { BookBaseResponseSchema, BookFullResponseSchema } from '../components'

export const getBook = os
  .route({ method: 'GET', path: '/book', tags: ['Book'], description: 'Retrival of a single book' })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(BookFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBookSearch = os
  .route({
    method: 'GET',
    path: '/book/search',
    tags: ['Book'],
    description: 'Pagination over books',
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
  .output(BookBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBookSearch = os
  .route({ method: 'POST', path: '/book/search', tags: ['Book'], description: 'Searching books' })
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
  .output(BookBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
