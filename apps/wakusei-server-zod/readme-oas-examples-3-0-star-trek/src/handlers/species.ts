import { os } from '@orpc/server'
import * as z from 'zod'
import { SpeciesBaseResponseSchema, SpeciesFullResponseSchema } from '../components'

export const getSpecies = os
  .route({
    method: 'GET',
    path: '/species',
    tags: ['Species'],
    description: 'Retrival of a single species',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(SpeciesFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpeciesSearch = os
  .route({
    method: 'GET',
    path: '/species/search',
    tags: ['Species'],
    description: 'Pagination over species',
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
  .output(SpeciesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpeciesSearch = os
  .route({
    method: 'POST',
    path: '/species/search',
    tags: ['Species'],
    description: 'Searching species',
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
  .output(SpeciesBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
