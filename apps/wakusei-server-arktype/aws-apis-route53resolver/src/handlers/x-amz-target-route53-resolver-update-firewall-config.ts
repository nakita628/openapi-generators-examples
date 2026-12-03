import { os } from '@orpc/server'
import {
  UpdateFirewallConfigRequestSchema,
  UpdateFirewallConfigResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverUpdateFirewallConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.UpdateFirewallConfig',
    description:
      'Updates the configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). ',
    successDescription: 'Success',
  })
  .input(UpdateFirewallConfigRequestSchema)
  .output(UpdateFirewallConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
