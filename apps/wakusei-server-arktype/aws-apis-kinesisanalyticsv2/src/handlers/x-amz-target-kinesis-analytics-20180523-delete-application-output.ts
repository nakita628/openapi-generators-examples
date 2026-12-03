import { os } from '@orpc/server'
import {
  DeleteApplicationOutputRequestSchema,
  DeleteApplicationOutputResponseSchema,
} from '../components'

export const postXAmzTargetKinesisAnalytics20180523DeleteApplicationOutput = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput',
    description:
      "Deletes the output destination configuration from your SQL-based Kinesis Data Analytics application's configuration. Kinesis Data Analytics will no longer write data from the corresponding in-application stream to the external output destination.",
    successDescription: 'Success',
  })
  .input(DeleteApplicationOutputRequestSchema)
  .output(DeleteApplicationOutputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
