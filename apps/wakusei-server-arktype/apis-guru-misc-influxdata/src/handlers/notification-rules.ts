import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FluxResponseSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  NotificationRuleSchema,
  NotificationRulesSchema,
  PostNotificationRuleSchema,
} from '../components'

export const getNotificationRules = os
  .route({
    method: 'GET',
    path: '/notificationRules',
    tags: ['NotificationRules'],
    summary: 'List all notification rules',
    successDescription: 'A list of notification rules',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      orgID: type('string'),
      'checkID?': type('string'),
      'tag?': type('string').and(/^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$/),
    }),
  )
  .output(NotificationRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationRules = os
  .route({
    method: 'POST',
    path: '/notificationRules',
    tags: ['NotificationRules'],
    summary: 'Add a notification rule',
    successStatus: 201,
    successDescription: 'Notification rule created',
  })
  .input(PostNotificationRuleSchema)
  .output(NotificationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationRulesRuleID = os
  .route({
    method: 'GET',
    path: '/notificationRules/{ruleID}',
    tags: ['NotificationRules'],
    summary: 'Retrieve a notification rule',
    successDescription: 'The notification rule requested',
  })
  .input(type({ ruleID: type('string') }))
  .output(NotificationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotificationRulesRuleID = os
  .route({
    method: 'PUT',
    path: '/notificationRules/{ruleID}',
    tags: ['NotificationRules'],
    summary: 'Update a notification rule',
    successDescription: 'An updated notification rule',
  })
  .input(type({ ruleID: type('string') }))
  .output(NotificationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationRulesRuleID = os
  .route({
    method: 'DELETE',
    path: '/notificationRules/{ruleID}',
    tags: ['NotificationRules'],
    summary: 'Delete a notification rule',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(type({ ruleID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNotificationRulesRuleID = os
  .route({
    method: 'PATCH',
    path: '/notificationRules/{ruleID}',
    tags: ['NotificationRules'],
    summary: 'Update a notification rule',
    successDescription: 'An updated notification rule',
  })
  .input(
    type({
      ruleID: type('string'),
      'description?': type('string'),
      'name?': type('string'),
      'status?': type("'active' | 'inactive'"),
    }),
  )
  .output(NotificationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationRulesRuleIDLabels = os
  .route({
    method: 'GET',
    path: '/notificationRules/{ruleID}/labels',
    tags: ['NotificationRules'],
    summary: 'List all labels for a notification rule',
    successDescription: 'A list of all labels for a notification rule',
  })
  .input(type({ ruleID: type('string') }))
  .output(LabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationRulesRuleIDLabels = os
  .route({
    method: 'POST',
    path: '/notificationRules/{ruleID}/labels',
    tags: ['NotificationRules'],
    summary: 'Add a label to a notification rule',
    successStatus: 201,
    successDescription: 'The label was added to the notification rule',
  })
  .input(type({ ruleID: type('string'), 'labelID?': type('string') }))
  .output(LabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationRulesRuleIDLabelsLabelID = os
  .route({
    method: 'DELETE',
    path: '/notificationRules/{ruleID}/labels/{labelID}',
    tags: ['NotificationRules'],
    summary: 'Delete label from a notification rule',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(type({ ruleID: type('string'), labelID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationRulesRuleIDQuery = os
  .route({
    method: 'GET',
    path: '/notificationRules/{ruleID}/query',
    tags: ['Rules'],
    summary: 'Retrieve a notification rule query',
    successDescription: 'The notification rule query requested',
  })
  .input(type({ ruleID: type('string') }))
  .output(FluxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
