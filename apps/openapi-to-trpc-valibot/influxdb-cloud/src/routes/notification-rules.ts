import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FluxResponseSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  NotificationRuleSchema,
  NotificationRulesSchema,
  PostNotificationRuleSchema,
} from '../components'

const t = initTRPC.create()

export const notificationRulesRouter = t.router({
  getNotificationRules: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationRules: t.procedure
    .input(PostNotificationRuleSchema)
    .output(NotificationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationRulesRuleID: t.procedure
    .input(v.object({ ruleID: v.string() }))
    .output(NotificationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationRulesRuleID: t.procedure
    .input(v.object({ ruleID: v.string(), body: NotificationRuleSchema }))
    .output(NotificationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationRulesRuleID: t.procedure
    .input(v.object({ ruleID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationRulesRuleID: t.procedure
    .input(
      v.object({
        ruleID: v.string(),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        status: v.optional(v.picklist(['active', 'inactive'])),
      }),
    )
    .output(NotificationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationRulesRuleIDLabels: t.procedure
    .input(v.object({ ruleID: v.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationRulesRuleIDLabels: t.procedure
    .input(
      v.object({
        ruleID: v.string(),
        labelID: v.pipe(v.string(), v.description('A label ID.\nSpecifies the label to attach.\n')),
      }),
    )
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationRulesRuleIDLabelsLabelID: t.procedure
    .input(v.object({ ruleID: v.string(), labelID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationRulesRuleIDQuery: t.procedure
    .input(v.object({ ruleID: v.string() }))
    .output(FluxResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
