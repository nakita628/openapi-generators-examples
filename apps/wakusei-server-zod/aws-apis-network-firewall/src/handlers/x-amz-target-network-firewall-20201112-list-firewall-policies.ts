import { os } from '@orpc/server'
import * as z from 'zod'
import { ListFirewallPoliciesResponseSchema } from '../components'

export const postXAmzTargetNetworkFirewall20201112ListFirewallPolicies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies',
    description:
      'Retrieves the metadata for the firewall policies that you have defined. Depending on your setting for max results and the number of firewall policies, a single call might not return the full list. ',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListFirewallPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
