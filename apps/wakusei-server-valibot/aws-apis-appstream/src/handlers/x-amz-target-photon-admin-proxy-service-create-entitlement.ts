import { os } from '@orpc/server'
import { CreateEntitlementRequestSchema, CreateEntitlementResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceCreateEntitlement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement',
    description:
      "Creates a new entitlement. Entitlements control access to specific applications within a stack, based on user attributes. Entitlements apply to SAML 2.0 federated user identities. Amazon AppStream 2.0 user pool and streaming URL users are entitled to all applications in a stack. Entitlements don't apply to the desktop stream view application, or to applications managed by a dynamic app provider using the Dynamic Application Framework.",
    successDescription: 'Success',
  })
  .input(CreateEntitlementRequestSchema)
  .output(CreateEntitlementResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
