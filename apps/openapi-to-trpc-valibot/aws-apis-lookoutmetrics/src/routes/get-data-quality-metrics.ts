import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetDataQualityMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const GetDataQualityMetricsRouter = t.router({
  postGetDataQualityMetrics: t.procedure
    .input(
      v.object({
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description(
            'The Amazon Resource Name (ARN) of the anomaly detector that you want to investigate.',
          ),
        ),
        MetricSetArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
            v.description('The Amazon Resource Name (ARN) of a specific data quality metric set.'),
          ),
        ),
      }),
    )
    .output(GetDataQualityMetricsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
