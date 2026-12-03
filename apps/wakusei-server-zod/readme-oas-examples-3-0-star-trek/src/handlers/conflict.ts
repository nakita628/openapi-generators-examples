import { os } from '@orpc/server'
import * as z from 'zod'
import { ConflictBaseResponseSchema, ConflictFullResponseSchema } from '../components'

export const getConflict = os
  .route({
    method: 'GET',
    path: '/conflict',
    tags: ['Conflict'],
    description: 'Retrival of a single conflict',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(ConflictFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConflictSearch = os
  .route({
    method: 'GET',
    path: '/conflict/search',
    tags: ['Conflict'],
    description: 'Pagination over conflicts',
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
  .output(ConflictBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConflictSearch = os
  .route({
    method: 'POST',
    path: '/conflict/search',
    tags: ['Conflict'],
    description: 'Searching conflicts',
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
  .output(ConflictBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
