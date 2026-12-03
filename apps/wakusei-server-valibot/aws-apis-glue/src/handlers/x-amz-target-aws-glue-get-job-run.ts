import { os } from '@orpc/server'
import { GetJobRunRequestSchema, GetJobRunResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetJobRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetJobRun',
    description: 'Retrieves the metadata for a given job run.',
    successDescription: 'Success',
  })
  .input(GetJobRunRequestSchema)
  .output(GetJobRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
