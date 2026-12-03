import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AnomalyDetectorTypeSchema, DimensionSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAnomalyDetectorsRouter = t.router({
  getActionDescribeAnomalyDetectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          Namespace: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^:].*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          MetricName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          Dimensions: Schema.optionalKey(
            Schema.Array(DimensionSchema).check(Schema.isMaxLength(30)),
          ),
          AnomalyDetectorTypes: Schema.optionalKey(
            Schema.Array(AnomalyDetectorTypeSchema).check(Schema.isMaxLength(2)),
          ),
          Action: Schema.Literal('DescribeAnomalyDetectors'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAnomalyDetectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeAnomalyDetectors'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
