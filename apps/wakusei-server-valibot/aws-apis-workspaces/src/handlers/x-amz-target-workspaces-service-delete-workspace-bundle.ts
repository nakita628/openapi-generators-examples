import { os } from '@orpc/server'
import {
  DeleteWorkspaceBundleRequestSchema,
  DeleteWorkspaceBundleResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceDeleteWorkspaceBundle = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle',
    description:
      'Deletes the specified WorkSpace bundle. For more information about deleting WorkSpace bundles, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/delete_bundle.html"> Delete a Custom WorkSpaces Bundle or Image</a>.',
    successDescription: 'Success',
  })
  .input(DeleteWorkspaceBundleRequestSchema)
  .output(DeleteWorkspaceBundleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
