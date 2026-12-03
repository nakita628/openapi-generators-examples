import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatus =
  os.postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentStatus.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
