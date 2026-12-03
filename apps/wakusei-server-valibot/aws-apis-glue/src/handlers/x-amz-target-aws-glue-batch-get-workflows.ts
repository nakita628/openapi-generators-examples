import { os } from '@orpc/server'
import { BatchGetWorkflowsRequestSchema, BatchGetWorkflowsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueBatchGetWorkflows = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.BatchGetWorkflows',
    description:
      'Returns a list of resource metadata for a given list of workflow names. After calling the <code>ListWorkflows</code> operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags.',
    successDescription: 'Success',
  })
  .input(BatchGetWorkflowsRequestSchema)
  .output(BatchGetWorkflowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
