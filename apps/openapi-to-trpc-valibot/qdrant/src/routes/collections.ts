import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ collection_name: v.string() }))
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(ShardKeysResponseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameShards: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        shard_key: ShardKeySchema,
        shards_number: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(1)),
            ),
            v.description(
              'How many shards to create for this key If not specified, will use the default value from config',
            ),
          ),
        ),
        replication_factor: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(1)),
            ),
            v.description(
              'How many replicas to create for each shard If not specified, will use the default value from config',
            ),
          ),
        ),
        placement: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(0n),
                  v.maxValue(18446744073709551615n),
                  v.minValue(0n),
                ),
              ),
            ),
            v.description(
              'Placement of shards for this key List of peer ids, that can be used to place shards for this key If not specified, will be randomly placed among all peers',
            ),
          ),
        ),
        initial_state: v.optional(
          v.pipe(
            v.union([ReplicaStateSchema, v.nullable(v.any())]),
            v.description(
              'Initial state of the shards for this key If not specified, will be `Initializing` first and then `Active` Warning: do not change this unless you know what you are doing',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameShardsDelete: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        shard_key: ShardKeySchema,
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollections: t.procedure
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(CollectionsResponseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionName: t.procedure
    .input(v.object({ collection_name: v.string() }))
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(CollectionInfoSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionName: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        vectors: v.optional(VectorsConfigSchema),
        shard_number: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(1)),
            ),
            null,
          ),
          v.description(
            'For auto sharding: Number of shards in collection. - If not specified, selected automatically - Minimum is 1\n\nFor custom sharding: Number of shards in collection per shard group. - Default is 1, meaning that each shard key will be mapped to a single shard - Minimum is 1',
          ),
        ),
        sharding_method: v.pipe(
          v.optional(v.union([ShardingMethodSchema, v.nullable(v.any())]), null),
          v.description(
            'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
          ),
        ),
        replication_factor: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(1)),
            ),
            null,
          ),
          v.description('Number of shards replicas. Default is 1 Minimum is 1'),
        ),
        write_consistency_factor: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(1)),
            ),
            null,
          ),
          v.description(
            'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
          ),
        ),
        on_disk_payload: v.pipe(
          v.optional(v.nullable(v.boolean()), null),
          v.description(
            "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
          ),
          v.metadata({ deprecated: true }),
        ),
        payload: v.pipe(
          v.optional(v.union([PayloadStorageParamsSchema, v.nullable(v.any())]), null),
          v.description('Configuration of the payload storage'),
        ),
        id_tracker: v.pipe(
          v.optional(v.union([IdTrackerParamsSchema, v.nullable(v.any())]), null),
          v.description('Configuration of the point id tracker'),
        ),
        hnsw_config: v.optional(
          v.pipe(
            v.union([HnswConfigDiffSchema, v.nullable(v.any())]),
            v.description(
              'Custom params for HNSW index. If none - values from service configuration file are used.',
            ),
          ),
        ),
        wal_config: v.optional(
          v.pipe(
            v.union([WalConfigDiffSchema, v.nullable(v.any())]),
            v.description(
              'Custom params for WAL. If none - values from service configuration file are used.',
            ),
          ),
        ),
        optimizers_config: v.optional(
          v.pipe(
            v.union([OptimizersConfigDiffSchema, v.nullable(v.any())]),
            v.description(
              'Custom params for Optimizers.  If none - values from service configuration file are used.',
            ),
          ),
        ),
        quantization_config: v.pipe(
          v.optional(v.union([QuantizationConfigSchema, v.nullable(v.any())]), null),
          v.description('Quantization parameters. If none - quantization is disabled.'),
        ),
        sparse_vectors: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), SparseVectorParamsSchema)),
            v.description('Sparse vector data config.'),
          ),
        ),
        strict_mode_config: v.optional(
          v.pipe(
            v.union([StrictModeConfigSchema, v.nullable(v.any())]),
            v.description('Strict-mode config.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.union([PayloadSchema, v.nullable(v.any())]),
            v.description(
              'Arbitrary JSON metadata for the collection This can be used to store application-specific information such as creation time, migration data, inference model info, etc.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionName: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCollectionsCollectionName: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        vectors: v.optional(
          v.pipe(
            v.union([VectorsConfigDiffSchema, v.nullable(v.any())]),
            v.description(
              'Map of vector data parameters to update for each named vector. To update parameters in a collection having a single unnamed vector, use an empty string as name.',
            ),
          ),
        ),
        optimizers_config: v.optional(
          v.pipe(
            v.union([OptimizersConfigDiffSchema, v.nullable(v.any())]),
            v.description(
              'Custom params for Optimizers.  If none - it is left unchanged. This operation is blocking, it will only proceed once all current optimizations are complete',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.union([CollectionParamsDiffSchema, v.nullable(v.any())]),
            v.description('Collection base params. If none - it is left unchanged.'),
          ),
        ),
        hnsw_config: v.optional(
          v.pipe(
            v.union([HnswConfigDiffSchema, v.nullable(v.any())]),
            v.description(
              'HNSW parameters to update for the collection index. If none - it is left unchanged.',
            ),
          ),
        ),
        quantization_config: v.pipe(
          v.optional(v.union([QuantizationConfigDiffSchema, v.nullable(v.any())]), null),
          v.description('Quantization parameters to update. If none - it is left unchanged.'),
        ),
        sparse_vectors: v.optional(
          v.pipe(
            v.union([SparseVectorsConfigSchema, v.nullable(v.any())]),
            v.description('Map of sparse vector data parameters to update for each sparse vector.'),
          ),
        ),
        strict_mode_config: v.optional(v.union([StrictModeConfigSchema, v.nullable(v.any())])),
        metadata: v.optional(
          v.pipe(
            v.union([PayloadSchema, v.nullable(v.any())]),
            v.description(
              'Metadata to update for the collection. If provided, this will merge with existing metadata. Individual keys can be removed by setting their value to `null`.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsAliases: t.procedure
    .input(
      v.object({
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        actions: v.array(AliasOperationsSchema),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameIndex: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        wait: v.optional(v.boolean()),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        field_name: v.string(),
        field_schema: v.optional(v.union([PayloadFieldSchemaSchema, v.nullable(v.any())])),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(UpdateResultSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameExists: t.procedure
    .input(v.object({ collection_name: v.string() }))
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(CollectionExistenceSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameIndexFieldName: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        field_name: v.string(),
        wait: v.optional(v.boolean()),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(UpdateResultSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameVectorsVectorName: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        vector_name: v.string(),
        wait: v.optional(v.boolean()),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        body: VectorNameConfigSchema,
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(UpdateResultSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameVectorsVectorName: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        vector_name: v.string(),
        wait: v.optional(v.boolean()),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(UpdateResultSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameCluster: t.procedure
    .input(v.object({ collection_name: v.string() }))
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(CollectionClusterInfoSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameCluster: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        body: ClusterOperationsSchema,
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameOptimizations: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        with: v.optional(v.string()),
        completed_limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 16),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(OptimizationsResponseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameAliases: t.procedure
    .input(v.object({ collection_name: v.string() }))
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(CollectionsAliasesResponseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameSnapshotsUpload: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        wait: v.optional(v.boolean()),
        priority: v.optional(SnapshotPrioritySchema),
        checksum: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          time: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
          result: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameSnapshotsRecover: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        wait: v.optional(v.boolean()),
        location: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Examples: - URL `http://localhost:8080/collections/my_collection/snapshots/my_snapshot` - Local path `file:///qdrant/snapshots/test_collection-2022-08-04-10-49-10.snapshot`',
          ),
        ),
        priority: v.pipe(
          v.optional(v.union([SnapshotPrioritySchema, v.nullable(v.any())]), null),
          v.description(
            'Defines which data should be used as a source of truth if there are other replicas in the cluster. If set to `Snapshot`, the snapshot will be used as a source of truth, and the current state will be overwritten. If set to `Replica`, the current state will be used as a source of truth, and after recovery it will be synchronized from other replicas.',
          ),
        ),
        checksum: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Optional SHA256 checksum to verify snapshot integrity before recovery.'),
        ),
        api_key: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Optional API key used when fetching the snapshot from a remote URL.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          time: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
          result: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameSnapshots: t.procedure
    .input(v.object({ collection_name: v.string() }))
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(v.array(SnapshotDescriptionSchema)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameSnapshots: t.procedure
    .input(v.object({ collection_name: v.string(), wait: v.optional(v.boolean()) }))
    .output(
      v.partial(
        v.object({
          time: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
          result: SnapshotDescriptionSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameSnapshotsSnapshotName: t.procedure
    .input(v.object({ collection_name: v.string(), snapshot_name: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameSnapshotsSnapshotName: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        snapshot_name: v.string(),
        wait: v.optional(v.boolean()),
      }),
    )
    .output(
      v.partial(
        v.object({
          time: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
          result: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameShardsShardIdSnapshot: t.procedure
    .input(v.object({ collection_name: v.string(), shard_id: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameShardsShardIdSnapshotsUpload: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(v.number(), v.integer()),
        wait: v.optional(v.boolean()),
        priority: v.optional(SnapshotPrioritySchema),
        checksum: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          time: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
          result: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameShardsShardIdSnapshotsRecover: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(v.number(), v.integer()),
        wait: v.optional(v.boolean()),
        location: ShardSnapshotLocationSchema,
        priority: v.optional(v.union([SnapshotPrioritySchema, v.nullable(v.any())]), null),
        checksum: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Optional SHA256 checksum to verify snapshot integrity before recovery.'),
        ),
        api_key: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Optional API key used when fetching the snapshot from a remote URL.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          time: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
          result: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameShardsShardIdSnapshots: t.procedure
    .input(v.object({ collection_name: v.string(), shard_id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(v.array(SnapshotDescriptionSchema)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameShardsShardIdSnapshots: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(v.number(), v.integer()),
        wait: v.optional(v.boolean()),
      }),
    )
    .output(
      v.partial(
        v.object({
          time: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
          result: SnapshotDescriptionSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameShardsShardIdSnapshotsSnapshotName: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(v.number(), v.integer()),
        snapshot_name: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameShardsShardIdSnapshotsSnapshotName: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(v.number(), v.integer()),
        snapshot_name: v.string(),
        wait: v.optional(v.boolean()),
      }),
    )
    .output(
      v.partial(
        v.object({
          time: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
          result: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNamePointsId: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        id: ExtendedPointIdSchema,
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(RecordSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNamePoints: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        wait: v.optional(v.boolean()),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        body: PointInsertOperationsSchema,
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(UpdateResultSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePoints: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        shard_key: v.optional(
          v.pipe(
            v.union([ShardKeySelectorSchema, v.nullable(v.any())]),
            v.description(
              'Specify in which shards to look for the points, if not specified - look in all shards',
            ),
          ),
        ),
        ids: v.pipe(v.array(ExtendedPointIdSchema), v.description('Look for points with ids')),
        with_payload: v.optional(
          v.pipe(
            v.union([WithPayloadInterfaceSchema, v.nullable(v.any())]),
            v.description('Select which payload to return with the response. Default is true.'),
          ),
        ),
        with_vector: v.optional(WithVectorSchema),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(v.array(RecordSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsDelete: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        wait: v.optional(v.boolean()),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        body: PointsSelectorSchema,
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(UpdateResultSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNamePointsVectors: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        wait: v.optional(v.boolean()),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        points: v.pipe(
          v.pipe(v.array(PointVectorsSchema), v.minLength(1)),
          v.description('Points with named vectors'),
        ),
        shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
        update_filter: v.optional(v.union([FilterSchema, v.nullable(v.any())])),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(UpdateResultSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsVectorsDelete: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        wait: v.optional(v.boolean()),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        points: v.optional(
          v.pipe(
            v.nullable(v.array(ExtendedPointIdSchema)),
            v.description('Deletes values from each point in this list'),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.union([FilterSchema, v.nullable(v.any())]),
            v.description('Deletes values from points that satisfy this filter condition'),
          ),
        ),
        vector: v.pipe(
          v.pipe(
            v.array(v.string()),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Vector names'),
        ),
        shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(UpdateResultSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNamePointsPayload: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        wait: v.optional(v.boolean()),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        payload: PayloadSchema,
        points: v.optional(
          v.pipe(
            v.nullable(v.array(ExtendedPointIdSchema)),
            v.description('Assigns payload to each point in this list'),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.union([FilterSchema, v.nullable(v.any())]),
            v.description('Assigns payload to each point that satisfy this filter condition'),
          ),
        ),
        shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
        key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Assigns payload to each point that satisfy this path of property'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(UpdateResultSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsPayload: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        wait: v.optional(v.boolean()),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        payload: PayloadSchema,
        points: v.optional(
          v.pipe(
            v.nullable(v.array(ExtendedPointIdSchema)),
            v.description('Assigns payload to each point in this list'),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.union([FilterSchema, v.nullable(v.any())]),
            v.description('Assigns payload to each point that satisfy this filter condition'),
          ),
        ),
        shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
        key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Assigns payload to each point that satisfy this path of property'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(UpdateResultSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsPayloadDelete: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        wait: v.optional(v.boolean()),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        keys: v.pipe(
          v.array(v.string()),
          v.description('List of payload keys to remove from payload'),
        ),
        points: v.optional(
          v.pipe(
            v.nullable(v.array(ExtendedPointIdSchema)),
            v.description('Deletes values from each point in this list'),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.union([FilterSchema, v.nullable(v.any())]),
            v.description('Deletes values from points that satisfy this filter condition'),
          ),
        ),
        shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(UpdateResultSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsPayloadClear: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        wait: v.optional(v.boolean()),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        body: PointsSelectorSchema,
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(UpdateResultSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsBatch: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        wait: v.optional(v.boolean()),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        operations: v.array(UpdateOperationSchema),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(v.array(UpdateResultSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsScroll: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        shard_key: v.optional(
          v.pipe(
            v.union([ShardKeySelectorSchema, v.nullable(v.any())]),
            v.description(
              'Specify in which shards to look for the points, if not specified - look in all shards',
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.union([ExtendedPointIdSchema, v.nullable(v.any())]),
            v.description('Start ID to read points from.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description('Page size. Default: 10'),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.union([FilterSchema, v.nullable(v.any())]),
            v.description(
              'Look only for points which satisfies this conditions. If not provided - all points.',
            ),
          ),
        ),
        with_payload: v.optional(
          v.pipe(
            v.union([WithPayloadInterfaceSchema, v.nullable(v.any())]),
            v.description('Select which payload to return with the response. Default is true.'),
          ),
        ),
        with_vector: v.optional(WithVectorSchema),
        order_by: v.optional(
          v.pipe(
            v.union([OrderByInterfaceSchema, v.nullable(v.any())]),
            v.description('Order the records by a payload field.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(ScrollResultSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsCount: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        shard_key: v.optional(
          v.pipe(
            v.union([ShardKeySelectorSchema, v.nullable(v.any())]),
            v.description(
              'Specify in which shards to look for the points, if not specified - look in all shards',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.union([FilterSchema, v.nullable(v.any())]),
            v.description('Look only for points which satisfies this conditions'),
          ),
        ),
        exact: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If true, count exact number of points. If false, count approximate number of points faster. Approximate count might be unreliable during the indexing process. Default: true',
          ),
        ),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(CountResultSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameFacet: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
        key: v.pipe(v.string(), v.description('Payload key to use for faceting.')),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description('Max number of hits to return. Default is 10.'),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.union([FilterSchema, v.nullable(v.any())]),
            v.description(
              'Filter conditions - only consider points that satisfy these conditions.',
            ),
          ),
        ),
        exact: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether to do a more expensive exact count for each of the values in the facet. Default is false.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(FacetResponseSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsQuery: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
        prefetch: v.pipe(
          v.optional(v.union([PrefetchSchema, v.array(PrefetchSchema), v.nullable(v.any())]), null),
          v.description(
            'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
          ),
        ),
        query: v.optional(
          v.pipe(
            v.union([QueryInterfaceSchema, v.nullable(v.any())]),
            v.description(
              'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
            ),
          ),
        ),
        using: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.union([FilterSchema, v.nullable(v.any())]),
            v.description(
              'Filter conditions - return only those points that satisfy the specified conditions.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.union([SearchParamsSchema, v.nullable(v.any())]),
            v.description('Search params for when there is no prefetch'),
          ),
        ),
        score_threshold: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description('Return points with scores better than this threshold.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description('Max number of points to return. Default is 10.'),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description('Offset of the result. Skip this many points. Default is 0'),
          ),
        ),
        with_vector: v.optional(
          v.pipe(
            v.union([WithVectorSchema, v.nullable(v.any())]),
            v.description(
              'Options for specifying which vectors to include into the response. Default is false.',
            ),
          ),
        ),
        with_payload: v.optional(
          v.pipe(
            v.union([WithPayloadInterfaceSchema, v.nullable(v.any())]),
            v.description(
              'Options for specifying which payload to include or not. Default is false.',
            ),
          ),
        ),
        lookup_from: v.pipe(
          v.optional(v.union([LookupLocationSchema, v.nullable(v.any())]), null),
          v.description(
            "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
          ),
        ),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(QueryResponseSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsQueryBatch: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        searches: v.array(QueryRequestSchema),
        on_error: v.optional(
          v.pipe(
            v.union([BatchErrorModeSchema, v.nullable(v.any())]),
            v.description(
              'What to do if one of the queries in the batch fails. Default: `fail_batch`',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(v.array(QueryResponseSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsQueryGroups: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
        prefetch: v.pipe(
          v.optional(v.union([PrefetchSchema, v.array(PrefetchSchema), v.nullable(v.any())]), null),
          v.description(
            'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
          ),
        ),
        query: v.optional(
          v.pipe(
            v.union([QueryInterfaceSchema, v.nullable(v.any())]),
            v.description(
              'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
            ),
          ),
        ),
        using: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.union([FilterSchema, v.nullable(v.any())]),
            v.description(
              'Filter conditions - return only those points that satisfy the specified conditions.',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.union([SearchParamsSchema, v.nullable(v.any())]),
            v.description('Search params for when there is no prefetch'),
          ),
        ),
        score_threshold: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description('Return points with scores better than this threshold.'),
          ),
        ),
        with_vector: v.optional(
          v.pipe(
            v.union([WithVectorSchema, v.nullable(v.any())]),
            v.description(
              'Options for specifying which vectors to include into the response. Default is false.',
            ),
          ),
        ),
        with_payload: v.optional(
          v.pipe(
            v.union([WithPayloadInterfaceSchema, v.nullable(v.any())]),
            v.description(
              'Options for specifying which payload to include or not. Default is false.',
            ),
          ),
        ),
        lookup_from: v.pipe(
          v.optional(v.union([LookupLocationSchema, v.nullable(v.any())]), null),
          v.description(
            "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
          ),
        ),
        group_by: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Payload field to group by, must be a string or number field. If the field contains more than 1 value, all values will be used for grouping. One point can be in multiple groups.',
          ),
        ),
        group_size: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description('Maximum amount of points to return per group. Default is 3.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description('Maximum amount of groups to return. Default is 10.'),
          ),
        ),
        with_lookup: v.optional(
          v.pipe(
            v.union([WithLookupInterfaceSchema, v.nullable(v.any())]),
            v.description('Look for points in another collection using the group ids'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(GroupsResultSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsSearchMatrixPairs: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        shard_key: v.optional(
          v.pipe(
            v.union([ShardKeySelectorSchema, v.nullable(v.any())]),
            v.description(
              'Specify in which shards to look for the points, if not specified - look in all shards',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.union([FilterSchema, v.nullable(v.any())]),
            v.description('Look only for points which satisfies this conditions'),
          ),
        ),
        sample: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(2))),
            v.description('How many points to select and search within. Default is 10.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description('How many neighbours per sample to find. Default is 3.'),
          ),
        ),
        using: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Define which vector name to use for querying. If missing, the default vector is used.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(SearchMatrixPairsResponseSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsSearchMatrixOffsets: t.procedure
    .input(
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        shard_key: v.optional(
          v.pipe(
            v.union([ShardKeySelectorSchema, v.nullable(v.any())]),
            v.description(
              'Specify in which shards to look for the points, if not specified - look in all shards',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.union([FilterSchema, v.nullable(v.any())]),
            v.description('Look only for points which satisfies this conditions'),
          ),
        ),
        sample: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(2))),
            v.description('How many points to select and search within. Default is 10.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description('How many neighbours per sample to find. Default is 3.'),
          ),
        ),
        using: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Define which vector name to use for querying. If missing, the default vector is used.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(SearchMatrixOffsetsResponseSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
