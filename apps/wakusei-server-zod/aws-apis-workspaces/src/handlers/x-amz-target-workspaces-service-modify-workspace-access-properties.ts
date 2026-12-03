import { os } from '@orpc/server'
import {
  ModifyWorkspaceAccessPropertiesRequestSchema,
  ModifyWorkspaceAccessPropertiesResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceModifyWorkspaceAccessProperties = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties',
    description:
      'Specifies which devices and operating systems users can use to access their WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html#control-device-access"> Control Device Access</a>.',
    successDescription: 'Success',
  })
  .input(ModifyWorkspaceAccessPropertiesRequestSchema)
  .output(ModifyWorkspaceAccessPropertiesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
