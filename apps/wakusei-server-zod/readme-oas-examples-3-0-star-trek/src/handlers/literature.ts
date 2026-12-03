import { os } from '@orpc/server'
import * as z from 'zod'
import { LiteratureBaseResponseSchema, LiteratureFullResponseSchema } from '../components'

export const getLiterature = os
  .route({
    method: 'GET',
    path: '/literature',
    tags: ['Literature'],
    description: 'Retrival of a single literature',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(LiteratureFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiteratureSearch = os
  .route({
    method: 'GET',
    path: '/literature/search',
    tags: ['Literature'],
    description: 'Pagination over literature',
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
  .output(LiteratureBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiteratureSearch = os
  .route({
    method: 'POST',
    path: '/literature/search',
    tags: ['Literature'],
    description: 'Searching literature',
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
  .output(LiteratureBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
