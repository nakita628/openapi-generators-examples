import { os } from '@orpc/server'
import { TopicCreatedEventSchema } from '../components'

export const postTopicCreated = os
  .route({
    method: 'POST',
    path: '/topic.created',
    tags: ['Webhook Events'],
    summary: 'Topic created',
    description: 'Occurs whenever a topic was successfully created.',
    successStatus: 201,
  })
  .input(TopicCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
