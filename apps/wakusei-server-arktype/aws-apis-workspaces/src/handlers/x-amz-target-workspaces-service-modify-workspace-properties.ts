import { os } from '@orpc/server'
import {
  ModifyWorkspacePropertiesRequestSchema,
  ModifyWorkspacePropertiesResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceModifyWorkspaceProperties = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties',
    description:
      '<p>Modifies the specified WorkSpace properties. For important information about how to modify the size of the root and user volumes, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html"> Modify a WorkSpace</a>. </p> <note> <p>The <code>MANUAL</code> running mode value is only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use this value. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
    successDescription: 'Success',
  })
  .input(ModifyWorkspacePropertiesRequestSchema)
  .output(ModifyWorkspacePropertiesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
