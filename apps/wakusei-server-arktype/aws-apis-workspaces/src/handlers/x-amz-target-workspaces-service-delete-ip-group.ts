import { os } from '@orpc/server'
import { DeleteIpGroupRequestSchema, DeleteIpGroupResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceDeleteIpGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DeleteIpGroup',
    description:
      '<p>Deletes the specified IP access control group.</p> <p>You cannot delete an IP access control group that is associated with a directory.</p>',
    successDescription: 'Success',
  })
  .input(DeleteIpGroupRequestSchema)
  .output(DeleteIpGroupResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
