import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AcknowledgeAlarmActionRequestSchema,
  BatchAcknowledgeAlarmResponseSchema,
  BatchDisableAlarmResponseSchema,
  BatchEnableAlarmResponseSchema,
  BatchResetAlarmResponseSchema,
  BatchSnoozeAlarmResponseSchema,
  DescribeAlarmResponseSchema,
  DisableAlarmActionRequestSchema,
  EnableAlarmActionRequestSchema,
  ListAlarmsResponseSchema,
  ResetAlarmActionRequestSchema,
  SnoozeAlarmActionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const alarmsRouter = t.router({
  postAlarmsAcknowledge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledgeActionRequests: Schema.Array(AcknowledgeAlarmActionRequestSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'The list of acknowledge action requests. You can specify up to 10 requests per operation.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchAcknowledgeAlarmResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmsDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disableActionRequests: Schema.Array(DisableAlarmActionRequestSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'The list of disable action requests. You can specify up to 10 requests per operation.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchDisableAlarmResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmsEnable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enableActionRequests: Schema.Array(EnableAlarmActionRequestSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'The list of enable action requests. You can specify up to 10 requests per operation.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchEnableAlarmResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmsReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resetActionRequests: Schema.Array(ResetAlarmActionRequestSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'The list of reset action requests. You can specify up to 10 requests per operation.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResetAlarmResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmsSnooze: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          snoozeActionRequests: Schema.Array(SnoozeAlarmActionRequestSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'The list of snooze action requests. You can specify up to 10 requests per operation.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchSnoozeAlarmResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlarmsAlarmModelNameKeyValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alarmModelName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9_-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          keyValue: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9\-_:]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeAlarmResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlarmsAlarmModelName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alarmModelName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9_-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAlarmsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
