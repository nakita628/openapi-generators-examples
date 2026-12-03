import { os } from '@orpc/server'
import { UpdateEntitlementRequestSchema, UpdateEntitlementResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceUpdateEntitlement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement',
    description: 'Updates the specified entitlement.',
    successDescription: 'Success',
  })
  .input(UpdateEntitlementRequestSchema)
  .output(UpdateEntitlementResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
