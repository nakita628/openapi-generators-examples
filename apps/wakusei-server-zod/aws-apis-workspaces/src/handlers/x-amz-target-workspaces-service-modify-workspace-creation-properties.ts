import { os } from '@orpc/server'
import {
  ModifyWorkspaceCreationPropertiesRequestSchema,
  ModifyWorkspaceCreationPropertiesResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceModifyWorkspaceCreationProperties = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties',
    description: 'Modify the default properties used to create WorkSpaces.',
    successDescription: 'Success',
  })
  .input(ModifyWorkspaceCreationPropertiesRequestSchema)
  .output(ModifyWorkspaceCreationPropertiesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
