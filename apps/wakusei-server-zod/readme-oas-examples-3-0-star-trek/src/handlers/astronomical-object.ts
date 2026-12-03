import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AstronomicalObjectBaseResponseSchema,
  AstronomicalObjectFullResponseSchema,
} from '../components'

export const getAstronomicalObject = os
  .route({
    method: 'GET',
    path: '/astronomicalObject',
    tags: ['AstronomicalObject'],
    description: 'Retrival of a single astronomical object',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(AstronomicalObjectFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAstronomicalObjectSearch = os
  .route({
    method: 'GET',
    path: '/astronomicalObject/search',
    tags: ['AstronomicalObject'],
    description: 'Pagination over astronomical objects',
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
  .output(AstronomicalObjectBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAstronomicalObjectSearch = os
  .route({
    method: 'POST',
    path: '/astronomicalObject/search',
    tags: ['AstronomicalObject'],
    description: 'Searching astronomical objects',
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
  .output(AstronomicalObjectBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
