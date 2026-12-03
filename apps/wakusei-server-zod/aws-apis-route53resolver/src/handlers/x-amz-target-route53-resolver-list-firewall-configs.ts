import { os } from '@orpc/server'
import * as z from 'zod'
import { ListFirewallConfigsResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverListFirewallConfigs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListFirewallConfigs',
    description:
      '<p>Retrieves the firewall configurations that you have defined. DNS Firewall uses the configurations to manage firewall behavior for your VPCs. </p> <p>A single call might return only a partial list of the configurations. For information, see <code>MaxResults</code>. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListFirewallConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
