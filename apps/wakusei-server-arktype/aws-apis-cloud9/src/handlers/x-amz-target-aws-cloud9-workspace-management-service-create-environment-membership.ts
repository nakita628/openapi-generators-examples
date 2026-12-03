import { os } from '@orpc/server'
import {
  CreateEnvironmentMembershipRequestSchema,
  CreateEnvironmentMembershipResultSchema,
} from '../components'

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembership = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership',
    description: 'Adds an environment member to an Cloud9 development environment.',
    successDescription: 'Success',
  })
  .input(CreateEnvironmentMembershipRequestSchema)
  .output(CreateEnvironmentMembershipResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
