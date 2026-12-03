import { os } from '@orpc/server'
import * as z from 'zod'
import { VideoReleaseBaseResponseSchema, VideoReleaseFullResponseSchema } from '../components'

export const getVideoRelease = os
  .route({
    method: 'GET',
    path: '/videoRelease',
    tags: ['VideoRelease'],
    description: 'Retrival of a single video release',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(VideoReleaseFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideoReleaseSearch = os
  .route({
    method: 'GET',
    path: '/videoRelease/search',
    tags: ['VideoRelease'],
    description: 'Pagination over video releases',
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
  .output(VideoReleaseBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideoReleaseSearch = os
  .route({
    method: 'POST',
    path: '/videoRelease/search',
    tags: ['VideoRelease'],
    description: 'Searching video releases',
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
  .output(VideoReleaseBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
