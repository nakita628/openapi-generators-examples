import { os } from '@orpc/server'
import { RegisterEventTopicRequestSchema, RegisterEventTopicResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416RegisterEventTopic = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.RegisterEventTopic',
    description:
      'Associates a directory with an Amazon SNS topic. This establishes the directory as a publisher to the specified Amazon SNS topic. You can then receive email or text (SMS) messages when the status of your directory changes. You get notified if your directory goes from an Active status to an Impaired or Inoperable status. You also receive a notification when the directory returns to an Active status.',
    successDescription: 'Success',
  })
  .input(RegisterEventTopicRequestSchema)
  .output(RegisterEventTopicResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
