import { os } from '@orpc/server'
import { DeleteIndexRequestSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceDeleteIndex = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.DeleteIndex',
    description:
      'Deletes an existing Amazon Kendra index. An exception is not thrown if the index is already being deleted. While the index is being deleted, the <code>Status</code> field returned by a call to the <code>DescribeIndex</code> API is set to <code>DELETING</code>.',
    successDescription: 'Success',
  })
  .input(DeleteIndexRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
