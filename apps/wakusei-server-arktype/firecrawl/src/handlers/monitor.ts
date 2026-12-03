import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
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
  .input(type({ monitorId: type('string.uuid') }))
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
  .input(type({ monitorId: type('string.uuid') }))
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
    type({
      monitorId: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      'schedule?': MonitorScheduleSchema,
      'webhook?': MonitorWebhookSchema,
      'notification?': MonitorNotificationSchema,
      'targets?': type(type(MonitorTargetSchema).array()).and(type('1 <= unknown[] <= 50')),
      'retentionDays?': type('number.integer >= 1 & number.integer <= 365'),
      'goal?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe(
          'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
        ),
      'judgeEnabled?': type('boolean').describe(
        'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
      ),
      'status?': type("'active' | 'paused'"),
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
  .input(type({ monitorId: type('string.uuid') }))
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
    type({
      monitorId: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'status?': type(
        "'queued' | 'running' | 'completed' | 'failed' | 'partial' | 'skipped_overlap' | 'skipped_no_credits'",
      ),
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
    type({
      monitorId: type('string.uuid'),
      checkId: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'status?': type("'same' | 'new' | 'changed' | 'removed' | 'error'"),
    }),
  )
  .output(MonitorCheckDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
