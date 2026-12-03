import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTopic = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTopic',
    description:
      'Deletes a topic and all its subscriptions. Deleting a topic might prevent some messages previously sent to the topic from being delivered to subscribers. This action is idempotent, so deleting a topic that does not exist does not result in an error.',
    successDescription: 'Success',
  })
  .input(
    type({
      TopicArn: type('string'),
      Action: type("'DeleteTopic'"),
      Version: type("'2010-03-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTopic = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTopic',
    description:
      'Deletes a topic and all its subscriptions. Deleting a topic might prevent some messages previously sent to the topic from being delivered to subscribers. This action is idempotent, so deleting a topic that does not exist does not result in an error.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteTopic'"), Version: type("'2010-03-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
