import { os } from '@orpc/server'
import { type } from 'arktype'
import { ShuttleRunSchema, ShuttleRunsSchema } from '../components'

export const getShuttleRuns = os
  .route({
    method: 'GET',
    path: '/shuttle_runs',
    tags: ['Shuttle'],
    summary: 'List shuttle runs',
    description: 'Returns a paginated list of runs for the shuttle job identified by\n`job_id`.',
    successDescription: 'Returns a paginated list of shuttle runs.',
  })
  .input(
    type({
      job_id: type('string'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  )
  .output(ShuttleRunsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShuttleRunsShuttleRunId = os
  .route({
    method: 'GET',
    path: '/shuttle_runs/{shuttle_run_id}',
    tags: ['Shuttle'],
    summary: 'Get shuttle run by ID',
    description:
      'Returns details for a single shuttle run identified by its ID, including\nits mode, state, timing, and transfer statistics.',
    successDescription: 'Returns the shuttle run.',
  })
  .input(type({ shuttle_run_id: type('string') }))
  .output(ShuttleRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
