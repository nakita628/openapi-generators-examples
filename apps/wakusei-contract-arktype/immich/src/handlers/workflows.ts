import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWorkflows = os.getWorkflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWorkflows = os.postWorkflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkflowsTriggers = os.getWorkflowsTriggers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkflowsId = os.getWorkflowsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWorkflowsId = os.putWorkflowsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWorkflowsId = os.deleteWorkflowsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkflowsIdLogs = os.getWorkflowsIdLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkflowsIdShare = os.getWorkflowsIdShare.handler(async ({ input }) => { throw new Error('Not implemented') })
