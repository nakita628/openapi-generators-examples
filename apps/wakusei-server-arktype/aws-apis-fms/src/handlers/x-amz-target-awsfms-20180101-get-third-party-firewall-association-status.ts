import { os } from '@orpc/server'
import {
  GetThirdPartyFirewallAssociationStatusRequestSchema,
  GetThirdPartyFirewallAssociationStatusResponseSchema,
} from '../components'

export const postXAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus',
    description:
      'The onboarding status of a Firewall Manager admin account to third-party firewall vendor tenant.',
    successDescription: 'Success',
  })
  .input(GetThirdPartyFirewallAssociationStatusRequestSchema)
  .output(GetThirdPartyFirewallAssociationStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
