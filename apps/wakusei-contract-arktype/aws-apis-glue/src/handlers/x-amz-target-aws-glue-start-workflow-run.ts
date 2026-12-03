import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSGlueStartWorkflowRun =
  os.postXAmzTargetAWSGlueStartWorkflowRun.handler(async ({ input }) => { throw new Error('Not implemented') })
