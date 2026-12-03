import { os } from '@orpc/server'
import { GetJobRequestSchema, GetJobResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetJob',
    description: 'Retrieves an existing job definition.',
    successDescription: 'Success',
  })
  .input(GetJobRequestSchema)
  .output(GetJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
