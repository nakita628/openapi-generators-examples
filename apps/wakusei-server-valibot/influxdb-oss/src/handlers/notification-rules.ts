import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      orgID: v.string(),
      checkID: v.optional(v.string()),
      tag: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$/)),
          v.metadata({ examples: ['env:prod'] }),
        ),
      ),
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
  .input(v.object({ ruleID: v.string() }))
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
  .input(v.object({ ruleID: v.string() }))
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
  .input(v.object({ ruleID: v.string() }))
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
    v.object({
      ruleID: v.string(),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      status: v.optional(v.picklist(['active', 'inactive'])),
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
  .input(v.object({ ruleID: v.string() }))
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
  .input(
    v.object({
      ruleID: v.string(),
      labelID: v.pipe(v.string(), v.description('A label ID.\nSpecifies the label to attach.\n')),
    }),
  )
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
  .input(v.object({ ruleID: v.string(), labelID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationRulesRuleIDQuery = os
  .route({
    method: 'GET',
    path: '/notificationRules/{ruleID}/query',
    tags: ['Rules'],
    summary: 'Retrieve a notification rule query',
    successDescription: 'The notification rule query requested',
  })
  .input(v.object({ ruleID: v.string() }))
  .output(FluxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
