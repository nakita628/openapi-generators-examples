import { os } from '@orpc/server'
import { StopWorkflowRunRequestSchema, StopWorkflowRunResponseSchema } from '../components'

export const postXAmzTargetAWSGlueStopWorkflowRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.StopWorkflowRun',
    description: 'Stops the execution of the specified workflow run.',
    successDescription: 'Success',
  })
  .input(StopWorkflowRunRequestSchema)
  .output(StopWorkflowRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
