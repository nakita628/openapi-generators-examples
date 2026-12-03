import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonExpandWildcardsSchema,
  CommonNodeAttributesSchema,
  CommonNodeShardSchema,
  CommonSlicedScrollSchema,
  CommonStringOrStringArraySchema,
  CoreSearchShardsShardStoreIndexSchema,
} from '../components'

const t = initTRPC.create()

export const searchShardsRouter = t.router({
  getSearchShards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          slice: Schema.optionalKey(CommonSlicedScrollSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodes: Schema.Record(Schema.String, CommonNodeAttributesSchema),
          shards: Schema.Array(Schema.Array(CommonNodeShardSchema)),
          indices: Schema.Record(Schema.String, CoreSearchShardsShardStoreIndexSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchShards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.optionalKey(Schema.Boolean),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          ignore_unavailable: Schema.optionalKey(Schema.Boolean),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          preference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('random'))),
          routing: Schema.optionalKey(CommonStringOrStringArraySchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          slice: Schema.optionalKey(CommonSlicedScrollSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodes: Schema.Record(Schema.String, CommonNodeAttributesSchema),
          shards: Schema.Array(Schema.Array(CommonNodeShardSchema)),
          indices: Schema.Record(Schema.String, CoreSearchShardsShardStoreIndexSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
