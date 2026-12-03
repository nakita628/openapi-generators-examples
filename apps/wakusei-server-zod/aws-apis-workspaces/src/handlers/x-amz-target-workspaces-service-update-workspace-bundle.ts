import { os } from '@orpc/server'
import {
  UpdateWorkspaceBundleRequestSchema,
  UpdateWorkspaceBundleResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceUpdateWorkspaceBundle = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle',
    description:
      "<p>Updates a WorkSpace bundle with a new image. For more information about updating WorkSpace bundles, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/update-custom-bundle.html\"> Update a Custom WorkSpaces Bundle</a>.</p> <important> <p>Existing WorkSpaces aren't automatically updated when you update the bundle that they're based on. To update existing WorkSpaces that are based on a bundle that you've updated, you must either rebuild the WorkSpaces or delete and recreate them.</p> </important>",
    successDescription: 'Success',
  })
  .input(UpdateWorkspaceBundleRequestSchema)
  .output(UpdateWorkspaceBundleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
