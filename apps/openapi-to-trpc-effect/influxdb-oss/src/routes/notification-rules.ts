import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          orgID: Schema.String,
          checkID: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$/)).annotate({
              jsonSchemaExamples: ['env:prod'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationRules: t.procedure
    .input(Schema.toStandardSchemaV1(PostNotificationRuleSchema))
    .output(Schema.toStandardSchemaV1(NotificationRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationRulesRuleID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String })))
    .output(Schema.toStandardSchemaV1(NotificationRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationRulesRuleID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ruleID: Schema.String, body: NotificationRuleSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationRulesRuleID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationRulesRuleID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleID: Schema.String,
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationRulesRuleIDLabels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String })))
    .output(Schema.toStandardSchemaV1(LabelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationRulesRuleIDLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleID: Schema.String,
          labelID: Schema.String.annotate({
            description: 'A label ID.\nSpecifies the label to attach.\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationRulesRuleIDLabelsLabelID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String, labelID: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationRulesRuleIDQuery: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String })))
    .output(Schema.toStandardSchemaV1(FluxResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
