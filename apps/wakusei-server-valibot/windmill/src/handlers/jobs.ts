import { os } from '@orpc/server'
import * as v from 'valibot'

export const getJobsDbClock = os
  .route({
    method: 'GET',
    path: '/jobs/db_clock',
    tags: ['job'],
    summary: 'get db clock',
    successDescription: 'the timestamp of the db that can be used to compute the drift',
  })
  .output(v.pipe(v.number(), v.integer()))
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
    v.object({
      horizon_secs: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      workspace_id: v.optional(v.string()),
    }),
  )
  .output(v.array(v.object({ tag: v.string(), count: v.pipe(v.number(), v.integer()) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
