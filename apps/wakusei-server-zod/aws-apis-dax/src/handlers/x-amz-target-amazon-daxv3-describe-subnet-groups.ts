import { os } from '@orpc/server'
import {
  DescribeSubnetGroupsRequestSchema,
  DescribeSubnetGroupsResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDAXV3DescribeSubnetGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups',
    description:
      'Returns a list of subnet group descriptions. If a subnet group name is specified, the list will contain only the description of that group.',
    successDescription: 'Success',
  })
  .input(DescribeSubnetGroupsRequestSchema)
  .output(DescribeSubnetGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
