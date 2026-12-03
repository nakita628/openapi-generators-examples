import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MonitorCheckDetailResponseSchema,
  MonitorCheckListResponseSchema,
  MonitorCreateRequestSchema,
  MonitorListResponseSchema,
  MonitorNotificationSchema,
  MonitorResponseSchema,
  MonitorRunResponseSchema,
  MonitorScheduleSchema,
  MonitorTargetSchema,
  MonitorWebhookSchema,
  SuccessResponseSchema,
} from '../components'

const t = initTRPC.create()

export const monitorRouter = t.router({
  getMonitor: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(MonitorListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitor: t.procedure
    .input(MonitorCreateRequestSchema)
    .output(MonitorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorMonitorId: t.procedure
    .input(z.object({ monitorId: z.uuid() }))
    .output(MonitorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMonitorMonitorId: t.procedure
    .input(z.object({ monitorId: z.uuid() }))
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMonitorMonitorId: t.procedure
    .input(
      z.object({
        monitorId: z.uuid(),
        name: z.string().max(256).exactOptional(),
        schedule: MonitorScheduleSchema.exactOptional(),
        webhook: MonitorWebhookSchema.exactOptional(),
        notification: MonitorNotificationSchema.exactOptional(),
        targets: z.array(MonitorTargetSchema).min(1).max(50).exactOptional(),
        retentionDays: z.int().min(1).max(365).exactOptional(),
        goal: z
          .string()
          .max(2000)
          .nullable()
          .meta({
            description:
              'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
          })
          .exactOptional(),
        judgeEnabled: z
          .boolean()
          .meta({
            description:
              'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
          })
          .exactOptional(),
        status: z.enum(['active', 'paused']).exactOptional(),
      }),
    )
    .output(MonitorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitorMonitorIdRun: t.procedure
    .input(z.object({ monitorId: z.uuid() }))
    .output(MonitorRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorMonitorIdChecks: t.procedure
    .input(
      z.object({
        monitorId: z.uuid(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        status: z
          .enum([
            'queued',
            'running',
            'completed',
            'failed',
            'partial',
            'skipped_overlap',
            'skipped_no_credits',
          ])
          .exactOptional(),
      }),
    )
    .output(MonitorCheckListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorMonitorIdChecksCheckId: t.procedure
    .input(
      z.object({
        monitorId: z.uuid(),
        checkId: z.uuid(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        skip: z.int().min(0).default(0).exactOptional(),
        status: z.enum(['same', 'new', 'changed', 'removed', 'error']).exactOptional(),
      }),
    )
    .output(MonitorCheckDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
