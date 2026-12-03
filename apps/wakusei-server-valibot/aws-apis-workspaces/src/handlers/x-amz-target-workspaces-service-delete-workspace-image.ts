import { os } from '@orpc/server'
import { DeleteWorkspaceImageRequestSchema, DeleteWorkspaceImageResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceDeleteWorkspaceImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage',
    description:
      'Deletes the specified image from your account. To delete an image, you must first delete any bundles that are associated with the image and unshare the image if it is shared with other accounts. ',
    successDescription: 'Success',
  })
  .input(DeleteWorkspaceImageRequestSchema)
  .output(DeleteWorkspaceImageResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
