import { os } from '@orpc/server'
import {
  DeleteConnectClientAddInRequestSchema,
  DeleteConnectClientAddInResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceDeleteConnectClientAddIn = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn',
    description:
      'Deletes a client-add-in for Amazon Connect that is configured within a directory.',
    successDescription: 'Success',
  })
  .input(DeleteConnectClientAddInRequestSchema)
  .output(DeleteConnectClientAddInResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
