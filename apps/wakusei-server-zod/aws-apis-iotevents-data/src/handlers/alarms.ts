import { os } from '@orpc/server'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlarmsAlarmModelNameKeyValues = os
  .route({
    method: 'GET',
    path: '/alarms/{alarmModelName}/keyValues/',
    description: 'Retrieves information about an alarm.',
    successDescription: 'Success',
  })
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
    z.object({
      alarmModelName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(128),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListAlarmsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
