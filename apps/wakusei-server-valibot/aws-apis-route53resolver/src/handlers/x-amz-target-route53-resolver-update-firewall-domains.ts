import { os } from '@orpc/server'
import {
  UpdateFirewallDomainsRequestSchema,
  UpdateFirewallDomainsResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverUpdateFirewallDomains = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.UpdateFirewallDomains',
    description: 'Updates the firewall domain list from an array of domain specifications. ',
    successDescription: 'Success',
  })
  .input(UpdateFirewallDomainsRequestSchema)
  .output(UpdateFirewallDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
