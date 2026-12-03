import { os } from '@orpc/server'
import {
  DescribeObservabilityConfigurationRequestSchema,
  DescribeObservabilityConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAppRunnerDescribeObservabilityConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration',
    description: 'Return a full description of an App Runner observability configuration resource.',
    successDescription: 'Success',
  })
  .input(DescribeObservabilityConfigurationRequestSchema)
  .output(DescribeObservabilityConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
