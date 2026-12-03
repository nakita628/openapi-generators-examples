import { os } from '@orpc/server'
import { type } from 'arktype'

export const getJobsDbClock = os
  .route({
    method: 'GET',
    path: '/jobs/db_clock',
    tags: ['job'],
    summary: 'get db clock',
    successDescription: 'the timestamp of the db that can be used to compute the drift',
  })
  .output(type('number.integer'))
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
    type({
      'horizon_secs?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'workspace_id?': type('string'),
    }),
  )
  .output(type(type({ tag: 'string', count: 'number.integer' })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
