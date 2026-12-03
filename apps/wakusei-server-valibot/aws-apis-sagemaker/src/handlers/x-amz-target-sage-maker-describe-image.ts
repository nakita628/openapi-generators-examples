import { os } from '@orpc/server'
import { DescribeImageRequestSchema, DescribeImageResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeImage',
    description: 'Describes a SageMaker image.',
    successDescription: 'Success',
  })
  .input(DescribeImageRequestSchema)
  .output(DescribeImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
