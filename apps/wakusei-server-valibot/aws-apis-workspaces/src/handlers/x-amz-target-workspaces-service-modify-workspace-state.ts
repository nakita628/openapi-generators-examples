import { os } from '@orpc/server'
import { ModifyWorkspaceStateRequestSchema, ModifyWorkspaceStateResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceModifyWorkspaceState = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceState',
    description:
      '<p>Sets the state of the specified WorkSpace.</p> <p>To maintain a WorkSpace without being interrupted, set the WorkSpace state to <code>ADMIN_MAINTENANCE</code>. WorkSpaces in this state do not respond to requests to reboot, stop, start, rebuild, or restore. An AutoStop WorkSpace in this state is not stopped. Users cannot log into a WorkSpace in the <code>ADMIN_MAINTENANCE</code> state.</p>',
    successDescription: 'Success',
  })
  .input(ModifyWorkspaceStateRequestSchema)
  .output(ModifyWorkspaceStateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
