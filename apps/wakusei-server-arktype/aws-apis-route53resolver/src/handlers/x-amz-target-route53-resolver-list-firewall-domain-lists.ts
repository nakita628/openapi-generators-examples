import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListFirewallDomainListsResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverListFirewallDomainLists = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListFirewallDomainLists',
    description:
      '<p>Retrieves the firewall domain lists that you have defined. For each firewall domain list, you can retrieve the domains that are defined for a list by calling <a>ListFirewallDomains</a>. </p> <p>A single call to this list operation might return only a partial list of the domain lists. For information, see <code>MaxResults</code>. </p>',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListFirewallDomainListsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
