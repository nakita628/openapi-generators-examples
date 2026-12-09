import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV2TriggerWorkflowUrl = os.postV2TriggerWorkflowUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2BatchTrigger = os.postV2BatchTrigger.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2WorkflowsRunsWorkflowRunId = os.deleteV2WorkflowsRunsWorkflowRunId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2WorkflowsRuns = os.deleteV2WorkflowsRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2MessagesMessageIdRetry = os.postV2MessagesMessageIdRetry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2WorkflowsBulkActions = os.getV2WorkflowsBulkActions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2WorkflowsBulkActionsActionId = os.getV2WorkflowsBulkActionsActionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2WorkflowsLogs = os.getV2WorkflowsLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2WorkflowsDlq = os.getV2WorkflowsDlq.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2WorkflowsDlq = os.deleteV2WorkflowsDlq.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2WorkflowsDlqBulk = os.deleteV2WorkflowsDlqBulk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2WorkflowsDlqResumeBulk = os.postV2WorkflowsDlqResumeBulk.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2WorkflowsDlqRestartBulk = os.postV2WorkflowsDlqRestartBulk.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2WorkflowsDlqMulti = os.deleteV2WorkflowsDlqMulti.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2WorkflowsDlqDlqId = os.getV2WorkflowsDlqDlqId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2WorkflowsDlqDlqId = os.deleteV2WorkflowsDlqDlqId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2WorkflowsDlqResumeMulti = os.postV2WorkflowsDlqResumeMulti.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2WorkflowsDlqResumeDlqId = os.postV2WorkflowsDlqResumeDlqId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2WorkflowsDlqResume = os.postV2WorkflowsDlqResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2WorkflowsDlqRestartMulti = os.postV2WorkflowsDlqRestartMulti.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2WorkflowsDlqRestartDlqId = os.postV2WorkflowsDlqRestartDlqId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2WorkflowsDlqRestart = os.postV2WorkflowsDlqRestart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2WorkflowsDlqCallbackDlqId = os.postV2WorkflowsDlqCallbackDlqId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2WorkflowsDlqCallbackDlqId = os.deleteV2WorkflowsDlqCallbackDlqId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2FlowControl = os.getV2FlowControl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2FlowControlFlowControlKey = os.getV2FlowControlFlowControlKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2FlowControlFlowControlKeyPause = os.postV2FlowControlFlowControlKeyPause.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2FlowControlFlowControlKeyResume =
  os.postV2FlowControlFlowControlKeyResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FlowControlFlowControlKeyPin = os.postV2FlowControlFlowControlKeyPin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2FlowControlFlowControlKeyUnpin = os.postV2FlowControlFlowControlKeyUnpin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2FlowControlFlowControlKeyResetRate =
  os.postV2FlowControlFlowControlKeyResetRate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2GlobalParallelism = os.getV2GlobalParallelism.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Keys = os.getV2Keys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2KeysRotate = os.getV2KeysRotate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2KeysRotate = os.postV2KeysRotate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NotifyEventId = os.postV2NotifyEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NotifyWorkflowRunIdEventId = os.postV2NotifyWorkflowRunIdEventId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2WaitersEventId = os.getV2WaitersEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
