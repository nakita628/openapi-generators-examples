import { os } from '@orpc/server'
import {
  DescribeConnectClientAddInsRequestSchema,
  DescribeConnectClientAddInsResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceDescribeConnectClientAddIns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns',
    description: 'Retrieves a list of Amazon Connect client add-ins that have been created.',
    successDescription: 'Success',
  })
  .input(DescribeConnectClientAddInsRequestSchema)
  .output(DescribeConnectClientAddInsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
