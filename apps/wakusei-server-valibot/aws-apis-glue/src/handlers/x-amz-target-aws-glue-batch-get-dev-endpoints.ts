import { os } from '@orpc/server'
import {
  BatchGetDevEndpointsRequestSchema,
  BatchGetDevEndpointsResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueBatchGetDevEndpoints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.BatchGetDevEndpoints',
    description:
      'Returns a list of resource metadata for a given list of development endpoint names. After calling the <code>ListDevEndpoints</code> operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags.',
    successDescription: 'Success',
  })
  .input(BatchGetDevEndpointsRequestSchema)
  .output(BatchGetDevEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
