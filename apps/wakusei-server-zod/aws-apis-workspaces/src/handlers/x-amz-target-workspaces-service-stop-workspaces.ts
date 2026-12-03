import { os } from '@orpc/server'
import { StopWorkspacesRequestSchema, StopWorkspacesResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceStopWorkspaces = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.StopWorkspaces',
    description:
      '<p> Stops the specified WorkSpaces.</p> <p>You cannot stop a WorkSpace unless it has a running mode of <code>AutoStop</code> and a state of <code>AVAILABLE</code>, <code>IMPAIRED</code>, <code>UNHEALTHY</code>, or <code>ERROR</code>.</p>',
    successDescription: 'Success',
  })
  .input(StopWorkspacesRequestSchema)
  .output(StopWorkspacesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
