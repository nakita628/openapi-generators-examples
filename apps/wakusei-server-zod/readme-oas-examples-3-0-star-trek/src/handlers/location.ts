import { os } from '@orpc/server'
import * as z from 'zod'
import { LocationBaseResponseSchema, LocationFullResponseSchema } from '../components'

export const getLocation = os
  .route({
    method: 'GET',
    path: '/location',
    tags: ['Location'],
    description: 'Retrival of a single location',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(LocationFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationSearch = os
  .route({
    method: 'GET',
    path: '/location/search',
    tags: ['Location'],
    description: 'Pagination over locations',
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
  .output(LocationBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocationSearch = os
  .route({
    method: 'POST',
    path: '/location/search',
    tags: ['Location'],
    description: 'Searching locations',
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
  .output(LocationBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
