import { os } from '@orpc/server'
import { DeregisterEventTopicRequestSchema, DeregisterEventTopicResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416DeregisterEventTopic = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DeregisterEventTopic',
    description:
      'Removes the specified directory as a publisher to the specified Amazon SNS topic.',
    successDescription: 'Success',
  })
  .input(DeregisterEventTopicRequestSchema)
  .output(DeregisterEventTopicResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
