import { os } from '@orpc/server'
import * as z from 'zod'
import { PerformerBaseResponseSchema, PerformerFullResponseSchema } from '../components'

export const getPerformer = os
  .route({
    method: 'GET',
    path: '/performer',
    tags: ['Performer'],
    description: 'Retrival of a single performer',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(PerformerFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPerformerSearch = os
  .route({
    method: 'GET',
    path: '/performer/search',
    tags: ['Performer'],
    description: 'Pagination over performers',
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
  .output(PerformerBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPerformerSearch = os
  .route({
    method: 'POST',
    path: '/performer/search',
    tags: ['Performer'],
    description: 'Searching performers',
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
  .output(PerformerBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
