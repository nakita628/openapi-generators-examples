import { os } from '@orpc/server'
import * as z from 'zod'
import { TechnologyBaseResponseSchema, TechnologyFullResponseSchema } from '../components'

export const getTechnology = os
  .route({
    method: 'GET',
    path: '/technology',
    tags: ['Technology'],
    description: 'Retrival of a single technology',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(TechnologyFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTechnologySearch = os
  .route({
    method: 'GET',
    path: '/technology/search',
    tags: ['Technology'],
    description: 'Pagination over technology',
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
  .output(TechnologyBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTechnologySearch = os
  .route({
    method: 'POST',
    path: '/technology/search',
    tags: ['Technology'],
    description: 'Searching technology',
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
  .output(TechnologyBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
