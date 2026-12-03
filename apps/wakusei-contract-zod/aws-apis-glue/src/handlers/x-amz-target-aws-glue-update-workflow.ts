import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSGlueUpdateWorkflow = os.postXAmzTargetAWSGlueUpdateWorkflow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
