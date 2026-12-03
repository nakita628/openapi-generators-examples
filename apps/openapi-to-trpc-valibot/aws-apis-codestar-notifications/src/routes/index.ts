import { initTRPC } from '@trpc/server'
import { createNotificationRuleRouter } from './create-notification-rule'
import { deleteNotificationRuleRouter } from './delete-notification-rule'
import { deleteTargetRouter } from './delete-target'
import { describeNotificationRuleRouter } from './describe-notification-rule'
import { listEventTypesRouter } from './list-event-types'
import { listNotificationRulesRouter } from './list-notification-rules'
import { listTagsForResourceRouter } from './list-tags-for-resource'
import { listTargetsRouter } from './list-targets'
import { subscribeRouter } from './subscribe'
import { tagResourceRouter } from './tag-resource'
import { unsubscribeRouter } from './unsubscribe'
import { untagResourceRouter } from './untag-resource'
import { updateNotificationRuleRouter } from './update-notification-rule'

const t = initTRPC.create()

export const appRouter = t.router({
  createNotificationRule: createNotificationRuleRouter,
  deleteNotificationRule: deleteNotificationRuleRouter,
  deleteTarget: deleteTargetRouter,
  describeNotificationRule: describeNotificationRuleRouter,
  listEventTypes: listEventTypesRouter,
  listNotificationRules: listNotificationRulesRouter,
  listTagsForResource: listTagsForResourceRouter,
  listTargets: listTargetsRouter,
  subscribe: subscribeRouter,
  tagResource: tagResourceRouter,
  unsubscribe: unsubscribeRouter,
  untagResource: untagResourceRouter,
  updateNotificationRule: updateNotificationRuleRouter,
})
