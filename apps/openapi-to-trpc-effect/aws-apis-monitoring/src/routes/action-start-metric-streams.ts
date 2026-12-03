import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MetricStreamNameSchema } from '../components'

const t = initTRPC.create()

export const ActionStartMetricStreamsRouter = t.router({
  getActionStartMetricStreams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Names: Schema.Array(MetricStreamNameSchema),
          Action: Schema.Literal('StartMetricStreams'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartMetricStreams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('StartMetricStreams'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
