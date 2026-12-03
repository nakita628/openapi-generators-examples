import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        acknowledgeActionRequests: v.pipe(
          v.pipe(v.array(AcknowledgeAlarmActionRequestSchema), v.minLength(1)),
          v.description(
            'The list of acknowledge action requests. You can specify up to 10 requests per operation.',
          ),
        ),
      }),
    )
    .output(BatchAcknowledgeAlarmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmsDisable: t.procedure
    .input(
      v.object({
        disableActionRequests: v.pipe(
          v.pipe(v.array(DisableAlarmActionRequestSchema), v.minLength(1)),
          v.description(
            'The list of disable action requests. You can specify up to 10 requests per operation.',
          ),
        ),
      }),
    )
    .output(BatchDisableAlarmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmsEnable: t.procedure
    .input(
      v.object({
        enableActionRequests: v.pipe(
          v.pipe(v.array(EnableAlarmActionRequestSchema), v.minLength(1)),
          v.description(
            'The list of enable action requests. You can specify up to 10 requests per operation.',
          ),
        ),
      }),
    )
    .output(BatchEnableAlarmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmsReset: t.procedure
    .input(
      v.object({
        resetActionRequests: v.pipe(
          v.pipe(v.array(ResetAlarmActionRequestSchema), v.minLength(1)),
          v.description(
            'The list of reset action requests. You can specify up to 10 requests per operation.',
          ),
        ),
      }),
    )
    .output(BatchResetAlarmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmsSnooze: t.procedure
    .input(
      v.object({
        snoozeActionRequests: v.pipe(
          v.pipe(v.array(SnoozeAlarmActionRequestSchema), v.minLength(1)),
          v.description(
            'The list of snooze action requests. You can specify up to 10 requests per operation.',
          ),
        ),
      }),
    )
    .output(BatchSnoozeAlarmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlarmsAlarmModelNameKeyValues: t.procedure
    .input(
      v.object({
        alarmModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        keyValue: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\-_:]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
      }),
    )
    .output(DescribeAlarmResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlarmsAlarmModelName: t.procedure
    .input(
      v.object({
        alarmModelName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
      }),
    )
    .output(ListAlarmsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
