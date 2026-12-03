import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSGlueGetSession = os.postXAmzTargetAWSGlueGetSession.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
