import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonExpandWildcardsSchema,
  CommonNamesSchema,
  CommonStringOrStringArraySchema,
  IndicesResolveIndexResolveIndexAliasItemSchema,
  IndicesResolveIndexResolveIndexDataStreamsItemSchema,
  IndicesResolveIndexResolveIndexItemSchema,
} from '../components'

const t = initTRPC.create()

export const resolveRouter = t.router({
  getResolveIndexName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: CommonNamesSchema,
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indices: Schema.Array(IndicesResolveIndexResolveIndexItemSchema),
          aliases: Schema.Array(IndicesResolveIndexResolveIndexAliasItemSchema),
          data_streams: Schema.Array(IndicesResolveIndexResolveIndexDataStreamsItemSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
