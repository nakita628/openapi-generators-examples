import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MetricDatumSchema, PublishMetricsOutputSchema } from '../components'

const t = initTRPC.create()

export const metricsRouter = t.router({
  postMetricsEnvironmentsEnvironmentName: t.procedure
    .input(
      v.object({
        EnvironmentName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(80),
        ),
        MetricData: v.pipe(
          v.array(MetricDatumSchema),
          v.description(
            ' <b>Internal only</b>. Publishes metrics to Amazon CloudWatch. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
          ),
        ),
      }),
    )
    .output(PublishMetricsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
