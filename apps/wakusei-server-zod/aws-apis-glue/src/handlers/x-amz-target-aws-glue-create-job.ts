import { os } from '@orpc/server'
import { CreateJobRequestSchema, CreateJobResponseSchema } from '../components'

export const postXAmzTargetAWSGlueCreateJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateJob',
    description: 'Creates a new job definition.',
    successDescription: 'Success',
  })
  .input(CreateJobRequestSchema)
  .output(CreateJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
