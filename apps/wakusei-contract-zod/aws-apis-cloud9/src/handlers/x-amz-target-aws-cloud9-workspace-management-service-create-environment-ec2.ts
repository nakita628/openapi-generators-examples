import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2 =
  os.postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
