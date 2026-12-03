import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      teamID: v.string(),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description(
            'Unix timestamp for the end of the interval, in seconds, for which the metrics',
          ),
        ),
      ),
    }),
  )
  .output(v.array(TeamMetricSchema))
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
    v.object({
      teamID: v.string(),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description(
            'Unix timestamp for the end of the interval, in seconds, for which the metrics',
          ),
        ),
      ),
      metric: v.picklist(['concurrent_sandboxes', 'sandbox_start_rate']),
    }),
  )
  .output(MaxTeamMetricSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
