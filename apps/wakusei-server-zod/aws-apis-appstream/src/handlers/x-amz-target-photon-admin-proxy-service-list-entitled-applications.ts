import { os } from '@orpc/server'
import {
  ListEntitledApplicationsRequestSchema,
  ListEntitledApplicationsResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceListEntitledApplications = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications',
    description: 'Retrieves a list of entitled applications.',
    successDescription: 'Success',
  })
  .input(ListEntitledApplicationsRequestSchema)
  .output(ListEntitledApplicationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
