import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AliasOperationsSchema,
  BatchErrorModeSchema,
  ClusterOperationsSchema,
  CollectionClusterInfoSchema,
  CollectionExistenceSchema,
  CollectionInfoSchema,
  CollectionParamsDiffSchema,
  CollectionsAliasesResponseSchema,
  CollectionsResponseSchema,
  CountResultSchema,
  ExtendedPointIdSchema,
  FacetResponseSchema,
  FilterSchema,
  GroupsResultSchema,
  HnswConfigDiffSchema,
  IdTrackerParamsSchema,
  LookupLocationSchema,
  OptimizationsResponseSchema,
  OptimizersConfigDiffSchema,
  OrderByInterfaceSchema,
  PayloadFieldSchemaSchema,
  PayloadSchema,
  PayloadStorageParamsSchema,
  PointInsertOperationsSchema,
  PointVectorsSchema,
  PointsSelectorSchema,
  PrefetchSchema,
  QuantizationConfigDiffSchema,
  QuantizationConfigSchema,
  QueryInterfaceSchema,
  QueryRequestSchema,
  QueryResponseSchema,
  ReadConsistencySchema,
  RecordSchema,
  ReplicaStateSchema,
  ScrollResultSchema,
  SearchMatrixOffsetsResponseSchema,
  SearchMatrixPairsResponseSchema,
  SearchParamsSchema,
  ShardKeySchema,
  ShardKeySelectorSchema,
  ShardKeysResponseSchema,
  ShardSnapshotLocationSchema,
  ShardingMethodSchema,
  SnapshotDescriptionSchema,
  SnapshotPrioritySchema,
  SparseVectorParamsSchema,
  SparseVectorsConfigSchema,
  StrictModeConfigSchema,
  UpdateOperationSchema,
  UpdateResultSchema,
  UsageSchema,
  VectorNameConfigSchema,
  VectorsConfigDiffSchema,
  VectorsConfigSchema,
  WalConfigDiffSchema,
  WithLookupInterfaceSchema,
  WithPayloadInterfaceSchema,
  WithVectorSchema,
  WriteOrderingSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollectionsCollectionNameShards: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(ShardKeysResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameShards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          shard_key: ShardKeySchema,
          shards_number: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(1)),
            ).annotate({
              description:
                'How many shards to create for this key If not specified, will use the default value from config',
            }),
          ),
          replication_factor: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(1)),
            ).annotate({
              description:
                'How many replicas to create for each shard If not specified, will use the default value from config',
            }),
          ),
          placement: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                    Schema.isGreaterThanOrEqualToBigInt(0n),
                  ),
              ),
            ).annotate({
              description:
                'Placement of shards for this key List of peer ids, that can be used to place shards for this key If not specified, will be randomly placed among all peers',
            }),
          ),
          initial_state: Schema.optionalKey(
            Schema.Union([ReplicaStateSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Initial state of the shards for this key If not specified, will be `Initializing` first and then `Active` Warning: do not change this unless you know what you are doing',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameShardsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          shard_key: ShardKeySchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollections: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(CollectionsResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(CollectionInfoSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          vectors: Schema.optionalKey(VectorsConfigSchema),
          shard_number: Schema.NullOr(
            Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(1)),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'For auto sharding: Number of shards in collection. - If not specified, selected automatically - Minimum is 1\n\nFor custom sharding: Number of shards in collection per shard group. - Default is 1, meaning that each shard key will be mapped to a single shard - Minimum is 1',
            }),
          sharding_method: Schema.Union([ShardingMethodSchema, Schema.NullOr(Schema.Unknown)])
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
            }),
          replication_factor: Schema.NullOr(
            Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(1)),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'Number of shards replicas. Default is 1 Minimum is 1' }),
          write_consistency_factor: Schema.NullOr(
            Schema.Number.check(Schema.isUint32(), Schema.isGreaterThanOrEqualTo(1)),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
            }),
          on_disk_payload: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
              jsonSchemaDeprecated: true,
            }),
          payload: Schema.Union([PayloadStorageParamsSchema, Schema.NullOr(Schema.Unknown)])
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'Configuration of the payload storage' }),
          id_tracker: Schema.Union([IdTrackerParamsSchema, Schema.NullOr(Schema.Unknown)])
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'Configuration of the point id tracker' }),
          hnsw_config: Schema.optionalKey(
            Schema.Union([HnswConfigDiffSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Custom params for HNSW index. If none - values from service configuration file are used.',
            }),
          ),
          wal_config: Schema.optionalKey(
            Schema.Union([WalConfigDiffSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Custom params for WAL. If none - values from service configuration file are used.',
            }),
          ),
          optimizers_config: Schema.optionalKey(
            Schema.Union([OptimizersConfigDiffSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Custom params for Optimizers.  If none - values from service configuration file are used.',
            }),
          ),
          quantization_config: Schema.Union([
            QuantizationConfigSchema,
            Schema.NullOr(Schema.Unknown),
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description: 'Quantization parameters. If none - quantization is disabled.',
            }),
          sparse_vectors: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, SparseVectorParamsSchema)).annotate({
              description: 'Sparse vector data config.',
            }),
          ),
          strict_mode_config: Schema.optionalKey(
            Schema.Union([StrictModeConfigSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'Strict-mode config.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Union([PayloadSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Arbitrary JSON metadata for the collection This can be used to store application-specific information such as creation time, migration data, inference model info, etc.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCollectionsCollectionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          vectors: Schema.optionalKey(
            Schema.Union([VectorsConfigDiffSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Map of vector data parameters to update for each named vector. To update parameters in a collection having a single unnamed vector, use an empty string as name.',
            }),
          ),
          optimizers_config: Schema.optionalKey(
            Schema.Union([OptimizersConfigDiffSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Custom params for Optimizers.  If none - it is left unchanged. This operation is blocking, it will only proceed once all current optimizations are complete',
            }),
          ),
          params: Schema.optionalKey(
            Schema.Union([CollectionParamsDiffSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'Collection base params. If none - it is left unchanged.',
            }),
          ),
          hnsw_config: Schema.optionalKey(
            Schema.Union([HnswConfigDiffSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'HNSW parameters to update for the collection index. If none - it is left unchanged.',
            }),
          ),
          quantization_config: Schema.Union([
            QuantizationConfigDiffSchema,
            Schema.NullOr(Schema.Unknown),
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description: 'Quantization parameters to update. If none - it is left unchanged.',
            }),
          sparse_vectors: Schema.optionalKey(
            Schema.Union([SparseVectorsConfigSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'Map of sparse vector data parameters to update for each sparse vector.',
            }),
          ),
          strict_mode_config: Schema.optionalKey(
            Schema.Union([StrictModeConfigSchema, Schema.NullOr(Schema.Unknown)]),
          ),
          metadata: Schema.optionalKey(
            Schema.Union([PayloadSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Metadata to update for the collection. If provided, this will merge with existing metadata. Individual keys can be removed by setting their value to `null`.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          actions: Schema.Array(AliasOperationsSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          wait: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(WriteOrderingSchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          field_name: Schema.String,
          field_schema: Schema.optionalKey(
            Schema.Union([PayloadFieldSchemaSchema, Schema.NullOr(Schema.Unknown)]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(UpdateResultSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameExists: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(CollectionExistenceSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameIndexFieldName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          field_name: Schema.String,
          wait: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(WriteOrderingSchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(UpdateResultSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameVectorsVectorName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          vector_name: Schema.String,
          wait: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(WriteOrderingSchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          body: VectorNameConfigSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(UpdateResultSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameVectorsVectorName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          vector_name: Schema.String,
          wait: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(WriteOrderingSchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(UpdateResultSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameCluster: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(CollectionClusterInfoSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          body: ClusterOperationsSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameOptimizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          with: Schema.optionalKey(Schema.String),
          completed_limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(16))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(OptimizationsResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameAliases: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(CollectionsAliasesResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameSnapshotsUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          wait: Schema.optionalKey(Schema.Boolean),
          priority: Schema.optionalKey(SnapshotPrioritySchema),
          checksum: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameSnapshotsRecover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          wait: Schema.optionalKey(Schema.Boolean),
          location: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
            {
              description:
                'Examples: - URL `http://localhost:8080/collections/my_collection/snapshots/my_snapshot` - Local path `file:///qdrant/snapshots/test_collection-2022-08-04-10-49-10.snapshot`',
            },
          ),
          priority: Schema.Union([SnapshotPrioritySchema, Schema.NullOr(Schema.Unknown)])
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'Defines which data should be used as a source of truth if there are other replicas in the cluster. If set to `Snapshot`, the snapshot will be used as a source of truth, and the current state will be overwritten. If set to `Replica`, the current state will be used as a source of truth, and after recovery it will be synchronized from other replicas.',
            }),
          checksum: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description: 'Optional SHA256 checksum to verify snapshot integrity before recovery.',
            }),
          api_key: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description: 'Optional API key used when fetching the snapshot from a remote URL.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameSnapshots: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Array(SnapshotDescriptionSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_name: Schema.String, wait: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(SnapshotDescriptionSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameSnapshotsSnapshotName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_name: Schema.String, snapshot_name: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameSnapshotsSnapshotName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          snapshot_name: Schema.String,
          wait: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameShardsShardIdSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          shard_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameShardsShardIdSnapshotsUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          shard_id: Schema.Number.check(Schema.isInt()),
          wait: Schema.optionalKey(Schema.Boolean),
          priority: Schema.optionalKey(SnapshotPrioritySchema),
          checksum: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameShardsShardIdSnapshotsRecover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          shard_id: Schema.Number.check(Schema.isInt()),
          wait: Schema.optionalKey(Schema.Boolean),
          location: ShardSnapshotLocationSchema,
          priority: Schema.Union([SnapshotPrioritySchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          checksum: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description: 'Optional SHA256 checksum to verify snapshot integrity before recovery.',
            }),
          api_key: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description: 'Optional API key used when fetching the snapshot from a remote URL.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameShardsShardIdSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          shard_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Array(SnapshotDescriptionSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameShardsShardIdSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          shard_id: Schema.Number.check(Schema.isInt()),
          wait: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(SnapshotDescriptionSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameShardsShardIdSnapshotsSnapshotName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          shard_id: Schema.Number.check(Schema.isInt()),
          snapshot_name: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameShardsShardIdSnapshotsSnapshotName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          shard_id: Schema.Number.check(Schema.isInt()),
          snapshot_name: Schema.String,
          wait: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNamePointsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          id: ExtendedPointIdSchema,
          consistency: Schema.optionalKey(ReadConsistencySchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(RecordSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNamePoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          wait: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(WriteOrderingSchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          body: PointInsertOperationsSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(UpdateResultSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          consistency: Schema.optionalKey(ReadConsistencySchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          shard_key: Schema.optionalKey(
            Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Specify in which shards to look for the points, if not specified - look in all shards',
            }),
          ),
          ids: Schema.Array(ExtendedPointIdSchema).annotate({
            description: 'Look for points with ids',
          }),
          with_payload: Schema.optionalKey(
            Schema.Union([WithPayloadInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'Select which payload to return with the response. Default is true.',
            }),
          ),
          with_vector: Schema.optionalKey(WithVectorSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Array(RecordSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          wait: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(WriteOrderingSchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          body: PointsSelectorSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(UpdateResultSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNamePointsVectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          wait: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(WriteOrderingSchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          points: Schema.Array(PointVectorsSchema)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'Points with named vectors' }),
          shard_key: Schema.optionalKey(
            Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
          ),
          update_filter: Schema.optionalKey(
            Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(UpdateResultSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsVectorsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          wait: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(WriteOrderingSchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          points: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ExtendedPointIdSchema)).annotate({
              description: 'Deletes values from each point in this list',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'Deletes values from points that satisfy this filter condition',
            }),
          ),
          vector: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isUnique())
            .annotate({ description: 'Vector names' }),
          shard_key: Schema.optionalKey(
            Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(UpdateResultSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNamePointsPayload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          wait: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(WriteOrderingSchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          payload: PayloadSchema,
          points: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ExtendedPointIdSchema)).annotate({
              description: 'Assigns payload to each point in this list',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'Assigns payload to each point that satisfy this filter condition',
            }),
          ),
          shard_key: Schema.optionalKey(
            Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
          ),
          key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Assigns payload to each point that satisfy this path of property',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(UpdateResultSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsPayload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          wait: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(WriteOrderingSchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          payload: PayloadSchema,
          points: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ExtendedPointIdSchema)).annotate({
              description: 'Assigns payload to each point in this list',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'Assigns payload to each point that satisfy this filter condition',
            }),
          ),
          shard_key: Schema.optionalKey(
            Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
          ),
          key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Assigns payload to each point that satisfy this path of property',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(UpdateResultSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsPayloadDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          wait: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(WriteOrderingSchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          keys: Schema.Array(Schema.String).annotate({
            description: 'List of payload keys to remove from payload',
          }),
          points: Schema.optionalKey(
            Schema.NullOr(Schema.Array(ExtendedPointIdSchema)).annotate({
              description: 'Deletes values from each point in this list',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'Deletes values from points that satisfy this filter condition',
            }),
          ),
          shard_key: Schema.optionalKey(
            Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(UpdateResultSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsPayloadClear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          wait: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(WriteOrderingSchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          body: PointsSelectorSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(UpdateResultSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          wait: Schema.optionalKey(Schema.Boolean),
          ordering: Schema.optionalKey(WriteOrderingSchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          operations: Schema.Array(UpdateOperationSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Array(UpdateResultSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsScroll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          consistency: Schema.optionalKey(ReadConsistencySchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          shard_key: Schema.optionalKey(
            Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Specify in which shards to look for the points, if not specified - look in all shards',
            }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([ExtendedPointIdSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'Start ID to read points from.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ).annotate({ description: 'Page size. Default: 10' }),
          ),
          filter: Schema.optionalKey(
            Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Look only for points which satisfies this conditions. If not provided - all points.',
            }),
          ),
          with_payload: Schema.optionalKey(
            Schema.Union([WithPayloadInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'Select which payload to return with the response. Default is true.',
            }),
          ),
          with_vector: Schema.optionalKey(WithVectorSchema),
          order_by: Schema.optionalKey(
            Schema.Union([OrderByInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'Order the records by a payload field.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(ScrollResultSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          consistency: Schema.optionalKey(ReadConsistencySchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          shard_key: Schema.optionalKey(
            Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Specify in which shards to look for the points, if not specified - look in all shards',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'Look only for points which satisfies this conditions',
            }),
          ),
          exact: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              'If true, count exact number of points. If false, count approximate number of points faster. Approximate count might be unreliable during the indexing process. Default: true',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(CountResultSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameFacet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          consistency: Schema.optionalKey(ReadConsistencySchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          shard_key: Schema.optionalKey(
            Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
          ),
          key: Schema.String.annotate({ description: 'Payload key to use for faceting.' }),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ).annotate({ description: 'Max number of hits to return. Default is 10.' }),
          ),
          filter: Schema.optionalKey(
            Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Filter conditions - only consider points that satisfy these conditions.',
            }),
          ),
          exact: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether to do a more expensive exact count for each of the values in the facet. Default is false.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(FacetResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          consistency: Schema.optionalKey(ReadConsistencySchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          shard_key: Schema.optionalKey(
            Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
          ),
          prefetch: Schema.Union([
            PrefetchSchema,
            Schema.Array(PrefetchSchema),
            Schema.NullOr(Schema.Unknown),
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
            }),
          query: Schema.optionalKey(
            Schema.Union([QueryInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
            }),
          ),
          using: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Filter conditions - return only those points that satisfy the specified conditions.',
            }),
          ),
          params: Schema.optionalKey(
            Schema.Union([SearchParamsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'Search params for when there is no prefetch',
            }),
          ),
          score_threshold: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({ description: 'Return points with scores better than this threshold.' }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ).annotate({ description: 'Max number of points to return. Default is 10.' }),
          ),
          offset: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description: 'Offset of the result. Skip this many points. Default is 0',
            }),
          ),
          with_vector: Schema.optionalKey(
            Schema.Union([WithVectorSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Options for specifying which vectors to include into the response. Default is false.',
            }),
          ),
          with_payload: Schema.optionalKey(
            Schema.Union([WithPayloadInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Options for specifying which payload to include or not. Default is false.',
            }),
          ),
          lookup_from: Schema.Union([LookupLocationSchema, Schema.NullOr(Schema.Unknown)])
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(QueryResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsQueryBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          consistency: Schema.optionalKey(ReadConsistencySchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          searches: Schema.Array(QueryRequestSchema),
          on_error: Schema.optionalKey(
            Schema.Union([BatchErrorModeSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'What to do if one of the queries in the batch fails. Default: `fail_batch`',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(Schema.Array(QueryResponseSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsQueryGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          consistency: Schema.optionalKey(ReadConsistencySchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          shard_key: Schema.optionalKey(
            Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]),
          ),
          prefetch: Schema.Union([
            PrefetchSchema,
            Schema.Array(PrefetchSchema),
            Schema.NullOr(Schema.Unknown),
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
            }),
          query: Schema.optionalKey(
            Schema.Union([QueryInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
            }),
          ),
          using: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Filter conditions - return only those points that satisfy the specified conditions.',
            }),
          ),
          params: Schema.optionalKey(
            Schema.Union([SearchParamsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'Search params for when there is no prefetch',
            }),
          ),
          score_threshold: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({ description: 'Return points with scores better than this threshold.' }),
          ),
          with_vector: Schema.optionalKey(
            Schema.Union([WithVectorSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Options for specifying which vectors to include into the response. Default is false.',
            }),
          ),
          with_payload: Schema.optionalKey(
            Schema.Union([WithPayloadInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Options for specifying which payload to include or not. Default is false.',
            }),
          ),
          lookup_from: Schema.Union([LookupLocationSchema, Schema.NullOr(Schema.Unknown)])
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
            }),
          group_by: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'Payload field to group by, must be a string or number field. If the field contains more than 1 value, all values will be used for grouping. One point can be in multiple groups.',
          }),
          group_size: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ).annotate({
              description: 'Maximum amount of points to return per group. Default is 3.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ).annotate({ description: 'Maximum amount of groups to return. Default is 10.' }),
          ),
          with_lookup: Schema.optionalKey(
            Schema.Union([WithLookupInterfaceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'Look for points in another collection using the group ids',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(GroupsResultSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsSearchMatrixPairs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          consistency: Schema.optionalKey(ReadConsistencySchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          shard_key: Schema.optionalKey(
            Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Specify in which shards to look for the points, if not specified - look in all shards',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'Look only for points which satisfies this conditions',
            }),
          ),
          sample: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)),
            ).annotate({
              description: 'How many points to select and search within. Default is 10.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ).annotate({ description: 'How many neighbours per sample to find. Default is 3.' }),
          ),
          using: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Define which vector name to use for querying. If missing, the default vector is used.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(SearchMatrixPairsResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsSearchMatrixOffsets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_name: Schema.String,
          consistency: Schema.optionalKey(ReadConsistencySchema),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          shard_key: Schema.optionalKey(
            Schema.Union([ShardKeySelectorSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description:
                'Specify in which shards to look for the points, if not specified - look in all shards',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.Union([FilterSchema, Schema.NullOr(Schema.Unknown)]).annotate({
              description: 'Look only for points which satisfies this conditions',
            }),
          ),
          sample: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)),
            ).annotate({
              description: 'How many points to select and search within. Default is 10.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ).annotate({ description: 'How many neighbours per sample to find. Default is 3.' }),
          ),
          using: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Define which vector name to use for querying. If missing, the default vector is used.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(SearchMatrixOffsetsResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
