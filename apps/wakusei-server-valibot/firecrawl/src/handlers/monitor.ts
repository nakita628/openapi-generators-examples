import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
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
  .input(
    v.object({
      monitorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      monitorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      monitorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
      schedule: v.optional(MonitorScheduleSchema),
      webhook: v.optional(MonitorWebhookSchema),
      notification: v.optional(MonitorNotificationSchema),
      targets: v.optional(v.pipe(v.array(MonitorTargetSchema), v.minLength(1), v.maxLength(50))),
      retentionDays: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
      goal: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
          v.description(
            'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
          ),
        ),
      ),
      judgeEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
          ),
        ),
      ),
      status: v.optional(v.picklist(['active', 'paused'])),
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
  .input(
    v.object({
      monitorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      monitorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      status: v.optional(
        v.picklist([
          'queued',
          'running',
          'completed',
          'failed',
          'partial',
          'skipped_overlap',
          'skipped_no_credits',
        ]),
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
    v.object({
      monitorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      checkId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      skip: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      status: v.optional(v.picklist(['same', 'new', 'changed', 'removed', 'error'])),
    }),
  )
  .output(MonitorCheckDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
