import { os } from '@orpc/server'
import {
  ModifySelfservicePermissionsRequestSchema,
  ModifySelfservicePermissionsResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceModifySelfservicePermissions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions',
    description:
      'Modifies the self-service WorkSpace management capabilities for your users. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/enable-user-self-service-workspace-management.html">Enable Self-Service WorkSpace Management Capabilities for Your Users</a>.',
    successDescription: 'Success',
  })
  .input(ModifySelfservicePermissionsRequestSchema)
  .output(ModifySelfservicePermissionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
