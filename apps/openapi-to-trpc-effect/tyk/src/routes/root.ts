import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchReplyUnitSchema, RequestDefinitionSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postListenPathTykBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listen_path: Schema.String,
          requests: Schema.optionalKey(Schema.NullOr(Schema.Array(RequestDefinitionSchema))),
          suppress_parallel_execution: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BatchReplyUnitSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
