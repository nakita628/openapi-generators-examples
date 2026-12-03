import { os } from '@orpc/server'
import {
  DeleteFirewallRuleGroupRequestSchema,
  DeleteFirewallRuleGroupResponseSchema,
} from '../components'

export const postXAmzTargetRoute53ResolverDeleteFirewallRuleGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup',
    description: 'Deletes the specified firewall rule group. ',
    successDescription: 'Success',
  })
  .input(DeleteFirewallRuleGroupRequestSchema)
  .output(DeleteFirewallRuleGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
