import { os } from '@orpc/server'
import { DeleteWorkflowRequestSchema, DeleteWorkflowResponseSchema } from '../components'

export const postXAmzTargetAWSGlueDeleteWorkflow = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteWorkflow',
    description: 'Deletes a workflow.',
    successDescription: 'Success',
  })
  .input(DeleteWorkflowRequestSchema)
  .output(DeleteWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
