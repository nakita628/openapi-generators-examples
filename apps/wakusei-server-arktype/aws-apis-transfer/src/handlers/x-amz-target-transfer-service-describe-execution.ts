import { os } from '@orpc/server'
import { DescribeExecutionRequestSchema, DescribeExecutionResponseSchema } from '../components'

export const postXAmzTargetTransferServiceDescribeExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DescribeExecution',
    description:
      'You can use <code>DescribeExecution</code> to check the details of the execution of the specified workflow.',
    successDescription: 'Success',
  })
  .input(DescribeExecutionRequestSchema)
  .output(DescribeExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
