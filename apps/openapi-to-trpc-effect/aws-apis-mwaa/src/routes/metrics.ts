import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MetricDatumSchema, PublishMetricsOutputSchema } from '../components'

const t = initTRPC.create()

export const metricsRouter = t.router({
  postMetricsEnvironmentsEnvironmentName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EnvironmentName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 80, {
              expected: 'a string of at most 80 characters',
            }),
          ),
          MetricData: Schema.Array(MetricDatumSchema).annotate({
            description:
              ' <b>Internal only</b>. Publishes metrics to Amazon CloudWatch. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublishMetricsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
