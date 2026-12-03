import { os } from '@orpc/server'
import {
  CreateWorkspaceBundleRequestSchema,
  CreateWorkspaceBundleResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceCreateWorkspaceBundle = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle',
    description:
      'Creates the specified WorkSpace bundle. For more information about creating WorkSpace bundles, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/create-custom-bundle.html"> Create a Custom WorkSpaces Image and Bundle</a>.',
    successDescription: 'Success',
  })
  .input(CreateWorkspaceBundleRequestSchema)
  .output(CreateWorkspaceBundleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
