import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChange =
  os.postXAmzTargetAwsProton20200720NotifyResourceDeploymentStatusChange.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
