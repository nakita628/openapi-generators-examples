import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  IndicesResolveClusterResolveClusterInfoSchema,
  IndicesResolveIndexResolveIndexAliasItemSchema,
  IndicesResolveIndexResolveIndexDataStreamsItemSchema,
  IndicesResolveIndexResolveIndexItemSchema,
  IndicesTypesIndexModeSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesNamesSchema,
} from '../components'

const t = initTRPC.create()

export const resolveRouter = t.router({
  getResolveCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          timeout: Schema.optionalKey(TypesDurationSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, IndicesResolveClusterResolveClusterInfoSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResolveClusterName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNamesSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          timeout: Schema.optionalKey(TypesDurationSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, IndicesResolveClusterResolveClusterInfoSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResolveIndexName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNamesSchema,
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          mode: Schema.optionalKey(
            Schema.Union([IndicesTypesIndexModeSchema, Schema.Array(IndicesTypesIndexModeSchema)]),
          ),
          body: Schema.Struct({}),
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
  postResolveIndexName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNamesSchema,
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          mode: Schema.optionalKey(
            Schema.Union([IndicesTypesIndexModeSchema, Schema.Array(IndicesTypesIndexModeSchema)]),
          ),
          body: Schema.Struct({}),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
