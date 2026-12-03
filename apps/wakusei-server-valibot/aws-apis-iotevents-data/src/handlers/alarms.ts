import { os } from '@orpc/server'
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

export const postAlarmsAcknowledge = os
  .route({
    method: 'POST',
    path: '/alarms/acknowledge',
    description:
      'Acknowledges one or more alarms. The alarms change to the <code>ACKNOWLEDGED</code> state after you acknowledge them.',
    successStatus: 202,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlarmsDisable = os
  .route({
    method: 'POST',
    path: '/alarms/disable',
    description:
      'Disables one or more alarms. The alarms change to the <code>DISABLED</code> state after you disable them.',
    successStatus: 202,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlarmsEnable = os
  .route({
    method: 'POST',
    path: '/alarms/enable',
    description:
      'Enables one or more alarms. The alarms change to the <code>NORMAL</code> state after you enable them.',
    successStatus: 202,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlarmsReset = os
  .route({
    method: 'POST',
    path: '/alarms/reset',
    description:
      'Resets one or more alarms. The alarms return to the <code>NORMAL</code> state after you reset them.',
    successStatus: 202,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlarmsSnooze = os
  .route({
    method: 'POST',
    path: '/alarms/snooze',
    description:
      'Changes one or more alarms to the snooze mode. The alarms change to the <code>SNOOZE_DISABLED</code> state after you set them to the snooze mode.',
    successStatus: 202,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlarmsAlarmModelNameKeyValues = os
  .route({
    method: 'GET',
    path: '/alarms/{alarmModelName}/keyValues/',
    description: 'Retrieves information about an alarm.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      alarmModelName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      keyValue: v.optional(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_:]+$/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
    }),
  )
  .output(DescribeAlarmResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlarmsAlarmModelName = os
  .route({
    method: 'GET',
    path: '/alarms/{alarmModelName}',
    description:
      'Lists one or more alarms. The operation returns only the metadata associated with each alarm.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      alarmModelName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9_-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
    }),
  )
  .output(ListAlarmsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
