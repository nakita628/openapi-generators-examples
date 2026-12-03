import { os } from '@orpc/server'
import * as v from 'valibot'
import { VideoReleaseBaseResponseSchema, VideoReleaseFullResponseSchema } from '../components'

export const getVideoRelease = os
  .route({
    method: 'GET',
    path: '/videoRelease',
    tags: ['VideoRelease'],
    description: 'Retrival of a single video release',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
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
  .output(VideoReleaseBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
