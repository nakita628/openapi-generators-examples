import { os } from '@orpc/server'
import * as z from 'zod'
import { TopicSentimentResponseSchema } from '../components'

export const postTopicSentiment = os
  .route({
    method: 'POST',
    path: '/topic-sentiment',
    tags: ['Text Analysis'],
    summary: 'Extracts topics and sentiments and relates them.',
  })
  .input(z.object({ domain: z.enum(['Ecom', 'Employee', 'Hotel', 'Restaurant']).exactOptional() }))
  .output(TopicSentimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
