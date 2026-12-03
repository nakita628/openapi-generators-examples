import { os } from '@orpc/server'
import { GetWorkflowRunRequestSchema, GetWorkflowRunResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetWorkflowRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetWorkflowRun',
    description: 'Retrieves the metadata for a given workflow run. ',
    successDescription: 'Success',
  })
  .input(GetWorkflowRunRequestSchema)
  .output(GetWorkflowRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
