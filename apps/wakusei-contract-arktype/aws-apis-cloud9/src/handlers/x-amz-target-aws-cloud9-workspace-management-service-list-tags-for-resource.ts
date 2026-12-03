import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResource =
  os.postXAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResource.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
