import { os } from '@orpc/server'
import {
  AddApplicationCloudWatchLoggingOptionRequestSchema,
  AddApplicationCloudWatchLoggingOptionResponseSchema,
} from '../components'

export const postXAmzTargetKinesisAnalytics20180523AddApplicationCloudWatchLoggingOption = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption',
    description:
      'Adds an Amazon CloudWatch log stream to monitor application configuration errors.',
    successDescription: 'Success',
  })
  .input(AddApplicationCloudWatchLoggingOptionRequestSchema)
  .output(AddApplicationCloudWatchLoggingOptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
