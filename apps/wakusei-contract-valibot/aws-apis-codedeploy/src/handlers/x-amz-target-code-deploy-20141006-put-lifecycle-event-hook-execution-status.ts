import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetCodeDeploy20141006PutLifecycleEventHookExecutionStatus =
  os.postXAmzTargetCodeDeploy20141006PutLifecycleEventHookExecutionStatus.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
