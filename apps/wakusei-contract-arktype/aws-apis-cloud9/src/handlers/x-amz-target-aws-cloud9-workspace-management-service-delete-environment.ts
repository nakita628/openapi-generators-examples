import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironment =
  os.postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironment.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
