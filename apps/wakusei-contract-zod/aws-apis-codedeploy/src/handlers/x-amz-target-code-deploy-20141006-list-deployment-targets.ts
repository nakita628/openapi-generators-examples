import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetCodeDeploy20141006ListDeploymentTargets =
  os.postXAmzTargetCodeDeploy20141006ListDeploymentTargets.handler(async ({ input }) => { throw new Error('Not implemented') })
