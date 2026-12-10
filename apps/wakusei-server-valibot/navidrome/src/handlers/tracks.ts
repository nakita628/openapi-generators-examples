import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(2000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.pipe(v.string(), v.maxCodePoints(512))),
      seed: v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{1,64}$/))),
      ids: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', maxItems: 200, items: { type: 'string', maxLength: 64 } }),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(64))),
          v.maxLength(200),
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', maxItems: 32, items: { type: 'string', maxLength: 64 } }),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(64))),
          v.maxLength(32),
        ),
      ),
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
    v.object({
      id: v.pipe(v.string(), v.maxCodePoints(64)),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', maxItems: 32, items: { type: 'string', maxLength: 64 } }),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(64))),
          v.maxLength(32),
        ),
      ),
    }),
  )
  .output(TrackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
