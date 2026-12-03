import { os } from '@orpc/server'
import { TopicUpdatedEventSchema } from '../components'

export const postTopicUpdated = os
  .route({
    method: 'POST',
    path: '/topic.updated',
    tags: ['Webhook Events'],
    summary: 'Topic updated',
    description: 'Occurs whenever a topic was successfully updated.',
    successStatus: 201,
  })
  .input(TopicUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
