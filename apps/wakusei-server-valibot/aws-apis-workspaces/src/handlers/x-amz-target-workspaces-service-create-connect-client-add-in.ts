import { os } from '@orpc/server'
import {
  CreateConnectClientAddInRequestSchema,
  CreateConnectClientAddInResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceCreateConnectClientAddIn = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn',
    description:
      '<p>Creates a client-add-in for Amazon Connect within a directory. You can create only one Amazon Connect client add-in within a directory.</p> <p>This client add-in allows WorkSpaces users to seamlessly connect to Amazon Connect.</p>',
    successDescription: 'Success',
  })
  .input(CreateConnectClientAddInRequestSchema)
  .output(CreateConnectClientAddInResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
