import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListLogsResponseSchema, LogSchema } from '../components'

export const getLogs = os
  .route({ method: 'GET', path: '/logs', tags: ['Logs'], summary: 'Retrieve a list of logs' })
  .input(
    v.object({
      limit: v.optional(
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
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(ListLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogsLogId = os
  .route({
    method: 'GET',
    path: '/logs/{log_id}',
    tags: ['Logs'],
    summary: 'Retrieve a single log',
  })
  .input(
    v.object({
      log_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(LogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
