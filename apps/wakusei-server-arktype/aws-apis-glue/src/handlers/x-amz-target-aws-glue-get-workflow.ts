import { os } from '@orpc/server'
import { GetWorkflowRequestSchema, GetWorkflowResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetWorkflow = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetWorkflow',
    description: 'Retrieves resource metadata for a workflow.',
    successDescription: 'Success',
  })
  .input(GetWorkflowRequestSchema)
  .output(GetWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
