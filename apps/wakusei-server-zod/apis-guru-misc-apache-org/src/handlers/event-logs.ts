import { os } from '@orpc/server'
import * as z from 'zod'
import { EventLogCollectionSchema, EventLogSchema } from '../components'

export const getEventLogs = os
  .route({
    method: 'GET',
    path: '/eventLogs',
    tags: ['EventLog'],
    summary: 'List log entries',
    description: 'List log entries from event log.',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      order_by: z.string().exactOptional(),
    }),
  )
  .output(EventLogCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventLogsEventLogId = os
  .route({
    method: 'GET',
    path: '/eventLogs/{event_log_id}',
    tags: ['EventLog'],
    summary: 'Get a log entry',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      event_log_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(EventLogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
