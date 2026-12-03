import { os } from '@orpc/server'
import * as z from 'zod'
import { TitleBaseResponseSchema, TitleFullResponseSchema } from '../components'

export const getTitle = os
  .route({
    method: 'GET',
    path: '/title',
    tags: ['Title'],
    description: 'Retrival of a single title',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(TitleFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTitleSearch = os
  .route({
    method: 'GET',
    path: '/title/search',
    tags: ['Title'],
    description: 'Pagination over titles',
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
  .output(TitleBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTitleSearch = os
  .route({
    method: 'POST',
    path: '/title/search',
    tags: ['Title'],
    description: 'Searching titles',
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
  .output(TitleBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
