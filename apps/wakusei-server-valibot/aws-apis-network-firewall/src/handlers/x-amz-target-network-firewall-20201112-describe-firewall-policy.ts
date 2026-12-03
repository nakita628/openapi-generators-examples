import { os } from '@orpc/server'
import {
  DescribeFirewallPolicyRequestSchema,
  DescribeFirewallPolicyResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112DescribeFirewallPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy',
    description: 'Returns the data objects for the specified firewall policy. ',
    successDescription: 'Success',
  })
  .input(DescribeFirewallPolicyRequestSchema)
  .output(DescribeFirewallPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
