import { os } from '@orpc/server'
import {
  DeleteEnvironmentMembershipRequestSchema,
  DeleteEnvironmentMembershipResultSchema,
} from '../components'

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembership = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership',
    description: 'Deletes an environment member from a development environment.',
    successDescription: 'Success',
  })
  .input(DeleteEnvironmentMembershipRequestSchema)
  .output(DeleteEnvironmentMembershipResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
