import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        Id: v.pipe(v.string(), v.regex(/^[\w~.-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
        AccountId: v.optional(v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12))),
      }),
    )
    .output(DescribeAnomalyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnomaliesInsightInsightId: t.procedure
    .input(
      v.object({
        InsightId: v.pipe(
          v.string(),
          v.regex(/^[\w-]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        StartTimeRange: v.optional(
          v.pipe(
            v.partial(
              v.object({
                FromTime: v.intersect([
                  TimestampSchema,
                  v.pipe(v.any(), v.description(' The start time of the time range. ')),
                ]),
                ToTime: v.intersect([
                  TimestampSchema,
                  v.pipe(v.any(), v.description(' The end time of the time range. ')),
                ]),
              }),
            ),
            v.description(
              ' A time range used to specify when the behavior of an insight or anomaly started. ',
            ),
          ),
        ),
        AccountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12)),
            v.description('The ID of the Amazon Web Services account. '),
          ),
        ),
        Filters: v.optional(
          v.pipe(
            v.partial(v.object({ ServiceCollection: ServiceCollectionSchema })),
            v.description(' Specifies one or more service names that are used to list anomalies. '),
          ),
        ),
      }),
    )
    .output(ListAnomaliesForInsightResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
