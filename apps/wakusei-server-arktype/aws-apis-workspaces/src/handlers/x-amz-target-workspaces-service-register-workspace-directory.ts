import { os } from '@orpc/server'
import {
  RegisterWorkspaceDirectoryRequestSchema,
  RegisterWorkspaceDirectoryResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceRegisterWorkspaceDirectory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory',
    description:
      'Registers the specified directory. This operation is asynchronous and returns before the WorkSpace directory is registered. If this is the first time you are registering a directory, you will need to create the workspaces_DefaultRole role before you can register a directory. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspaces-access-control.html#create-default-role"> Creating the workspaces_DefaultRole Role</a>.',
    successDescription: 'Success',
  })
  .input(RegisterWorkspaceDirectoryRequestSchema)
  .output(RegisterWorkspaceDirectoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
