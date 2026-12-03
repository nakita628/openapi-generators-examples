import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionGetMetricWidgetImageRouter = t.router({
  getActionGetMetricWidgetImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MetricWidget: Schema.String,
          OutputFormat: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('GetMetricWidgetImage'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetMetricWidgetImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetMetricWidgetImage'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
