import { os } from '@orpc/server'
import * as z from 'zod'
import { SpacecraftBaseResponseSchema, SpacecraftFullResponseSchema } from '../components'

export const getSpacecraft = os
  .route({
    method: 'GET',
    path: '/spacecraft',
    tags: ['Spacecraft'],
    description: 'Retrival of a single spacecraft',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(SpacecraftFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacecraftSearch = os
  .route({
    method: 'GET',
    path: '/spacecraft/search',
    tags: ['Spacecraft'],
    description: 'Pagination over spacecrafts',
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
  .output(SpacecraftBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacecraftSearch = os
  .route({
    method: 'POST',
    path: '/spacecraft/search',
    tags: ['Spacecraft'],
    description: 'Searching spacecrafts',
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
  .output(SpacecraftBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
