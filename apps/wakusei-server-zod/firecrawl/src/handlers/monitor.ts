import { os } from '@orpc/server'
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

export const getMonitor = os
  .route({
    method: 'GET',
    path: '/monitor',
    tags: ['Monitoring'],
    summary: 'List monitors',
    successDescription: 'List of monitors',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(MonitorListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMonitor = os
  .route({
    method: 'POST',
    path: '/monitor',
    tags: ['Monitoring'],
    summary: 'Create a monitor',
    successDescription: 'Monitor created',
  })
  .input(MonitorCreateRequestSchema)
  .output(MonitorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMonitorMonitorId = os
  .route({
    method: 'GET',
    path: '/monitor/{monitorId}',
    tags: ['Monitoring'],
    summary: 'Get a monitor',
    successDescription: 'Monitor details',
  })
  .input(z.object({ monitorId: z.uuid() }))
  .output(MonitorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMonitorMonitorId = os
  .route({
    method: 'DELETE',
    path: '/monitor/{monitorId}',
    tags: ['Monitoring'],
    summary: 'Delete a monitor',
    successDescription: 'Monitor deleted',
  })
  .input(z.object({ monitorId: z.uuid() }))
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMonitorMonitorId = os
  .route({
    method: 'PATCH',
    path: '/monitor/{monitorId}',
    tags: ['Monitoring'],
    summary: 'Update a monitor',
    successDescription: 'Monitor updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMonitorMonitorIdRun = os
  .route({
    method: 'POST',
    path: '/monitor/{monitorId}/run',
    tags: ['Monitoring'],
    summary: 'Run a monitor',
    successDescription: 'Monitor check queued',
  })
  .input(z.object({ monitorId: z.uuid() }))
  .output(MonitorRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMonitorMonitorIdChecks = os
  .route({
    method: 'GET',
    path: '/monitor/{monitorId}/checks',
    tags: ['Monitoring'],
    summary: 'List monitor checks',
    successDescription: 'Monitor checks',
  })
  .input(
    z.object({
      monitorId: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMonitorMonitorIdChecksCheckId = os
  .route({
    method: 'GET',
    path: '/monitor/{monitorId}/checks/{checkId}',
    tags: ['Monitoring'],
    summary: 'Get a monitor check',
    successDescription: 'Monitor check details',
  })
  .input(
    z.object({
      monitorId: z.uuid(),
      checkId: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      status: z.enum(['same', 'new', 'changed', 'removed', 'error']).exactOptional(),
    }),
  )
  .output(MonitorCheckDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
