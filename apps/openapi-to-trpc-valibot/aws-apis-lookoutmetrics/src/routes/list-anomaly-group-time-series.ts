import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAnomalyGroupTimeSeriesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListAnomalyGroupTimeSeriesRouter = t.router({
  postListAnomalyGroupTimeSeries: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
        ),
        AnomalyGroupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/),
            v.maxCodePoints(63),
          ),
          v.description('The ID of the anomaly group.'),
        ),
        MetricName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/), v.maxCodePoints(256)),
          v.description('The name of the measure field.'),
        ),
      }),
    )
    .output(ListAnomalyGroupTimeSeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
