import { os } from '@orpc/server'
import * as z from 'zod'
import { ListFirewallRuleGroupsResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverListFirewallRuleGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups',
    description:
      '<p>Retrieves the minimal high-level information for the rule groups that you have defined. </p> <p>A single call might return only a partial list of the rule groups. For information, see <code>MaxResults</code>. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListFirewallRuleGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
