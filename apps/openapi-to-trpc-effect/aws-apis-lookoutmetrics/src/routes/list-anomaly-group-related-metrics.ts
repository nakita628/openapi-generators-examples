import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAnomalyGroupRelatedMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListAnomalyGroupRelatedMetricsRouter = t.router({
  postListAnomalyGroupRelatedMetrics: t.procedure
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
          RelationshipTypeFilter: Schema.optionalKey(
            Schema.Literals([
              'CAUSE_OF_INPUT_ANOMALY_GROUP',
              'EFFECT_OF_INPUT_ANOMALY_GROUP',
            ]).annotate({
              description:
                'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAnomalyGroupRelatedMetricsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
