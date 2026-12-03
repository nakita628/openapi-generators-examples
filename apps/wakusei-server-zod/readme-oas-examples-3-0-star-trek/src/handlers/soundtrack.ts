import { os } from '@orpc/server'
import * as z from 'zod'
import { SoundtrackBaseResponseSchema, SoundtrackFullResponseSchema } from '../components'

export const getSoundtrack = os
  .route({
    method: 'GET',
    path: '/soundtrack',
    tags: ['Soundtrack'],
    description: 'Retrival of a single soundtrack',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(SoundtrackFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSoundtrackSearch = os
  .route({
    method: 'GET',
    path: '/soundtrack/search',
    tags: ['Soundtrack'],
    description: 'Pagination over soundtracks',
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
  .output(SoundtrackBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSoundtrackSearch = os
  .route({
    method: 'POST',
    path: '/soundtrack/search',
    tags: ['Soundtrack'],
    description: 'Searching soundtracks',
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
  .output(SoundtrackBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
