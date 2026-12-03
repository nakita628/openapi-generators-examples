import { os } from '@orpc/server'
import { RebootWorkspacesRequestSchema, RebootWorkspacesResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceRebootWorkspaces = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.RebootWorkspaces',
    description:
      '<p>Reboots the specified WorkSpaces.</p> <p>You cannot reboot a WorkSpace unless its state is <code>AVAILABLE</code> or <code>UNHEALTHY</code>.</p> <p>This operation is asynchronous and returns before the WorkSpaces have rebooted.</p>',
    successDescription: 'Success',
  })
  .input(RebootWorkspacesRequestSchema)
  .output(RebootWorkspacesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
