import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetTimeSeriesServiceStatisticsResultSchema } from '../components'

const t = initTRPC.create()

export const TimeSeriesServiceStatisticsRouter = t.router({
  postTimeSeriesServiceStatistics: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        StartTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The start of the time frame for which to aggregate statistics.'),
        ),
        EndTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The end of the time frame for which to aggregate statistics.'),
        ),
        GroupName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
            v.description(
              'The case-sensitive name of the group for which to pull statistics from.',
            ),
          ),
        ),
        GroupARN: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
            v.description(
              'The Amazon Resource Name (ARN) of the group for which to pull statistics from.',
            ),
          ),
        ),
        EntitySelectorExpression: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
            v.description(
              'A filter expression defining entities that will be aggregated for statistics. Supports ID, service, and edge functions. If no selector expression is specified, edge statistics are returned. ',
            ),
          ),
        ),
        Period: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Aggregation period in seconds.')),
        ),
        ForecastStatistics: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The forecasted high and low fault count values. Forecast enabled requests require the EntitySelectorExpression ID be provided.',
            ),
          ),
        ),
      }),
    )
    .output(GetTimeSeriesServiceStatisticsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
