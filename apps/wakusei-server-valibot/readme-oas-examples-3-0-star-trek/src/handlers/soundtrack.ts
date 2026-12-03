import { os } from '@orpc/server'
import * as v from 'valibot'
import { SoundtrackBaseResponseSchema, SoundtrackFullResponseSchema } from '../components'

export const getSoundtrack = os
  .route({
    method: 'GET',
    path: '/soundtrack',
    tags: ['Soundtrack'],
    description: 'Retrival of a single soundtrack',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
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
    v.object({
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      apiKey: v.optional(v.string()),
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
    v.object({
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort: v.optional(v.string()),
      apiKey: v.optional(v.string()),
    }),
  )
  .output(SoundtrackBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
