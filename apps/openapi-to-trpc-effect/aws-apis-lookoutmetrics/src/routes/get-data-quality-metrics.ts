import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDataQualityMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const GetDataQualityMetricsRouter = t.router({
  postGetDataQualityMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AnomalyDetectorArn: Schema.String.check(
            Schema.isPattern(/arn:([a-z\d-]+):.*:.*:.*:.+/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the anomaly detector that you want to investigate.',
          }),
          MetricSetArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/arn:([a-z\d-]+):.*:.*:.*:.+/),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description: 'The Amazon Resource Name (ARN) of a specific data quality metric set.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDataQualityMetricsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
