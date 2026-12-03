import { os } from '@orpc/server'
import {
  DeleteApplicationCloudWatchLoggingOptionRequestSchema,
  DeleteApplicationCloudWatchLoggingOptionResponseSchema,
} from '../components'

export const postXAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOption = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption',
    description:
      'Deletes an Amazon CloudWatch log stream from an Kinesis Data Analytics application. ',
    successDescription: 'Success',
  })
  .input(DeleteApplicationCloudWatchLoggingOptionRequestSchema)
  .output(DeleteApplicationCloudWatchLoggingOptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
