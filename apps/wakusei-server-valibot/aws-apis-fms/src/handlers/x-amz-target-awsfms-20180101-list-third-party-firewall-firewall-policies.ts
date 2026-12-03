import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListThirdPartyFirewallFirewallPoliciesResponseSchema,
  ThirdPartyFirewallSchema,
} from '../components'

export const postXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPolicies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies',
    description:
      "Retrieves a list of all of the third-party firewall policies that are associated with the third-party firewall administrator's account.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ThirdPartyFirewall: v.intersect([
        ThirdPartyFirewallSchema,
        v.pipe(v.any(), v.description('The name of the third-party firewall vendor.')),
      ]),
    }),
  )
  .output(ListThirdPartyFirewallFirewallPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
