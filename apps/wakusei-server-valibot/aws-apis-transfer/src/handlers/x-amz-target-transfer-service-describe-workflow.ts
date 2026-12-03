import { os } from '@orpc/server'
import { DescribeWorkflowRequestSchema, DescribeWorkflowResponseSchema } from '../components'

export const postXAmzTargetTransferServiceDescribeWorkflow = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DescribeWorkflow',
    description: 'Describes the specified workflow.',
    successDescription: 'Success',
  })
  .input(DescribeWorkflowRequestSchema)
  .output(DescribeWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
