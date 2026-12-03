import { os } from '@orpc/server'
import {
  DescribeResourcePolicyRequestSchema,
  DescribeResourcePolicyResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112DescribeResourcePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy',
    description:
      'Retrieves a resource policy that you created in a <a>PutResourcePolicy</a> request. ',
    successDescription: 'Success',
  })
  .input(DescribeResourcePolicyRequestSchema)
  .output(DescribeResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
