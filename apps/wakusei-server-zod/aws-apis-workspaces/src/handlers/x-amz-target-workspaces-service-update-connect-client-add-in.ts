import { os } from '@orpc/server'
import {
  UpdateConnectClientAddInRequestSchema,
  UpdateConnectClientAddInResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceUpdateConnectClientAddIn = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn',
    description:
      'Updates a Amazon Connect client add-in. Use this action to update the name and endpoint URL of a Amazon Connect client add-in.',
    successDescription: 'Success',
  })
  .input(UpdateConnectClientAddInRequestSchema)
  .output(UpdateConnectClientAddInResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
