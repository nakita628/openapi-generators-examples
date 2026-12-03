import { os } from '@orpc/server'
import { RebuildWorkspacesRequestSchema, RebuildWorkspacesResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceRebuildWorkspaces = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.RebuildWorkspaces',
    description:
      '<p>Rebuilds the specified WorkSpace.</p> <p>You cannot rebuild a WorkSpace unless its state is <code>AVAILABLE</code>, <code>ERROR</code>, <code>UNHEALTHY</code>, <code>STOPPED</code>, or <code>REBOOTING</code>.</p> <p>Rebuilding a WorkSpace is a potentially destructive action that can result in the loss of data. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/reset-workspace.html">Rebuild a WorkSpace</a>.</p> <p>This operation is asynchronous and returns before the WorkSpaces have been completely rebuilt.</p>',
    successDescription: 'Success',
  })
  .input(RebuildWorkspacesRequestSchema)
  .output(RebuildWorkspacesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
