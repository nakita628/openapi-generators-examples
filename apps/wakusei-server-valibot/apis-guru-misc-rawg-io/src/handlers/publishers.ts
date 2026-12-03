import { os } from '@orpc/server'
import * as v from 'valibot'
import { PublisherSchema, PublisherSingleSchema } from '../components'

export const getPublishers = os
  .route({
    method: 'GET',
    path: '/publishers',
    tags: ['publishers'],
    summary: 'Get a list of video game publishers.',
  })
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
      results: v.array(PublisherSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublishersId = os
  .route({
    method: 'GET',
    path: '/publishers/{id}',
    tags: ['publishers'],
    summary: 'Get details of the publisher.',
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
  .output(PublisherSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
