import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeAnomalyResponseSchema,
  ListAnomaliesForInsightResponseSchema,
  ServiceCollectionSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const anomaliesRouter = t.router({
  getAnomaliesId: t.procedure
    .input(
      z.object({
        Id: z
          .string()
          .regex(/^[\w~.-]*$/)
          .min(1)
          .max(100),
        AccountId: z
          .string()
          .regex(/^\d{12}$/)
          .length(12)
          .exactOptional(),
      }),
    )
    .output(DescribeAnomalyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnomaliesInsightInsightId: t.procedure
    .input(
      z.object({
        InsightId: z
          .string()
          .regex(/^[\w-]*$/)
          .min(1)
          .max(100),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        StartTimeRange: z
          .object({
            FromTime: z
              .intersection(
                TimestampSchema,
                z.any().meta({ description: ' The start time of the time range. ' }),
              )
              .exactOptional(),
            ToTime: z
              .intersection(
                TimestampSchema,
                z.any().meta({ description: ' The end time of the time range. ' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' A time range used to specify when the behavior of an insight or anomaly started. ',
          })
          .exactOptional(),
        AccountId: z
          .string()
          .regex(/^\d{12}$/)
          .length(12)
          .meta({ description: 'The ID of the Amazon Web Services account. ' })
          .exactOptional(),
        Filters: z
          .object({ ServiceCollection: ServiceCollectionSchema.exactOptional() })
          .meta({
            description: ' Specifies one or more service names that are used to list anomalies. ',
          })
          .exactOptional(),
      }),
    )
    .output(ListAnomaliesForInsightResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
