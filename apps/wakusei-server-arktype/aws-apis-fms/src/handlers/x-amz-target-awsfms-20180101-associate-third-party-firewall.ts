import { os } from '@orpc/server'
import {
  AssociateThirdPartyFirewallRequestSchema,
  AssociateThirdPartyFirewallResponseSchema,
} from '../components'

export const postXAmzTargetAWSFMS20180101AssociateThirdPartyFirewall = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall',
    description:
      "Sets the Firewall Manager policy administrator as a tenant administrator of a third-party firewall service. A tenant is an instance of the third-party firewall service that's associated with your Amazon Web Services customer account.",
    successDescription: 'Success',
  })
  .input(AssociateThirdPartyFirewallRequestSchema)
  .output(AssociateThirdPartyFirewallResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
