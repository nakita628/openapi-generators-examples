import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      job_id: v.string(),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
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
  .input(v.object({ shuttle_run_id: v.string() }))
  .output(ShuttleRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
