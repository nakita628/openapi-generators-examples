import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetCodeDeploy20141006BatchGetDeployments =
  os.postXAmzTargetCodeDeploy20141006BatchGetDeployments.handler(async ({ input }) => { throw new Error('Not implemented') })
