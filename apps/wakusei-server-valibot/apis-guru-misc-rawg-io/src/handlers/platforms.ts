import { os } from '@orpc/server'
import * as v from 'valibot'
import { PlatformParentSingleSchema, PlatformSchema, PlatformSingleSchema } from '../components'

export const getPlatforms = os
  .route({
    method: 'GET',
    path: '/platforms',
    tags: ['platforms'],
    summary: 'Get a list of video game platforms.',
  })
  .input(
    v.object({
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(PlatformSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformsListsParents = os
  .route({
    method: 'GET',
    path: '/platforms/lists/parents',
    tags: ['platforms'],
    summary: 'Get a list of parent platforms.',
    description: 'For instance, for PS2 and PS4 the “parent platform” is PlayStation.',
  })
  .input(
    v.object({
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(PlatformParentSingleSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformsId = os
  .route({
    method: 'GET',
    path: '/platforms/{id}',
    tags: ['platforms'],
    summary: 'Get details of the platform.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PlatformSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
