import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTermination =
  os.postXAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTermination.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
