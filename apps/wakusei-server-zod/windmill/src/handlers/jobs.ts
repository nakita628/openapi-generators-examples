import { os } from '@orpc/server'
import * as z from 'zod'

export const getJobsDbClock = os
  .route({
    method: 'GET',
    path: '/jobs/db_clock',
    tags: ['job'],
    summary: 'get db clock',
    successDescription: 'the timestamp of the db that can be used to compute the drift',
  })
  .output(z.int())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsCompletedCountByTag = os
  .route({
    method: 'GET',
    path: '/jobs/completed/count_by_tag',
    tags: ['job'],
    summary: 'Count jobs by tag',
    successDescription: 'Job counts by tag',
  })
  .input(
    z.object({
      horizon_secs: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      workspace_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(z.object({ tag: z.string(), count: z.int() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
