import { os } from '@orpc/server'
import { ImportWorkspaceImageRequestSchema, ImportWorkspaceImageResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceImportWorkspaceImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.ImportWorkspaceImage',
    description:
      'Imports the specified Windows 10 Bring Your Own License (BYOL) image into Amazon WorkSpaces. The image must be an already licensed Amazon EC2 image that is in your Amazon Web Services account, and you must own the image. For more information about creating BYOL images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html"> Bring Your Own Windows Desktop Licenses</a>.',
    successDescription: 'Success',
  })
  .input(ImportWorkspaceImageRequestSchema)
  .output(ImportWorkspaceImageResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
