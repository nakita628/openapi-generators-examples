import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ collection_name: z.string() }))
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: ShardKeysResponseSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameShards: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        timeout: z.int().min(1).exactOptional(),
        shard_key: ShardKeySchema,
        shards_number: z
          .uint32()
          .min(1)
          .nullable()
          .meta({
            description:
              'How many shards to create for this key If not specified, will use the default value from config',
          })
          .exactOptional(),
        replication_factor: z
          .uint32()
          .min(1)
          .nullable()
          .meta({
            description:
              'How many replicas to create for each shard If not specified, will use the default value from config',
          })
          .exactOptional(),
        placement: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.uint64().min(0n)),
          )
          .nullable()
          .meta({
            description:
              'Placement of shards for this key List of peer ids, that can be used to place shards for this key If not specified, will be randomly placed among all peers',
          })
          .exactOptional(),
        initial_state: z
          .union([ReplicaStateSchema, z.any().nullable()])
          .meta({
            description:
              'Initial state of the shards for this key If not specified, will be `Initializing` first and then `Active` Warning: do not change this unless you know what you are doing',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameShardsDelete: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        timeout: z.int().min(1).exactOptional(),
        shard_key: ShardKeySchema,
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollections: t.procedure
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: CollectionsResponseSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionName: t.procedure
    .input(z.object({ collection_name: z.string() }))
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: CollectionInfoSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionName: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        timeout: z.int().min(1).exactOptional(),
        vectors: VectorsConfigSchema.exactOptional(),
        shard_number: z
          .uint32()
          .min(1)
          .nullable()
          .default(null)
          .meta({
            description:
              'For auto sharding: Number of shards in collection. - If not specified, selected automatically - Minimum is 1\n\nFor custom sharding: Number of shards in collection per shard group. - Default is 1, meaning that each shard key will be mapped to a single shard - Minimum is 1',
          })
          .exactOptional(),
        sharding_method: z
          .union([ShardingMethodSchema, z.any().nullable()])
          .default(null)
          .meta({
            description:
              'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
          })
          .exactOptional(),
        replication_factor: z
          .uint32()
          .min(1)
          .nullable()
          .default(null)
          .meta({ description: 'Number of shards replicas. Default is 1 Minimum is 1' })
          .exactOptional(),
        write_consistency_factor: z
          .uint32()
          .min(1)
          .nullable()
          .default(null)
          .meta({
            description:
              'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
          })
          .exactOptional(),
        on_disk_payload: z
          .boolean()
          .nullable()
          .default(null)
          .meta({
            description:
              "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
            deprecated: true,
          })
          .exactOptional(),
        payload: z
          .union([PayloadStorageParamsSchema, z.any().nullable()])
          .default(null)
          .meta({ description: 'Configuration of the payload storage' })
          .exactOptional(),
        id_tracker: z
          .union([IdTrackerParamsSchema, z.any().nullable()])
          .default(null)
          .meta({ description: 'Configuration of the point id tracker' })
          .exactOptional(),
        hnsw_config: z
          .union([HnswConfigDiffSchema, z.any().nullable()])
          .meta({
            description:
              'Custom params for HNSW index. If none - values from service configuration file are used.',
          })
          .exactOptional(),
        wal_config: z
          .union([WalConfigDiffSchema, z.any().nullable()])
          .meta({
            description:
              'Custom params for WAL. If none - values from service configuration file are used.',
          })
          .exactOptional(),
        optimizers_config: z
          .union([OptimizersConfigDiffSchema, z.any().nullable()])
          .meta({
            description:
              'Custom params for Optimizers.  If none - values from service configuration file are used.',
          })
          .exactOptional(),
        quantization_config: z
          .union([QuantizationConfigSchema, z.any().nullable()])
          .default(null)
          .meta({ description: 'Quantization parameters. If none - quantization is disabled.' })
          .exactOptional(),
        sparse_vectors: z
          .record(z.string(), SparseVectorParamsSchema)
          .nullable()
          .meta({ description: 'Sparse vector data config.' })
          .exactOptional(),
        strict_mode_config: z
          .union([StrictModeConfigSchema, z.any().nullable()])
          .meta({ description: 'Strict-mode config.' })
          .exactOptional(),
        metadata: z
          .union([PayloadSchema, z.any().nullable()])
          .meta({
            description:
              'Arbitrary JSON metadata for the collection This can be used to store application-specific information such as creation time, migration data, inference model info, etc.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionName: t.procedure
    .input(z.object({ collection_name: z.string(), timeout: z.int().min(1).exactOptional() }))
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCollectionsCollectionName: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        timeout: z.int().min(1).exactOptional(),
        vectors: z
          .union([VectorsConfigDiffSchema, z.any().nullable()])
          .meta({
            description:
              'Map of vector data parameters to update for each named vector. To update parameters in a collection having a single unnamed vector, use an empty string as name.',
          })
          .exactOptional(),
        optimizers_config: z
          .union([OptimizersConfigDiffSchema, z.any().nullable()])
          .meta({
            description:
              'Custom params for Optimizers.  If none - it is left unchanged. This operation is blocking, it will only proceed once all current optimizations are complete',
          })
          .exactOptional(),
        params: z
          .union([CollectionParamsDiffSchema, z.any().nullable()])
          .meta({ description: 'Collection base params. If none - it is left unchanged.' })
          .exactOptional(),
        hnsw_config: z
          .union([HnswConfigDiffSchema, z.any().nullable()])
          .meta({
            description:
              'HNSW parameters to update for the collection index. If none - it is left unchanged.',
          })
          .exactOptional(),
        quantization_config: z
          .union([QuantizationConfigDiffSchema, z.any().nullable()])
          .default(null)
          .meta({
            description: 'Quantization parameters to update. If none - it is left unchanged.',
          })
          .exactOptional(),
        sparse_vectors: z
          .union([SparseVectorsConfigSchema, z.any().nullable()])
          .meta({
            description: 'Map of sparse vector data parameters to update for each sparse vector.',
          })
          .exactOptional(),
        strict_mode_config: z.union([StrictModeConfigSchema, z.any().nullable()]).exactOptional(),
        metadata: z
          .union([PayloadSchema, z.any().nullable()])
          .meta({
            description:
              'Metadata to update for the collection. If provided, this will merge with existing metadata. Individual keys can be removed by setting their value to `null`.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsAliases: t.procedure
    .input(
      z.object({
        timeout: z.int().min(1).exactOptional(),
        actions: z.array(AliasOperationsSchema),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameIndex: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.boolean().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        field_name: z.string(),
        field_schema: z.union([PayloadFieldSchemaSchema, z.any().nullable()]).exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: UpdateResultSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameExists: t.procedure
    .input(z.object({ collection_name: z.string() }))
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: CollectionExistenceSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameIndexFieldName: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        field_name: z.string(),
        wait: z.boolean().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: UpdateResultSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameVectorsVectorName: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        vector_name: z.string(),
        wait: z.boolean().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        body: VectorNameConfigSchema,
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: UpdateResultSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameVectorsVectorName: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        vector_name: z.string(),
        wait: z.boolean().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: UpdateResultSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameCluster: t.procedure
    .input(z.object({ collection_name: z.string() }))
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: CollectionClusterInfoSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameCluster: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        timeout: z.int().min(1).exactOptional(),
        body: ClusterOperationsSchema,
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameOptimizations: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        with: z.string().exactOptional(),
        completed_limit: z.int().min(0).default(16).exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: OptimizationsResponseSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameAliases: t.procedure
    .input(z.object({ collection_name: z.string() }))
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: CollectionsAliasesResponseSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameSnapshotsUpload: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.boolean().exactOptional(),
        priority: SnapshotPrioritySchema.exactOptional(),
        checksum: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameSnapshotsRecover: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.boolean().exactOptional(),
        location: z
          .url()
          .meta({
            description:
              'Examples: - URL `http://localhost:8080/collections/my_collection/snapshots/my_snapshot` - Local path `file:///qdrant/snapshots/test_collection-2022-08-04-10-49-10.snapshot`',
          }),
        priority: z
          .union([SnapshotPrioritySchema, z.any().nullable()])
          .default(null)
          .meta({
            description:
              'Defines which data should be used as a source of truth if there are other replicas in the cluster. If set to `Snapshot`, the snapshot will be used as a source of truth, and the current state will be overwritten. If set to `Replica`, the current state will be used as a source of truth, and after recovery it will be synchronized from other replicas.',
          })
          .exactOptional(),
        checksum: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description: 'Optional SHA256 checksum to verify snapshot integrity before recovery.',
          })
          .exactOptional(),
        api_key: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description: 'Optional API key used when fetching the snapshot from a remote URL.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameSnapshots: t.procedure
    .input(z.object({ collection_name: z.string() }))
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.array(SnapshotDescriptionSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameSnapshots: t.procedure
    .input(z.object({ collection_name: z.string(), wait: z.boolean().exactOptional() }))
    .output(
      z.object({
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: SnapshotDescriptionSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameSnapshotsSnapshotName: t.procedure
    .input(z.object({ collection_name: z.string(), snapshot_name: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameSnapshotsSnapshotName: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        snapshot_name: z.string(),
        wait: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameShardsShardIdSnapshot: t.procedure
    .input(z.object({ collection_name: z.string(), shard_id: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameShardsShardIdSnapshotsUpload: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        shard_id: z.int(),
        wait: z.boolean().exactOptional(),
        priority: SnapshotPrioritySchema.exactOptional(),
        checksum: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNameShardsShardIdSnapshotsRecover: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        shard_id: z.int(),
        wait: z.boolean().exactOptional(),
        location: ShardSnapshotLocationSchema,
        priority: z
          .union([SnapshotPrioritySchema, z.any().nullable()])
          .default(null)
          .exactOptional(),
        checksum: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description: 'Optional SHA256 checksum to verify snapshot integrity before recovery.',
          })
          .exactOptional(),
        api_key: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description: 'Optional API key used when fetching the snapshot from a remote URL.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameShardsShardIdSnapshots: t.procedure
    .input(z.object({ collection_name: z.string(), shard_id: z.int() }))
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.array(SnapshotDescriptionSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameShardsShardIdSnapshots: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        shard_id: z.int(),
        wait: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: SnapshotDescriptionSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNameShardsShardIdSnapshotsSnapshotName: t.procedure
    .input(z.object({ collection_name: z.string(), shard_id: z.int(), snapshot_name: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionNameShardsShardIdSnapshotsSnapshotName: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        shard_id: z.int(),
        snapshot_name: z.string(),
        wait: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionNamePointsId: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        id: ExtendedPointIdSchema,
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: RecordSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNamePoints: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.boolean().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        body: PointInsertOperationsSchema,
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: UpdateResultSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePoints: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        shard_key: z
          .union([ShardKeySelectorSchema, z.any().nullable()])
          .meta({
            description:
              'Specify in which shards to look for the points, if not specified - look in all shards',
          })
          .exactOptional(),
        ids: z.array(ExtendedPointIdSchema).meta({ description: 'Look for points with ids' }),
        with_payload: z
          .union([WithPayloadInterfaceSchema, z.any().nullable()])
          .meta({
            description: 'Select which payload to return with the response. Default is true.',
          })
          .exactOptional(),
        with_vector: WithVectorSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.array(RecordSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsDelete: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.boolean().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        body: PointsSelectorSchema,
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: UpdateResultSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNamePointsVectors: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.boolean().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        points: z
          .array(PointVectorsSchema)
          .min(1)
          .meta({ description: 'Points with named vectors' }),
        shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
        update_filter: z.union([FilterSchema, z.any().nullable()]).exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: UpdateResultSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsVectorsDelete: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.boolean().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        points: z
          .array(ExtendedPointIdSchema)
          .nullable()
          .meta({ description: 'Deletes values from each point in this list' })
          .exactOptional(),
        filter: z
          .union([FilterSchema, z.any().nullable()])
          .meta({ description: 'Deletes values from points that satisfy this filter condition' })
          .exactOptional(),
        vector: z
          .array(z.string())
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Vector names' }),
        shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: UpdateResultSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCollectionsCollectionNamePointsPayload: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.boolean().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        payload: PayloadSchema,
        points: z
          .array(ExtendedPointIdSchema)
          .nullable()
          .meta({ description: 'Assigns payload to each point in this list' })
          .exactOptional(),
        filter: z
          .union([FilterSchema, z.any().nullable()])
          .meta({ description: 'Assigns payload to each point that satisfy this filter condition' })
          .exactOptional(),
        shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
        key: z
          .string()
          .nullable()
          .meta({ description: 'Assigns payload to each point that satisfy this path of property' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: UpdateResultSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsPayload: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.boolean().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        payload: PayloadSchema,
        points: z
          .array(ExtendedPointIdSchema)
          .nullable()
          .meta({ description: 'Assigns payload to each point in this list' })
          .exactOptional(),
        filter: z
          .union([FilterSchema, z.any().nullable()])
          .meta({ description: 'Assigns payload to each point that satisfy this filter condition' })
          .exactOptional(),
        shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
        key: z
          .string()
          .nullable()
          .meta({ description: 'Assigns payload to each point that satisfy this path of property' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: UpdateResultSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsPayloadDelete: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.boolean().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        keys: z
          .array(z.string())
          .meta({ description: 'List of payload keys to remove from payload' }),
        points: z
          .array(ExtendedPointIdSchema)
          .nullable()
          .meta({ description: 'Deletes values from each point in this list' })
          .exactOptional(),
        filter: z
          .union([FilterSchema, z.any().nullable()])
          .meta({ description: 'Deletes values from points that satisfy this filter condition' })
          .exactOptional(),
        shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: UpdateResultSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsPayloadClear: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.boolean().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        body: PointsSelectorSchema,
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: UpdateResultSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsBatch: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.boolean().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        operations: z.array(UpdateOperationSchema),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.array(UpdateResultSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsScroll: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        shard_key: z
          .union([ShardKeySelectorSchema, z.any().nullable()])
          .meta({
            description:
              'Specify in which shards to look for the points, if not specified - look in all shards',
          })
          .exactOptional(),
        offset: z
          .union([ExtendedPointIdSchema, z.any().nullable()])
          .meta({ description: 'Start ID to read points from.' })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .nullable()
          .meta({ description: 'Page size. Default: 10' })
          .exactOptional(),
        filter: z
          .union([FilterSchema, z.any().nullable()])
          .meta({
            description:
              'Look only for points which satisfies this conditions. If not provided - all points.',
          })
          .exactOptional(),
        with_payload: z
          .union([WithPayloadInterfaceSchema, z.any().nullable()])
          .meta({
            description: 'Select which payload to return with the response. Default is true.',
          })
          .exactOptional(),
        with_vector: WithVectorSchema.exactOptional(),
        order_by: z
          .union([OrderByInterfaceSchema, z.any().nullable()])
          .meta({ description: 'Order the records by a payload field.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: ScrollResultSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsCount: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        shard_key: z
          .union([ShardKeySelectorSchema, z.any().nullable()])
          .meta({
            description:
              'Specify in which shards to look for the points, if not specified - look in all shards',
          })
          .exactOptional(),
        filter: z
          .union([FilterSchema, z.any().nullable()])
          .meta({ description: 'Look only for points which satisfies this conditions' })
          .exactOptional(),
        exact: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If true, count exact number of points. If false, count approximate number of points faster. Approximate count might be unreliable during the indexing process. Default: true',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: CountResultSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNameFacet: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
        key: z.string().meta({ description: 'Payload key to use for faceting.' }),
        limit: z
          .int()
          .min(1)
          .nullable()
          .meta({ description: 'Max number of hits to return. Default is 10.' })
          .exactOptional(),
        filter: z
          .union([FilterSchema, z.any().nullable()])
          .meta({
            description: 'Filter conditions - only consider points that satisfy these conditions.',
          })
          .exactOptional(),
        exact: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether to do a more expensive exact count for each of the values in the facet. Default is false.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: FacetResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsQuery: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
        prefetch: z
          .union([PrefetchSchema, z.array(PrefetchSchema), z.any().nullable()])
          .default(null)
          .meta({
            description:
              'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
          })
          .exactOptional(),
        query: z
          .union([QueryInterfaceSchema, z.any().nullable()])
          .meta({
            description:
              'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
          })
          .exactOptional(),
        using: z
          .string()
          .nullable()
          .meta({
            description:
              'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
          })
          .exactOptional(),
        filter: z
          .union([FilterSchema, z.any().nullable()])
          .meta({
            description:
              'Filter conditions - return only those points that satisfy the specified conditions.',
          })
          .exactOptional(),
        params: z
          .union([SearchParamsSchema, z.any().nullable()])
          .meta({ description: 'Search params for when there is no prefetch' })
          .exactOptional(),
        score_threshold: z
          .float32()
          .nullable()
          .meta({ description: 'Return points with scores better than this threshold.' })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .nullable()
          .meta({ description: 'Max number of points to return. Default is 10.' })
          .exactOptional(),
        offset: z
          .int()
          .min(0)
          .nullable()
          .meta({ description: 'Offset of the result. Skip this many points. Default is 0' })
          .exactOptional(),
        with_vector: z
          .union([WithVectorSchema, z.any().nullable()])
          .meta({
            description:
              'Options for specifying which vectors to include into the response. Default is false.',
          })
          .exactOptional(),
        with_payload: z
          .union([WithPayloadInterfaceSchema, z.any().nullable()])
          .meta({
            description:
              'Options for specifying which payload to include or not. Default is false.',
          })
          .exactOptional(),
        lookup_from: z
          .union([LookupLocationSchema, z.any().nullable()])
          .default(null)
          .meta({
            description:
              "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: QueryResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsQueryBatch: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        searches: z.array(QueryRequestSchema),
        on_error: z
          .union([BatchErrorModeSchema, z.any().nullable()])
          .meta({
            description:
              'What to do if one of the queries in the batch fails. Default: `fail_batch`',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: z.array(QueryResponseSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsQueryGroups: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        shard_key: z.union([ShardKeySelectorSchema, z.any().nullable()]).exactOptional(),
        prefetch: z
          .union([PrefetchSchema, z.array(PrefetchSchema), z.any().nullable()])
          .default(null)
          .meta({
            description:
              'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
          })
          .exactOptional(),
        query: z
          .union([QueryInterfaceSchema, z.any().nullable()])
          .meta({
            description:
              'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
          })
          .exactOptional(),
        using: z
          .string()
          .nullable()
          .meta({
            description:
              'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
          })
          .exactOptional(),
        filter: z
          .union([FilterSchema, z.any().nullable()])
          .meta({
            description:
              'Filter conditions - return only those points that satisfy the specified conditions.',
          })
          .exactOptional(),
        params: z
          .union([SearchParamsSchema, z.any().nullable()])
          .meta({ description: 'Search params for when there is no prefetch' })
          .exactOptional(),
        score_threshold: z
          .float32()
          .nullable()
          .meta({ description: 'Return points with scores better than this threshold.' })
          .exactOptional(),
        with_vector: z
          .union([WithVectorSchema, z.any().nullable()])
          .meta({
            description:
              'Options for specifying which vectors to include into the response. Default is false.',
          })
          .exactOptional(),
        with_payload: z
          .union([WithPayloadInterfaceSchema, z.any().nullable()])
          .meta({
            description:
              'Options for specifying which payload to include or not. Default is false.',
          })
          .exactOptional(),
        lookup_from: z
          .union([LookupLocationSchema, z.any().nullable()])
          .default(null)
          .meta({
            description:
              "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
          })
          .exactOptional(),
        group_by: z
          .string()
          .min(1)
          .meta({
            description:
              'Payload field to group by, must be a string or number field. If the field contains more than 1 value, all values will be used for grouping. One point can be in multiple groups.',
          }),
        group_size: z
          .int()
          .min(1)
          .nullable()
          .meta({ description: 'Maximum amount of points to return per group. Default is 3.' })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .nullable()
          .meta({ description: 'Maximum amount of groups to return. Default is 10.' })
          .exactOptional(),
        with_lookup: z
          .union([WithLookupInterfaceSchema, z.any().nullable()])
          .meta({ description: 'Look for points in another collection using the group ids' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: GroupsResultSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsSearchMatrixPairs: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        shard_key: z
          .union([ShardKeySelectorSchema, z.any().nullable()])
          .meta({
            description:
              'Specify in which shards to look for the points, if not specified - look in all shards',
          })
          .exactOptional(),
        filter: z
          .union([FilterSchema, z.any().nullable()])
          .meta({ description: 'Look only for points which satisfies this conditions' })
          .exactOptional(),
        sample: z
          .int()
          .min(2)
          .nullable()
          .meta({ description: 'How many points to select and search within. Default is 10.' })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .nullable()
          .meta({ description: 'How many neighbours per sample to find. Default is 3.' })
          .exactOptional(),
        using: z
          .string()
          .nullable()
          .meta({
            description:
              'Define which vector name to use for querying. If missing, the default vector is used.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: SearchMatrixPairsResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionNamePointsSearchMatrixOffsets: t.procedure
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z.int().min(1).exactOptional(),
        shard_key: z
          .union([ShardKeySelectorSchema, z.any().nullable()])
          .meta({
            description:
              'Specify in which shards to look for the points, if not specified - look in all shards',
          })
          .exactOptional(),
        filter: z
          .union([FilterSchema, z.any().nullable()])
          .meta({ description: 'Look only for points which satisfies this conditions' })
          .exactOptional(),
        sample: z
          .int()
          .min(2)
          .nullable()
          .meta({ description: 'How many points to select and search within. Default is 10.' })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .nullable()
          .meta({ description: 'How many neighbours per sample to find. Default is 3.' })
          .exactOptional(),
        using: z
          .string()
          .nullable()
          .meta({
            description:
              'Define which vector name to use for querying. If missing, the default vector is used.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: SearchMatrixOffsetsResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
