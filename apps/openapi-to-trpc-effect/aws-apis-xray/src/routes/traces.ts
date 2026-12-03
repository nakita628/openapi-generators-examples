import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetTracesResultSchema, TraceIdSchema } from '../components'

const t = initTRPC.create()

export const TracesRouter = t.router({
  postTraces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          TraceIds: Schema.Array(TraceIdSchema).annotate({
            description: 'Specify the trace IDs of requests for which to retrieve segments.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetTracesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
