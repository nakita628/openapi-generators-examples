import { os } from '@orpc/server'
import { ListAssociatedFleetsRequestSchema, ListAssociatedFleetsResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceListAssociatedFleets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets',
    description: 'Retrieves the name of the fleet that is associated with the specified stack.',
    successDescription: 'Success',
  })
  .input(ListAssociatedFleetsRequestSchema)
  .output(ListAssociatedFleetsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
