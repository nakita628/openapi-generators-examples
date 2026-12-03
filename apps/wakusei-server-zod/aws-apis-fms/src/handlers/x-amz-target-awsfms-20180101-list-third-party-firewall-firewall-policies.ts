import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ThirdPartyFirewall: z.intersection(
        ThirdPartyFirewallSchema,
        z.any().meta({ description: 'The name of the third-party firewall vendor.' }),
      ),
    }),
  )
  .output(ListThirdPartyFirewallFirewallPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
