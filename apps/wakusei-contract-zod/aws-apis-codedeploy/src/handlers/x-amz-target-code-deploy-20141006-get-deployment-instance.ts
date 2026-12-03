import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetCodeDeploy20141006GetDeploymentInstance =
  os.postXAmzTargetCodeDeploy20141006GetDeploymentInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
