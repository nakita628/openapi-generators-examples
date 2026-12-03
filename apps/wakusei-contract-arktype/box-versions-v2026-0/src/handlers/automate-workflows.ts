import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAutomateWorkflows = os.getAutomateWorkflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAutomateWorkflowsWorkflowIdStart = os.postAutomateWorkflowsWorkflowIdStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
