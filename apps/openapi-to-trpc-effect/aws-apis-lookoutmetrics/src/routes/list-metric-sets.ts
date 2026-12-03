import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListMetricSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListMetricSetsRouter = t.router({
  postListMetricSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          AnomalyDetectorArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/arn:([a-z\d-]+):.*:.*:.*:.+/),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description: 'The ARN of the anomaly detector containing the metrics sets to list.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMetricSetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
