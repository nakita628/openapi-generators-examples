import { os } from '@orpc/server'
import * as z from 'zod'
import { OccupationBaseResponseSchema, OccupationFullResponseSchema } from '../components'

export const getOccupation = os
  .route({
    method: 'GET',
    path: '/occupation',
    tags: ['Occupation'],
    description: 'Retrival of a single occupation',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(OccupationFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOccupationSearch = os
  .route({
    method: 'GET',
    path: '/occupation/search',
    tags: ['Occupation'],
    description: 'Pagination over occupations',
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
  .output(OccupationBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOccupationSearch = os
  .route({
    method: 'POST',
    path: '/occupation/search',
    tags: ['Occupation'],
    description: 'Searching occupations',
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
  .output(OccupationBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
