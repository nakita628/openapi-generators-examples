import { os } from '@orpc/server'
import { DescribeFirewallRequestSchema, DescribeFirewallResponseSchema } from '../components'

export const postXAmzTargetNetworkFirewall20201112DescribeFirewall = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall',
    description: 'Returns the data objects for the specified firewall. ',
    successDescription: 'Success',
  })
  .input(DescribeFirewallRequestSchema)
  .output(DescribeFirewallResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
