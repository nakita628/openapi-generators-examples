import { os } from '@orpc/server'
import { DescribeContextRequestSchema, DescribeContextResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeContext = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeContext',
    description: 'Describes a context.',
    successDescription: 'Success',
  })
  .input(DescribeContextRequestSchema)
  .output(DescribeContextResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
