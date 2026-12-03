import { os } from '@orpc/server'
import * as z from 'zod'
import { AnimalBaseResponseSchema, AnimalFullResponseSchema } from '../components'

export const getAnimal = os
  .route({
    method: 'GET',
    path: '/animal',
    tags: ['Animal'],
    description: 'Retrival of a single animal',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(AnimalFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimalSearch = os
  .route({
    method: 'GET',
    path: '/animal/search',
    tags: ['Animal'],
    description: 'Pagination over animals',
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
  .output(AnimalBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnimalSearch = os
  .route({
    method: 'POST',
    path: '/animal/search',
    tags: ['Animal'],
    description: 'Searching animals',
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
  .output(AnimalBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
