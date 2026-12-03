import { os } from '@orpc/server'
import {
  DescribeResourcePoliciesRequestSchema,
  DescribeResourcePoliciesResponseSchema,
} from '../components'

export const postXAmzTargetLogs20140328DescribeResourcePolicies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DescribeResourcePolicies',
    description: 'Lists the resource policies in this account.',
    successDescription: 'Success',
  })
  .input(DescribeResourcePoliciesRequestSchema)
  .output(DescribeResourcePoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
