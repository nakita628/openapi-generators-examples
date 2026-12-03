import { os } from '@orpc/server'
import { StartWorkflowRunRequestSchema, StartWorkflowRunResponseSchema } from '../components'

export const postXAmzTargetAWSGlueStartWorkflowRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.StartWorkflowRun',
    description: 'Starts a new run of the specified workflow.',
    successDescription: 'Success',
  })
  .input(StartWorkflowRunRequestSchema)
  .output(StartWorkflowRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
