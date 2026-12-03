import { os } from '@orpc/server'
import {
  DisassociateThirdPartyFirewallRequestSchema,
  DisassociateThirdPartyFirewallResponseSchema,
} from '../components'

export const postXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewall = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall',
    description:
      'Disassociates a Firewall Manager policy administrator from a third-party firewall tenant. When you call <code>DisassociateThirdPartyFirewall</code>, the third-party firewall vendor deletes all of the firewalls that are associated with the account.',
    successDescription: 'Success',
  })
  .input(DisassociateThirdPartyFirewallRequestSchema)
  .output(DisassociateThirdPartyFirewallResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
