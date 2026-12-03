import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetTimeSeriesServiceStatisticsResultSchema } from '../components'

const t = initTRPC.create()

export const TimeSeriesServiceStatisticsRouter = t.router({
  postTimeSeriesServiceStatistics: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        StartTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The start of the time frame for which to aggregate statistics.' }),
        EndTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The end of the time frame for which to aggregate statistics.' }),
        GroupName: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description: 'The case-sensitive name of the group for which to pull statistics from.',
          })
          .exactOptional(),
        GroupARN: z
          .string()
          .min(1)
          .max(400)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the group for which to pull statistics from.',
          })
          .exactOptional(),
        EntitySelectorExpression: z
          .string()
          .min(1)
          .max(500)
          .meta({
            description:
              'A filter expression defining entities that will be aggregated for statistics. Supports ID, service, and edge functions. If no selector expression is specified, edge statistics are returned. ',
          })
          .exactOptional(),
        Period: z.int().meta({ description: 'Aggregation period in seconds.' }).exactOptional(),
        ForecastStatistics: z
          .boolean()
          .meta({
            description:
              'The forecasted high and low fault count values. Forecast enabled requests require the EntitySelectorExpression ID be provided.',
          })
          .exactOptional(),
      }),
    )
    .output(GetTimeSeriesServiceStatisticsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
