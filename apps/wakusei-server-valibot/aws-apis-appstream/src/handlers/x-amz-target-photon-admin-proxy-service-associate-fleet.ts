import { os } from '@orpc/server'
import { AssociateFleetRequestSchema, AssociateFleetResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceAssociateFleet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.AssociateFleet',
    description: 'Associates the specified fleet with the specified stack.',
    successDescription: 'Success',
  })
  .input(AssociateFleetRequestSchema)
  .output(AssociateFleetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
