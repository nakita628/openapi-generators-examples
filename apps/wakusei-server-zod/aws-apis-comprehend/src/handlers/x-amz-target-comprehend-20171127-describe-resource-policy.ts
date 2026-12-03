import { os } from '@orpc/server'
import {
  DescribeResourcePolicyRequestSchema,
  DescribeResourcePolicyResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DescribeResourcePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DescribeResourcePolicy',
    description:
      'Gets the details of a resource-based policy that is attached to a custom model, including the JSON body of the policy.',
    successDescription: 'Success',
  })
  .input(DescribeResourcePolicyRequestSchema)
  .output(DescribeResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
