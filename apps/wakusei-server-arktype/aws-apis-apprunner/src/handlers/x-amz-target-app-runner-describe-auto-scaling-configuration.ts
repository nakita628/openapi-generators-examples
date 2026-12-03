import { os } from '@orpc/server'
import {
  DescribeAutoScalingConfigurationRequestSchema,
  DescribeAutoScalingConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAppRunnerDescribeAutoScalingConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration',
    description:
      'Return a full description of an App Runner automatic scaling configuration resource.',
    successDescription: 'Success',
  })
  .input(DescribeAutoScalingConfigurationRequestSchema)
  .output(DescribeAutoScalingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
