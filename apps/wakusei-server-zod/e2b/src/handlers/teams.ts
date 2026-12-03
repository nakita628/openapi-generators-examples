import { os } from '@orpc/server'
import * as z from 'zod'
import { MaxTeamMetricSchema, TeamMetricSchema } from '../components'

export const getTeamsTeamIDMetrics = os
  .route({
    method: 'GET',
    path: '/teams/{teamID}/metrics',
    tags: ['auth'],
    summary: 'Team metrics',
    description: 'Get metrics for the team',
    successDescription: 'Successfully returned the team metrics',
  })
  .input(
    z.object({
      teamID: z.string(),
      start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      end: z.coerce
        .bigint()
        .pipe(z.int64().min(0n))
        .meta({
          description:
            'Unix timestamp for the end of the interval, in seconds, for which the metrics',
        })
        .exactOptional(),
    }),
  )
  .output(z.array(TeamMetricSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIDMetricsMax = os
  .route({
    method: 'GET',
    path: '/teams/{teamID}/metrics/max',
    tags: ['auth'],
    summary: 'Maximum team metrics',
    description: 'Get the maximum metrics for the team in the given interval',
    successDescription: 'Successfully returned the team metrics',
  })
  .input(
    z.object({
      teamID: z.string(),
      start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      end: z.coerce
        .bigint()
        .pipe(z.int64().min(0n))
        .meta({
          description:
            'Unix timestamp for the end of the interval, in seconds, for which the metrics',
        })
        .exactOptional(),
      metric: z.enum(['concurrent_sandboxes', 'sandbox_start_rate']),
    }),
  )
  .output(MaxTeamMetricSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
