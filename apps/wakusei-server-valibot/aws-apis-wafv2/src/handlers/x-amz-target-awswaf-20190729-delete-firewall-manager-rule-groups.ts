import { os } from '@orpc/server'
import {
  DeleteFirewallManagerRuleGroupsRequestSchema,
  DeleteFirewallManagerRuleGroupsResponseSchema,
} from '../components'

export const postXAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups',
    description:
      '<p>Deletes all rule groups that are managed by Firewall Manager for the specified web ACL. </p> <p>You can only use this if <code>ManagedByFirewallManager</code> is false in the specified <a>WebACL</a>. </p>',
    successDescription: 'Success',
  })
  .input(DeleteFirewallManagerRuleGroupsRequestSchema)
  .output(DeleteFirewallManagerRuleGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
