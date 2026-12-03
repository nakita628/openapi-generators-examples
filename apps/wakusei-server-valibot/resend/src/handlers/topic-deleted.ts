import { os } from '@orpc/server'
import { TopicDeletedEventSchema } from '../components'

export const postTopicDeleted = os
  .route({
    method: 'POST',
    path: '/topic.deleted',
    tags: ['Webhook Events'],
    summary: 'Topic deleted',
    description: 'Occurs whenever a topic was successfully deleted.',
    successStatus: 201,
  })
  .input(TopicDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
