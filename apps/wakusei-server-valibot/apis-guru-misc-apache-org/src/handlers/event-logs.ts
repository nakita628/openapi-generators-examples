import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      order_by: v.optional(v.string()),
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
    v.object({
      event_log_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(EventLogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
