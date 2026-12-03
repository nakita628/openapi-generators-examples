import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        acknowledgeActionRequests: z
          .array(AcknowledgeAlarmActionRequestSchema)
          .min(1)
          .meta({
            description:
              'The list of acknowledge action requests. You can specify up to 10 requests per operation.',
          }),
      }),
    )
    .output(BatchAcknowledgeAlarmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmsDisable: t.procedure
    .input(
      z.object({
        disableActionRequests: z
          .array(DisableAlarmActionRequestSchema)
          .min(1)
          .meta({
            description:
              'The list of disable action requests. You can specify up to 10 requests per operation.',
          }),
      }),
    )
    .output(BatchDisableAlarmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmsEnable: t.procedure
    .input(
      z.object({
        enableActionRequests: z
          .array(EnableAlarmActionRequestSchema)
          .min(1)
          .meta({
            description:
              'The list of enable action requests. You can specify up to 10 requests per operation.',
          }),
      }),
    )
    .output(BatchEnableAlarmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmsReset: t.procedure
    .input(
      z.object({
        resetActionRequests: z
          .array(ResetAlarmActionRequestSchema)
          .min(1)
          .meta({
            description:
              'The list of reset action requests. You can specify up to 10 requests per operation.',
          }),
      }),
    )
    .output(BatchResetAlarmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmsSnooze: t.procedure
    .input(
      z.object({
        snoozeActionRequests: z
          .array(SnoozeAlarmActionRequestSchema)
          .min(1)
          .meta({
            description:
              'The list of snooze action requests. You can specify up to 10 requests per operation.',
          }),
      }),
    )
    .output(BatchSnoozeAlarmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlarmsAlarmModelNameKeyValues: t.procedure
    .input(
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        keyValue: z
          .string()
          .regex(/^[a-zA-Z0-9\-_:]+$/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    )
    .output(DescribeAlarmResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlarmsAlarmModelName: t.procedure
    .input(
      z.object({
        alarmModelName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(128),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListAlarmsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
