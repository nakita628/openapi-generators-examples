import { os } from '@orpc/server'
import { StartWorkspacesRequestSchema, StartWorkspacesResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceStartWorkspaces = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.StartWorkspaces',
    description:
      '<p>Starts the specified WorkSpaces.</p> <p>You cannot start a WorkSpace unless it has a running mode of <code>AutoStop</code> and a state of <code>STOPPED</code>.</p>',
    successDescription: 'Success',
  })
  .input(StartWorkspacesRequestSchema)
  .output(StartWorkspacesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
