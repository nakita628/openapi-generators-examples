import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      q: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(TopicListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
