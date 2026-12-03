import { os } from '@orpc/server'
import * as z from 'zod'
import { EpisodeBaseResponseSchema, EpisodeFullResponseSchema } from '../components'

export const getEpisode = os
  .route({
    method: 'GET',
    path: '/episode',
    tags: ['Episode'],
    description: 'Retrival of a single episode',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(EpisodeFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpisodeSearch = os
  .route({
    method: 'GET',
    path: '/episode/search',
    tags: ['Episode'],
    description: 'Pagination over episodes',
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
  .output(EpisodeBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEpisodeSearch = os
  .route({
    method: 'POST',
    path: '/episode/search',
    tags: ['Episode'],
    description: 'Searching episodes',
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
  .output(EpisodeBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
