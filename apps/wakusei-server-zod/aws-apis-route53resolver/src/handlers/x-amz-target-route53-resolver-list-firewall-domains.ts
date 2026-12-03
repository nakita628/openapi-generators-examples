import { os } from '@orpc/server'
import * as z from 'zod'
import { ListFirewallDomainsResponseSchema, ResourceIdSchema } from '../components'

export const postXAmzTargetRoute53ResolverListFirewallDomains = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListFirewallDomains',
    description:
      '<p>Retrieves the domains that you have defined for the specified firewall domain list. </p> <p>A single call might return only a partial list of the domains. For information, see <code>MaxResults</code>. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      FirewallDomainListId: z.intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the domain list whose domains you want to retrieve. ' }),
      ),
    }),
  )
  .output(ListFirewallDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
