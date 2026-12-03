import { os } from '@orpc/server'
import { ListReplaysRequestSchema, ListReplaysResponseSchema } from '../components'

export const postXAmzTargetAWSEventsListReplays = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.ListReplays',
    description:
      'Lists your replays. You can either list all the replays or you can provide a prefix to match to the replay names. Filter parameters are exclusive.',
    successDescription: 'Success',
  })
  .input(ListReplaysRequestSchema)
  .output(ListReplaysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
