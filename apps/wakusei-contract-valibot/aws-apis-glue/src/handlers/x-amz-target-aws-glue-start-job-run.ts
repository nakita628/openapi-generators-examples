import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSGlueStartJobRun = os.postXAmzTargetAWSGlueStartJobRun.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
