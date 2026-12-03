import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      acknowledgeActionRequests: type(type(AcknowledgeAlarmActionRequestSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(
          'The list of acknowledge action requests. You can specify up to 10 requests per operation.',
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
    type({
      disableActionRequests: type(type(DisableAlarmActionRequestSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(
          'The list of disable action requests. You can specify up to 10 requests per operation.',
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
    type({
      enableActionRequests: type(type(EnableAlarmActionRequestSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(
          'The list of enable action requests. You can specify up to 10 requests per operation.',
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
    type({
      resetActionRequests: type(type(ResetAlarmActionRequestSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(
          'The list of reset action requests. You can specify up to 10 requests per operation.',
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
    type({
      snoozeActionRequests: type(type(SnoozeAlarmActionRequestSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(
          'The list of snooze action requests. You can specify up to 10 requests per operation.',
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
    type({
      alarmModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'keyValue?': type('string')
        .and(/^[a-zA-Z0-9\-_:]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      alarmModelName: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(ListAlarmsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
