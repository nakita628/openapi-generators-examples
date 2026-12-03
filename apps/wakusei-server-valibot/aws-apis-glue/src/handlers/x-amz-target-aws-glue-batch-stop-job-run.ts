import { os } from '@orpc/server'
import { BatchStopJobRunRequestSchema, BatchStopJobRunResponseSchema } from '../components'

export const postXAmzTargetAWSGlueBatchStopJobRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.BatchStopJobRun',
    description: 'Stops one or more job runs for a specified job definition.',
    successDescription: 'Success',
  })
  .input(BatchStopJobRunRequestSchema)
  .output(BatchStopJobRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
