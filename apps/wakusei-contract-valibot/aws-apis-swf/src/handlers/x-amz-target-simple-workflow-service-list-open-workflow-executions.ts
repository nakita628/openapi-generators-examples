import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutions =
  os.postXAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutions.handler(async ({ input }) => { throw new Error('Not implemented') })
