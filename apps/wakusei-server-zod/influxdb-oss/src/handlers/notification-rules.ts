import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
      orgID: z.string(),
      checkID: z.string().exactOptional(),
      tag: z
        .string()
        .regex(/^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$/)
        .meta({ examples: ['env:prod'] })
        .exactOptional(),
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
  .input(z.object({ ruleID: z.string() }))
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
  .input(z.object({ ruleID: z.string() }))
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
  .input(z.object({ ruleID: z.string() }))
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
    z.object({
      ruleID: z.string(),
      name: z.string().exactOptional(),
      description: z.string().exactOptional(),
      status: z.enum(['active', 'inactive']).exactOptional(),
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
  .input(z.object({ ruleID: z.string() }))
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
    z.object({
      ruleID: z.string(),
      labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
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
  .input(z.object({ ruleID: z.string(), labelID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationRulesRuleIDQuery = os
  .route({
    method: 'GET',
    path: '/notificationRules/{ruleID}/query',
    tags: ['Rules'],
    summary: 'Retrieve a notification rule query',
    successDescription: 'The notification rule query requested',
  })
  .input(z.object({ ruleID: z.string() }))
  .output(FluxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
