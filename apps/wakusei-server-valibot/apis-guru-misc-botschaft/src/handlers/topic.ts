import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTopicTopicName = os
  .route({
    method: 'GET',
    path: '/topic/{topic_name}',
    summary: 'Topic',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      topic_name: v.string(),
      message: v.optional(v.string()),
      base64_message: v.optional(v.string()),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
