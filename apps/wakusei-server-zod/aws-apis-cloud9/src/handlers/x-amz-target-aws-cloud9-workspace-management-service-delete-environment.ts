import { os } from '@orpc/server'
import { DeleteEnvironmentRequestSchema, DeleteEnvironmentResultSchema } from '../components'

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment',
    description:
      'Deletes an Cloud9 development environment. If an Amazon EC2 instance is connected to the environment, also terminates the instance.',
    successDescription: 'Success',
  })
  .input(DeleteEnvironmentRequestSchema)
  .output(DeleteEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
