import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CatIndicesIndicesRecordSchema,
  CatShardsShardsRecordSchema,
  CommonByteUnitSchema,
  CommonDurationSchema,
  CommonExpandWildcardsSchema,
  CommonHealthStatusSchema,
  CommonIndicesSchema,
  CommonSortOrderSchema,
  CommonStringOrStringArraySchema,
  CommonTimeUnitSchema,
} from '../components'

const t = initTRPC.create()

export const listRouter = t.router({
  getList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListIndices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the Accept header, such as `JSON`, `YAML`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          health: Schema.optionalKey(CommonHealthStatusSchema),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Return help information.',
          }),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Return local information, do not retrieve the state from cluster-manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          next_token: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Token to retrieve next page of indexes.',
            }),
          ),
          pri: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sort: Schema.optionalKey(CommonSortOrderSchema),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Verbose mode. Display column headers.',
          }),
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
          next_token: Schema.optionalKey(Schema.NullOr(Schema.String)),
          indices: Schema.optionalKey(Schema.Array(CatIndicesIndicesRecordSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListIndicesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          expand_wildcards: Schema.optionalKey(CommonExpandWildcardsSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the Accept header, such as `JSON`, `YAML`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          health: Schema.optionalKey(CommonHealthStatusSchema),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Return help information.',
          }),
          include_unloaded_segments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Return local information, do not retrieve the state from cluster-manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          next_token: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Token to retrieve next page of indexes.',
            }),
          ),
          pri: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sort: Schema.optionalKey(CommonSortOrderSchema),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Verbose mode. Display column headers.',
          }),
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
          next_token: Schema.optionalKey(Schema.NullOr(Schema.String)),
          indices: Schema.optionalKey(Schema.Array(CatIndicesIndicesRecordSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListShards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the Accept header, such as `JSON`, `YAML`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Return help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Return local information, do not retrieve the state from cluster-manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          next_token: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Token to retrieve next page of shards.',
            }),
          ),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sort: Schema.optionalKey(CommonSortOrderSchema),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Verbose mode. Display column headers.',
          }),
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
          next_token: Schema.optionalKey(Schema.NullOr(Schema.String)),
          shards: Schema.optionalKey(Schema.Array(CatShardsShardsRecordSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListShardsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndicesSchema,
          bytes: Schema.optionalKey(CommonByteUnitSchema),
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short version of the Accept header, such as `JSON`, `YAML`.',
            }),
          ),
          h: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names to display.',
            }),
          ),
          help: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Return help information.',
          }),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Return local information, do not retrieve the state from cluster-manager node.',
          }),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          next_token: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Token to retrieve next page of shards.',
            }),
          ),
          s: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A comma-separated list of column names or column aliases to sort by.',
            }),
          ),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sort: Schema.optionalKey(CommonSortOrderSchema),
          time: Schema.optionalKey(CommonTimeUnitSchema),
          v: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Verbose mode. Display column headers.',
          }),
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
          next_token: Schema.optionalKey(Schema.NullOr(Schema.String)),
          shards: Schema.optionalKey(Schema.Array(CatShardsShardsRecordSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
