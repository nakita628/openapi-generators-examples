import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      teamID: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'end?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Unix timestamp for the end of the interval, in seconds, for which the metrics'),
    }),
  )
  .output(type(TeamMetricSchema).array())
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
    type({
      teamID: type('string'),
      'start?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'end?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('Unix timestamp for the end of the interval, in seconds, for which the metrics'),
      metric: type("'concurrent_sandboxes' | 'sandbox_start_rate'"),
    }),
  )
  .output(MaxTeamMetricSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
