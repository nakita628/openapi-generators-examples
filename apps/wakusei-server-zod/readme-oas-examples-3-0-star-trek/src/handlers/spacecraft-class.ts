import { os } from '@orpc/server'
import * as z from 'zod'
import { SpacecraftClassBaseResponseSchema, SpacecraftClassFullResponseSchema } from '../components'

export const getSpacecraftClass = os
  .route({
    method: 'GET',
    path: '/spacecraftClass',
    tags: ['SpacecraftClass'],
    description: 'Retrival of a single spacecraft class',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(SpacecraftClassFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacecraftClassSearch = os
  .route({
    method: 'GET',
    path: '/spacecraftClass/search',
    tags: ['SpacecraftClass'],
    description: 'Pagination over spacecraft classes',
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
  .output(SpacecraftClassBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacecraftClassSearch = os
  .route({
    method: 'POST',
    path: '/spacecraftClass/search',
    tags: ['SpacecraftClass'],
    description: 'Searching spacecraft classes',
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
  .output(SpacecraftClassBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
