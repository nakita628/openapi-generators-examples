import { os } from '@orpc/server'
import * as z from 'zod'
import { VideoGameBaseResponseSchema, VideoGameFullResponseSchema } from '../components'

export const getVideoGame = os
  .route({
    method: 'GET',
    path: '/videoGame',
    tags: ['VideoGame'],
    description: 'Retrival of a single video game',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(VideoGameFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideoGameSearch = os
  .route({
    method: 'GET',
    path: '/videoGame/search',
    tags: ['VideoGame'],
    description: 'Pagination over video games',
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
  .output(VideoGameBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideoGameSearch = os
  .route({
    method: 'POST',
    path: '/videoGame/search',
    tags: ['VideoGame'],
    description: 'Searching video games',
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
  .output(VideoGameBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
