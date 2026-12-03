import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postWorkflowIdApproveApprovalRequestId =
  os.postWorkflowIdApproveApprovalRequestId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWorkflowIdCancel = os.postWorkflowIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkflowIdJob = os.getWorkflowIdJob.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWorkflowIdRerun = os.postWorkflowIdRerun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkflowId = os.getWorkflowId.handler(async ({ input }) => { throw new Error('Not implemented') })
