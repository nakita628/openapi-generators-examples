import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMemberships =
  os.postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMemberships.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
