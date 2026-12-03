import { os } from '@orpc/server'
import {
  DescribeImageVersionRequestSchema,
  DescribeImageVersionResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeImageVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeImageVersion',
    description: 'Describes a version of a SageMaker image.',
    successDescription: 'Success',
  })
  .input(DescribeImageVersionRequestSchema)
  .output(DescribeImageVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
