import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteTopic = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTopic',
    description:
      'Deletes a topic and all its subscriptions. Deleting a topic might prevent some messages previously sent to the topic from being delivered to subscribers. This action is idempotent, so deleting a topic that does not exist does not result in an error.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TopicArn: v.string(),
      Action: v.literal('DeleteTopic'),
      Version: v.literal('2010-03-31'),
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
  .input(v.object({ Action: v.literal('DeleteTopic'), Version: v.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
