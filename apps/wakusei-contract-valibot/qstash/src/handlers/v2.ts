import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV2PublishDestination = os.postV2PublishDestination.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EnqueueQueueNameDestination = os.postV2EnqueueQueueNameDestination.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2Batch = os.postV2Batch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2MessagesMessageId = os.getV2MessagesMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2MessagesMessageId = os.deleteV2MessagesMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2MessagesMessageIdRetry = os.postV2MessagesMessageIdRetry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2Messages = os.deleteV2Messages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2BulkActions = os.getV2BulkActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2BulkActionsActionId = os.getV2BulkActionsActionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Queues = os.getV2Queues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Queues = os.postV2Queues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2QueuesQueueName = os.getV2QueuesQueueName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2QueuesQueueName = os.deleteV2QueuesQueueName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2QueuesQueueNamePause = os.postV2QueuesQueueNamePause.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2QueuesQueueNameResume = os.postV2QueuesQueueNameResume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2SchedulesDestination = os.postV2SchedulesDestination.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Schedules = os.getV2Schedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SchedulesScheduleId = os.getV2SchedulesScheduleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2SchedulesScheduleId = os.deleteV2SchedulesScheduleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2SchedulesScheduleIdPause = os.postV2SchedulesScheduleIdPause.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2SchedulesScheduleIdResume = os.postV2SchedulesScheduleIdResume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Topics = os.getV2Topics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2TopicsUrlGroupName = os.getV2TopicsUrlGroupName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2TopicsUrlGroupName = os.deleteV2TopicsUrlGroupName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2TopicsUrlGroupNameEndpoints = os.postV2TopicsUrlGroupNameEndpoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2TopicsUrlGroupNameEndpoints = os.deleteV2TopicsUrlGroupNameEndpoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Dlq = os.getV2Dlq.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2Dlq = os.deleteV2Dlq.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DlqDlqId = os.getV2DlqDlqId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2DlqDlqId = os.deleteV2DlqDlqId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2DlqRetryDlqId = os.postV2DlqRetryDlqId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2DlqRetry = os.postV2DlqRetry.handler(async ({ input }) => { throw new Error('Not implemented') })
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
export const postV2KeysRotate = os.postV2KeysRotate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Logs = os.getV2Logs.handler(async ({ input }) => { throw new Error('Not implemented') })
