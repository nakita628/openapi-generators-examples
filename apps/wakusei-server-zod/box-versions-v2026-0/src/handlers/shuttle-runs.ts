import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      job_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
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
  .input(z.object({ shuttle_run_id: z.string() }))
  .output(ShuttleRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
