import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { ActionAddPermissionRouter } from './action-add-permission'
import { ActionCancelMessageMoveTaskRouter } from './action-cancel-message-move-task'
import { ActionChangeMessageVisibilityRouter } from './action-change-message-visibility'
import { ActionChangeMessageVisibilityBatchRouter } from './action-change-message-visibility-batch'
import { ActionCreateQueueRouter } from './action-create-queue'
import { ActionDeleteMessageRouter } from './action-delete-message'
import { ActionDeleteMessageBatchRouter } from './action-delete-message-batch'
import { ActionDeleteQueueRouter } from './action-delete-queue'
import { ActionGetQueueAttributesRouter } from './action-get-queue-attributes'
import { ActionGetQueueUrlRouter } from './action-get-queue-url'
import { ActionListDeadLetterSourceQueuesRouter } from './action-list-dead-letter-source-queues'
import { ActionListMessageMoveTasksRouter } from './action-list-message-move-tasks'
import { ActionListQueueTagsRouter } from './action-list-queue-tags'
import { ActionListQueuesRouter } from './action-list-queues'
import { ActionPurgeQueueRouter } from './action-purge-queue'
import { ActionReceiveMessageRouter } from './action-receive-message'
import { ActionRemovePermissionRouter } from './action-remove-permission'
import { ActionSendMessageRouter } from './action-send-message'
import { ActionSendMessageBatchRouter } from './action-send-message-batch'
import { ActionSetQueueAttributesRouter } from './action-set-queue-attributes'
import { ActionStartMessageMoveTaskRouter } from './action-start-message-move-task'
import { ActionTagQueueRouter } from './action-tag-queue'
import { ActionUntagQueueRouter } from './action-untag-queue'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  ActionAddPermission: ActionAddPermissionRouter,
  ActionCancelMessageMoveTask: ActionCancelMessageMoveTaskRouter,
  ActionChangeMessageVisibility: ActionChangeMessageVisibilityRouter,
  ActionChangeMessageVisibilityBatch: ActionChangeMessageVisibilityBatchRouter,
  ActionCreateQueue: ActionCreateQueueRouter,
  ActionDeleteMessage: ActionDeleteMessageRouter,
  ActionDeleteMessageBatch: ActionDeleteMessageBatchRouter,
  ActionDeleteQueue: ActionDeleteQueueRouter,
  ActionGetQueueAttributes: ActionGetQueueAttributesRouter,
  ActionGetQueueUrl: ActionGetQueueUrlRouter,
  ActionListDeadLetterSourceQueues: ActionListDeadLetterSourceQueuesRouter,
  ActionListMessageMoveTasks: ActionListMessageMoveTasksRouter,
  ActionListQueueTags: ActionListQueueTagsRouter,
  ActionListQueues: ActionListQueuesRouter,
  ActionPurgeQueue: ActionPurgeQueueRouter,
  ActionReceiveMessage: ActionReceiveMessageRouter,
  ActionRemovePermission: ActionRemovePermissionRouter,
  ActionSendMessage: ActionSendMessageRouter,
  ActionSendMessageBatch: ActionSendMessageBatchRouter,
  ActionSetQueueAttributes: ActionSetQueueAttributesRouter,
  ActionStartMessageMoveTask: ActionStartMessageMoveTaskRouter,
  ActionTagQueue: ActionTagQueueRouter,
  ActionUntagQueue: ActionUntagQueueRouter,
})
