import { os } from '@orpc/server'
import { DescribeFilterRequestSchema, DescribeFilterResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeDescribeFilter = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DescribeFilter',
    description: "Describes a filter's properties.",
    successDescription: 'Success',
  })
  .input(DescribeFilterRequestSchema)
  .output(DescribeFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
