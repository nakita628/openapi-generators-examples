import { os } from '@orpc/server'
import {
  DescribeEntityAggregatesRequestSchema,
  DescribeEntityAggregatesResponseSchema,
} from '../components'

export const postXAmzTargetAWSHealth20160804DescribeEntityAggregates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHealth_20160804.DescribeEntityAggregates',
    description:
      'Returns the number of entities that are affected by each of the specified events.',
    successDescription: 'Success',
  })
  .input(DescribeEntityAggregatesRequestSchema)
  .output(DescribeEntityAggregatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
