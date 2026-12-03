import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWorkflows = os.getWorkflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWorkflows = os.postWorkflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWorkflowsSet = os.postWorkflowsSet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWorkflowsWorkflow = os.putWorkflowsWorkflow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWorkflowsWorkflow = os.deleteWorkflowsWorkflow.handler(async ({ input }) => { throw new Error('Not implemented') })
