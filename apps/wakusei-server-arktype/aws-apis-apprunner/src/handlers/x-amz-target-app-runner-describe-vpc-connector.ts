import { os } from '@orpc/server'
import {
  DescribeVpcConnectorRequestSchema,
  DescribeVpcConnectorResponseSchema,
} from '../components'

export const postXAmzTargetAppRunnerDescribeVpcConnector = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.DescribeVpcConnector',
    description: 'Return a description of an App Runner VPC connector resource.',
    successDescription: 'Success',
  })
  .input(DescribeVpcConnectorRequestSchema)
  .output(DescribeVpcConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
