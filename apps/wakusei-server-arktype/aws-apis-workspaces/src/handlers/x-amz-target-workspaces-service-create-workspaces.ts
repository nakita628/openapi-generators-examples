import { os } from '@orpc/server'
import { CreateWorkspacesRequestSchema, CreateWorkspacesResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceCreateWorkspaces = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.CreateWorkspaces',
    description:
      '<p>Creates one or more WorkSpaces.</p> <p>This operation is asynchronous and returns before the WorkSpaces are created.</p> <note> <p>The <code>MANUAL</code> running mode value is only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use this value. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
    successDescription: 'Success',
  })
  .input(CreateWorkspacesRequestSchema)
  .output(CreateWorkspacesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
