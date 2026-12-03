import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTraceGraphResultSchema, TraceIdSchema } from '../components'

const t = initTRPC.create()

export const TraceGraphRouter = t.router({
  postTraceGraph: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          TraceIds: Schema.Array(TraceIdSchema).annotate({
            description: 'Trace IDs of requests for which to generate a service graph.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTraceGraphResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
