import { os } from '@orpc/server'
import {
  DescribeAccountPoliciesRequestSchema,
  DescribeAccountPoliciesResponseSchema,
} from '../components'

export const postXAmzTargetLogs20140328DescribeAccountPolicies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DescribeAccountPolicies',
    description: 'Returns a list of all CloudWatch Logs account policies in the account.',
    successDescription: 'Success',
  })
  .input(DescribeAccountPoliciesRequestSchema)
  .output(DescribeAccountPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
