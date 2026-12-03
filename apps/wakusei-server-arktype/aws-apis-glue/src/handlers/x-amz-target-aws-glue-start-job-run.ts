import { os } from '@orpc/server'
import { StartJobRunRequestSchema, StartJobRunResponseSchema } from '../components'

export const postXAmzTargetAWSGlueStartJobRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.StartJobRun',
    description: 'Starts a job run using a job definition.',
    successDescription: 'Success',
  })
  .input(StartJobRunRequestSchema)
  .output(StartJobRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
