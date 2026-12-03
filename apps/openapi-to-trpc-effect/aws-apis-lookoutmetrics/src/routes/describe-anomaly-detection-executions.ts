import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAnomalyDetectionExecutionsResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeAnomalyDetectionExecutionsRouter = t.router({
  postDescribeAnomalyDetectionExecutions: t.procedure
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
          Timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^([12]\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(Z|(\+|\-)(0\d|1[0-2]):([0-5]\d)(\[[[:alnum:]\/\_]+\])?)$/,
              ),
              Schema.makeFilter((input) => [...input].length <= 60, {
                expected: 'a string of at most 60 characters',
              }),
            ).annotate({ description: 'The timestamp of the anomaly detection job.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeAnomalyDetectionExecutionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
