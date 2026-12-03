import { os } from '@orpc/server'
import {
  DescribeWorkspacesConnectionStatusRequestSchema,
  DescribeWorkspacesConnectionStatusResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus',
    description: 'Describes the connection status of the specified WorkSpaces.',
    successDescription: 'Success',
  })
  .input(DescribeWorkspacesConnectionStatusRequestSchema)
  .output(DescribeWorkspacesConnectionStatusResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
