import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWorkflows = os.getWorkflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWorkflowsImport = os.postWorkflowsImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkflowsMetricsJson = os.getWorkflowsMetricsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkflowsTasks = os.getWorkflowsTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWorkflowsTasksBatchUpdate = os.putWorkflowsTasksBatchUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWorkflowsTasksTaskId = os.getWorkflowsTasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWorkflowsTasksTaskIdRerun = os.postWorkflowsTasksTaskIdRerun.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWorkflowsWorkflowId = os.getWorkflowsWorkflowId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWorkflowsWorkflowId = os.deleteWorkflowsWorkflowId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchWorkflowsWorkflowId = os.patchWorkflowsWorkflowId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkflowsWorkflowIdExport = os.getWorkflowsWorkflowIdExport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWorkflowsWorkflowIdRun = os.postWorkflowsWorkflowIdRun.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
