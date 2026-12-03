import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(100).default(20).exactOptional(),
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
    .input(z.object({ ruleID: z.string() }))
    .output(NotificationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationRulesRuleID: t.procedure
    .input(z.object({ ruleID: z.string(), body: NotificationRuleSchema }))
    .output(NotificationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationRulesRuleID: t.procedure
    .input(z.object({ ruleID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationRulesRuleID: t.procedure
    .input(
      z.object({
        ruleID: z.string(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        status: z.enum(['active', 'inactive']).exactOptional(),
      }),
    )
    .output(NotificationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationRulesRuleIDLabels: t.procedure
    .input(z.object({ ruleID: z.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationRulesRuleIDLabels: t.procedure
    .input(
      z.object({
        ruleID: z.string(),
        labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
      }),
    )
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationRulesRuleIDLabelsLabelID: t.procedure
    .input(z.object({ ruleID: z.string(), labelID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationRulesRuleIDQuery: t.procedure
    .input(z.object({ ruleID: z.string() }))
    .output(FluxResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
