import { os } from '@orpc/server'
import * as v from 'valibot'
import { TopicSentimentResponseSchema } from '../components'

export const postTopicSentiment = os
  .route({
    method: 'POST',
    path: '/topic-sentiment',
    tags: ['Text Analysis'],
    summary: 'Extracts topics and sentiments and relates them.',
  })
  .input(v.object({ domain: v.optional(v.picklist(['Ecom', 'Employee', 'Hotel', 'Restaurant'])) }))
  .output(TopicSentimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
