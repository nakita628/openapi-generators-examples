import { os } from '@orpc/server'
import * as z from 'zod'
import { ListLogsResponseSchema, LogSchema } from '../components'

export const getLogs = os
  .route({ method: 'GET', path: '/logs', tags: ['Logs'], summary: 'Retrieve a list of logs' })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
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
  .input(z.object({ log_id: z.uuid() }))
  .output(LogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
