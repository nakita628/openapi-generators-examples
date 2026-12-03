import { os } from '@orpc/server'
import { ListAssociatedStacksRequestSchema, ListAssociatedStacksResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceListAssociatedStacks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks',
    description: 'Retrieves the name of the stack with which the specified fleet is associated.',
    successDescription: 'Success',
  })
  .input(ListAssociatedStacksRequestSchema)
  .output(ListAssociatedStacksResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
