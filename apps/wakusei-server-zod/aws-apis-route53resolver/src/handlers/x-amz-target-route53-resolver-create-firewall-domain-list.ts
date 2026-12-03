import { os } from '@orpc/server'
import {
  CreateFirewallDomainListRequestSchema,
  CreateFirewallDomainListResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverCreateFirewallDomainList = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.CreateFirewallDomainList',
    description:
      'Creates an empty firewall domain list for use in DNS Firewall rules. You can populate the domains for the new list with a file, using <a>ImportFirewallDomains</a>, or with domain strings, using <a>UpdateFirewallDomains</a>. ',
    successDescription: 'Success',
  })
  .input(CreateFirewallDomainListRequestSchema)
  .output(CreateFirewallDomainListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
