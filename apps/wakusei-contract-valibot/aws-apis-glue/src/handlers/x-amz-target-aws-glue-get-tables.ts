import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSGlueGetTables = os.postXAmzTargetAWSGlueGetTables.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
