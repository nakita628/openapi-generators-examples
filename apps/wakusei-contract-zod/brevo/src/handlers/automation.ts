import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAutomationCatalog = os.getAutomationCatalog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAutomationCatalogTypeSchema = os.getAutomationCatalogTypeSchema.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAutomationWorkflows = os.getAutomationWorkflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAutomationWorkflows = os.postAutomationWorkflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAutomationWorkflowsValidate = os.postAutomationWorkflowsValidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAutomationWorkflowsWorkflowId = os.getAutomationWorkflowsWorkflowId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAutomationWorkflowsWorkflowId = os.putAutomationWorkflowsWorkflowId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAutomationWorkflowsWorkflowIdMetrics =
  os.getAutomationWorkflowsWorkflowIdMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAutomationWorkflowsWorkflowIdStatus =
  os.putAutomationWorkflowsWorkflowIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
