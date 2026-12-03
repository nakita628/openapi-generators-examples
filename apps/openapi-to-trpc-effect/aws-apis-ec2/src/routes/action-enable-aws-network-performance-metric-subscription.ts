import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionEnableAwsNetworkPerformanceMetricSubscriptionRouter = t.router({
  getActionEnableAwsNetworkPerformanceMetricSubscription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Source: Schema.optionalKey(Schema.String),
          Destination: Schema.optionalKey(Schema.String),
          Metric: Schema.optionalKey(Schema.Literal('aggregate-latency')),
          Statistic: Schema.optionalKey(Schema.Literal('p50')),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('EnableAwsNetworkPerformanceMetricSubscription'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableAwsNetworkPerformanceMetricSubscription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('EnableAwsNetworkPerformanceMetricSubscription'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
