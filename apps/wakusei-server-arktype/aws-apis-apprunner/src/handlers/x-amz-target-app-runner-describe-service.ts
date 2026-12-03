import { os } from '@orpc/server'
import { DescribeServiceRequestSchema, DescribeServiceResponseSchema } from '../components'

export const postXAmzTargetAppRunnerDescribeService = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.DescribeService',
    description: 'Return a full description of an App Runner service.',
    successDescription: 'Success',
  })
  .input(DescribeServiceRequestSchema)
  .output(DescribeServiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
