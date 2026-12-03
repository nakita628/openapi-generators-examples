import { os } from '@orpc/server'
import {
  AssociateApplicationFleetRequestSchema,
  AssociateApplicationFleetResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceAssociateApplicationFleet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet',
    description:
      'Associates the specified application with the specified fleet. This is only supported for Elastic fleets.',
    successDescription: 'Success',
  })
  .input(AssociateApplicationFleetRequestSchema)
  .output(AssociateApplicationFleetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
