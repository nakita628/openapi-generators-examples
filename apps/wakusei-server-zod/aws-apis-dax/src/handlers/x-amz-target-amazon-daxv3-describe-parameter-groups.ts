import { os } from '@orpc/server'
import {
  DescribeParameterGroupsRequestSchema,
  DescribeParameterGroupsResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDAXV3DescribeParameterGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups',
    description:
      'Returns a list of parameter group descriptions. If a parameter group name is specified, the list will contain only the descriptions for that group.',
    successDescription: 'Success',
  })
  .input(DescribeParameterGroupsRequestSchema)
  .output(DescribeParameterGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
