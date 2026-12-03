import { os } from '@orpc/server'
import { UpdateEnvironmentRequestSchema, UpdateEnvironmentResultSchema } from '../components'

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment',
    description: 'Changes the settings of an existing Cloud9 development environment.',
    successDescription: 'Success',
  })
  .input(UpdateEnvironmentRequestSchema)
  .output(UpdateEnvironmentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
