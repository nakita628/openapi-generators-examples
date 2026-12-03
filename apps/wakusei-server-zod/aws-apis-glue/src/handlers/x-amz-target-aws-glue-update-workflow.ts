import { os } from '@orpc/server'
import { UpdateWorkflowRequestSchema, UpdateWorkflowResponseSchema } from '../components'

export const postXAmzTargetAWSGlueUpdateWorkflow = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateWorkflow',
    description: 'Updates an existing workflow.',
    successDescription: 'Success',
  })
  .input(UpdateWorkflowRequestSchema)
  .output(UpdateWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
