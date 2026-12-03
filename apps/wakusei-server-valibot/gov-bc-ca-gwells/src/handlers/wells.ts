import { os } from '@orpc/server'
import * as v from 'valibot'
import { WellDetailSchema, WellListSchema, WellTagSearchSchema } from '../components'

export const getWells = os
  .route({
    method: 'GET',
    path: '/wells/',
    tags: ['wells'],
    description: 'returns a list of wells',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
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
      next: v.optional(v.pipe(v.string(), v.url())),
      previous: v.optional(v.pipe(v.string(), v.url())),
      results: v.array(WellListSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellsTags = os
  .route({
    method: 'GET',
    path: '/wells/tags/',
    tags: ['wells'],
    description: 'seach for wells by tag or owner',
  })
  .input(v.object({ search: v.optional(v.string()), ordering: v.optional(v.string()) }))
  .output(v.array(WellTagSearchSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellsTagFiles = os
  .route({
    method: 'GET',
    path: '/wells/{tag}/files',
    tags: ['wells'],
    description: 'list files found for the well identified in the uri',
  })
  .input(v.object({ tag: v.string() }))
  .output(
    v.partial(
      v.object({
        private: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
        public: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellsWellTagNumber = os
  .route({
    method: 'GET',
    path: '/wells/{well_tag_number}',
    tags: ['wells'],
    description: 'Return well detail.\nThis view is open to all, and has no permissions.',
  })
  .input(
    v.object({
      well_tag_number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(WellDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
