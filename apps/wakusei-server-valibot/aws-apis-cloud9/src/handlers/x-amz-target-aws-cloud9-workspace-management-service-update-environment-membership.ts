import { os } from '@orpc/server'
import {
  UpdateEnvironmentMembershipRequestSchema,
  UpdateEnvironmentMembershipResultSchema,
} from '../components'

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembership = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership',
    description:
      'Changes the settings of an existing environment member for an Cloud9 development environment.',
    successDescription: 'Success',
  })
  .input(UpdateEnvironmentMembershipRequestSchema)
  .output(UpdateEnvironmentMembershipResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
