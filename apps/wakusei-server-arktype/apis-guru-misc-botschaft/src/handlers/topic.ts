import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTopicTopicName = os
  .route({
    method: 'GET',
    path: '/topic/{topic_name}',
    summary: 'Topic',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      topic_name: type('string'),
      'message?': type('string'),
      'base64_message?': type('string'),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
