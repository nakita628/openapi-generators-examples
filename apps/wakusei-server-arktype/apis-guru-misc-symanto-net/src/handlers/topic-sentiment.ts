import { os } from '@orpc/server'
import { type } from 'arktype'
import { TopicSentimentResponseSchema } from '../components'

export const postTopicSentiment = os
  .route({
    method: 'POST',
    path: '/topic-sentiment',
    tags: ['Text Analysis'],
    summary: 'Extracts topics and sentiments and relates them.',
  })
  .input(type({ 'domain?': type("'Ecom' | 'Employee' | 'Hotel' | 'Restaurant'") }))
  .output(TopicSentimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
