import { os } from '@orpc/server'
import { AssociateIpGroupsRequestSchema, AssociateIpGroupsResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceAssociateIpGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.AssociateIpGroups',
    description: 'Associates the specified IP access control group with the specified directory.',
    successDescription: 'Success',
  })
  .input(AssociateIpGroupsRequestSchema)
  .output(AssociateIpGroupsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
