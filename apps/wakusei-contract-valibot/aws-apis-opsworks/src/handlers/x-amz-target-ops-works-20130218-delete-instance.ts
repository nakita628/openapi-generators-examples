import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetOpsWorks20130218DeleteInstance =
  os.postXAmzTargetOpsWorks20130218DeleteInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
