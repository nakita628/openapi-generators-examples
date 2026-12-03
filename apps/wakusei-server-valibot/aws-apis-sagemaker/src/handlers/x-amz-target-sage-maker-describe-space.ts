import { os } from '@orpc/server'
import { DescribeSpaceRequestSchema, DescribeSpaceResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeSpace = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeSpace',
    description: 'Describes the space.',
    successDescription: 'Success',
  })
  .input(DescribeSpaceRequestSchema)
  .output(DescribeSpaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
