import { os } from '@orpc/server'
import { DescribeActionRequestSchema, DescribeActionResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeAction',
    description: 'Describes an action.',
    successDescription: 'Success',
  })
  .input(DescribeActionRequestSchema)
  .output(DescribeActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
