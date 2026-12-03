import { os } from '@orpc/server'
import { CreateWorkspaceImageRequestSchema, CreateWorkspaceImageResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceCreateWorkspaceImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.CreateWorkspaceImage',
    description: 'Creates a new WorkSpace image from an existing WorkSpace.',
    successDescription: 'Success',
  })
  .input(CreateWorkspaceImageRequestSchema)
  .output(CreateWorkspaceImageResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
