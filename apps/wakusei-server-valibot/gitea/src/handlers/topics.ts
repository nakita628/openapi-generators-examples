import { os } from '@orpc/server'
import * as v from 'valibot'
import { TopicListResponseSchema } from '../components'

export const getTopicsSearch = os
  .route({
    method: 'GET',
    path: '/topics/search',
    tags: ['repository'],
    summary: 'search topics via keyword',
    successDescription: 'TopicListResponse',
  })
  .input(
    v.object({
      q: v.string(),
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
    }),
  )
  .output(TopicListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
