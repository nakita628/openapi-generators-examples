import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembership =
  os.postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembership.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
