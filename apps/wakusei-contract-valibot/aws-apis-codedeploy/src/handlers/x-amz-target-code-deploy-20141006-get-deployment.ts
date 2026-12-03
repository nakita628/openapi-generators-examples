import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetCodeDeploy20141006GetDeployment =
  os.postXAmzTargetCodeDeploy20141006GetDeployment.handler(async ({ input }) => { throw new Error('Not implemented') })
