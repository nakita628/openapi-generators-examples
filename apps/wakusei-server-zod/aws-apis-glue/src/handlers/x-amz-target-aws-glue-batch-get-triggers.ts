import { os } from '@orpc/server'
import { BatchGetTriggersRequestSchema, BatchGetTriggersResponseSchema } from '../components'

export const postXAmzTargetAWSGlueBatchGetTriggers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.BatchGetTriggers',
    description:
      'Returns a list of resource metadata for a given list of trigger names. After calling the <code>ListTriggers</code> operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags.',
    successDescription: 'Success',
  })
  .input(BatchGetTriggersRequestSchema)
  .output(BatchGetTriggersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
