import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagSchema, TagSingleSchema } from '../components'

export const getTags = os
  .route({ method: 'GET', path: '/tags', tags: ['tags'], summary: 'Get a list of tags.' })
  .input(
    v.object({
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
      results: v.array(TagSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsId = os
  .route({ method: 'GET', path: '/tags/{id}', tags: ['tags'], summary: 'Get details of the tag.' })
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
  .output(TagSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
