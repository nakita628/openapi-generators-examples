import { os } from '@orpc/server'
import { DeleteEntitlementRequestSchema, DeleteEntitlementResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDeleteEntitlement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement',
    description: 'Deletes the specified entitlement.',
    successDescription: 'Success',
  })
  .input(DeleteEntitlementRequestSchema)
  .output(DeleteEntitlementResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
