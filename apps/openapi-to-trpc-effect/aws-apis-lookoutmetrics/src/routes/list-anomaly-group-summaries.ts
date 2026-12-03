import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAnomalyGroupSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListAnomalyGroupSummariesRouter = t.router({
  postListAnomalyGroupSummaries: t.procedure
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
          SensitivityThreshold: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).annotate({ description: 'The minimum severity score for inclusion in the output.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAnomalyGroupSummariesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
