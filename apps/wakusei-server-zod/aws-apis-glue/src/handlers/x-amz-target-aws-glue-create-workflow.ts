import { os } from '@orpc/server'
import { CreateWorkflowRequestSchema, CreateWorkflowResponseSchema } from '../components'

export const postXAmzTargetAWSGlueCreateWorkflow = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateWorkflow',
    description: 'Creates a new workflow.',
    successDescription: 'Success',
  })
  .input(CreateWorkflowRequestSchema)
  .output(CreateWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
