import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetOpsWorks20130218UpdateUserProfile =
  os.postXAmzTargetOpsWorks20130218UpdateUserProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
