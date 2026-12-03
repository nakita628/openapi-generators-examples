import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAnomalyGroupTimeSeriesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListAnomalyGroupTimeSeriesRouter = t.router({
  postListAnomalyGroupTimeSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          AnomalyDetectorArn: Schema.String.check(
            Schema.isPattern(/arn:([a-z\d-]+):.*:.*:.*:.+/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
          AnomalyGroupId: Schema.String.check(
            Schema.isPattern(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ).annotate({ description: 'The ID of the anomaly group.' }),
          MetricName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The name of the measure field.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAnomalyGroupTimeSeriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
