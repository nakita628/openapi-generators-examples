import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetOpsWorks20130218DeregisterVolume =
  os.postXAmzTargetOpsWorks20130218DeregisterVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
