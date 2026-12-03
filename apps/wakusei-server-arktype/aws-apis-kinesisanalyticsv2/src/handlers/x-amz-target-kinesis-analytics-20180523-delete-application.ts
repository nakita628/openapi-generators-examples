import { os } from '@orpc/server'
import { DeleteApplicationRequestSchema, DeleteApplicationResponseSchema } from '../components'

export const postXAmzTargetKinesisAnalytics20180523DeleteApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication',
    description:
      'Deletes the specified application. Kinesis Data Analytics halts application execution and deletes the application.',
    successDescription: 'Success',
  })
  .input(DeleteApplicationRequestSchema)
  .output(DeleteApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
