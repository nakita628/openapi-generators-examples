import { os } from '@orpc/server'
import { DescribeGroupRequestSchema, DescribeGroupResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceDescribeGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DescribeGroup',
    description: 'Returns the data available for the group.',
    successDescription: 'Success',
  })
  .input(DescribeGroupRequestSchema)
  .output(DescribeGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
