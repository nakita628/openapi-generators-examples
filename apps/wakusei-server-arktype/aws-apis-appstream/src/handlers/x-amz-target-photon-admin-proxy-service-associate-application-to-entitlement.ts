import { os } from '@orpc/server'
import {
  AssociateApplicationToEntitlementRequestSchema,
  AssociateApplicationToEntitlementResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement',
    description: 'Associates an application to entitle.',
    successDescription: 'Success',
  })
  .input(AssociateApplicationToEntitlementRequestSchema)
  .output(AssociateApplicationToEntitlementResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
