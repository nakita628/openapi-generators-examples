import { os } from '@orpc/server'
import * as z from 'zod'
import { TrackListSchema, TrackResponseSchema } from '../components'

export const getTracks = os
  .route({
    method: 'GET',
    path: '/tracks',
    tags: ['tracks'],
    summary: 'List tracks',
    description:
      'Tracks in the libraries the caller can access, with the extras named in `include`. Tracks whose file is missing are not listed.',
    successDescription: 'A page of tracks.',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2000),
        )
        .default(100)
        .exactOptional(),
      sort: z.string().max(512).exactOptional(),
      seed: z
        .string()
        .regex(/^[A-Za-z0-9_-]{1,64}$/)
        .exactOptional(),
      ids: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(64)).max(200),
          ),
        )
        .exactOptional(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(64)).max(32),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(TrackListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTracksId = os
  .route({
    method: 'GET',
    path: '/tracks/{id}',
    tags: ['tracks'],
    summary: 'Get a track',
    description:
      'One track, with the extras named in `include`. A track in a library the caller cannot access, or whose file is missing, answers 404.',
    successDescription: 'The track.',
  })
  .input(
    z.object({
      id: z.string().max(64),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(64)).max(32),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(TrackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
