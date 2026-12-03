import { os } from '@orpc/server'
import {
  DisassociateApplicationFromEntitlementRequestSchema,
  DisassociateApplicationFromEntitlementResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement',
    description: 'Deletes the specified application from the specified entitlement.',
    successDescription: 'Success',
  })
  .input(DisassociateApplicationFromEntitlementRequestSchema)
  .output(DisassociateApplicationFromEntitlementResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
