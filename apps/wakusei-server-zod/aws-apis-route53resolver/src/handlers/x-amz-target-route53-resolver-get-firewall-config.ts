import { os } from '@orpc/server'
import { GetFirewallConfigRequestSchema, GetFirewallConfigResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverGetFirewallConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.GetFirewallConfig',
    description:
      'Retrieves the configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). ',
    successDescription: 'Success',
  })
  .input(GetFirewallConfigRequestSchema)
  .output(GetFirewallConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
