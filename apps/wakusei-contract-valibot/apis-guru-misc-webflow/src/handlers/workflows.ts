import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWorkflows = os.getWorkflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWorkflows = os.postWorkflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkflowsWorkflowId = os.getWorkflowsWorkflowId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWorkflowsWorkflowId = os.deleteWorkflowsWorkflowId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchWorkflowsWorkflowId = os.patchWorkflowsWorkflowId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkflowsWorkflowIdExecutions = os.getWorkflowsWorkflowIdExecutions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWorkflowsWorkflowIdExecutions = os.postWorkflowsWorkflowIdExecutions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWorkflowsWorkflowIdExecutionsExecutionId =
  os.getWorkflowsWorkflowIdExecutionsExecutionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWorkflowsWorkflowIdExecutionsExecutionId =
  os.deleteWorkflowsWorkflowIdExecutionsExecutionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchWorkflowsWorkflowIdExecutionsExecutionId =
  os.patchWorkflowsWorkflowIdExecutionsExecutionId.handler(async ({ input }) => { throw new Error('Not implemented') })
