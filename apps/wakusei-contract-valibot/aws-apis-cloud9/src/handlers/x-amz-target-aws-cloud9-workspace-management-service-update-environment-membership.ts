import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembership =
  os.postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembership.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
