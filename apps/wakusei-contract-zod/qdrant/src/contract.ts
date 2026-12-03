import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AliasOperationsSchema,
  BatchErrorModeSchema,
  ClusterStatusSchema,
  CollectionClusterInfoSchema,
  CollectionExistenceSchema,
  CollectionInfoSchema,
  CollectionParamsDiffSchema,
  CollectionsAliasesResponseSchema,
  CollectionsResponseSchema,
  CountResultSchema,
  DistributedTelemetryDataSchema,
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
  PointVectorsSchema,
  PrefetchSchema,
  QuantizationConfigDiffSchema,
  QuantizationConfigSchema,
  QueryInterfaceSchema,
  QueryRequestSchema,
  QueryResponseSchema,
  QuotaStatusSchema,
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
  TelemetryDataSchema,
  UpdateOperationSchema,
  UpdateResultSchema,
  UsageSchema,
  VectorsConfigDiffSchema,
  VectorsConfigSchema,
  VersionInfoSchema,
  WalConfigDiffSchema,
  WithLookupInterfaceSchema,
  WithPayloadInterfaceSchema,
  WithVectorSchema,
  WriteOrderingSchema,
} from './components'

export const contract = {
  getCollectionsCollectionNameShards: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_name}/shards',
      tags: ['Distributed'],
      summary: 'List shard keys',
      successDescription: 'successful operation',
    })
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
    ),
  putCollectionsCollectionNameShards: oc
    .route({
      method: 'PUT',
      path: '/collections/{collection_name}/shards',
      tags: ['Distributed'],
      summary: 'Create shard key',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  postCollectionsCollectionNameShardsDelete: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/shards/delete',
      tags: ['Distributed'],
      summary: 'Delete shard key',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['Service'],
      summary: 'Returns information about the running Qdrant instance',
      description:
        'Returns information about the running Qdrant instance like version and commit id',
      successDescription: 'Qdrant server version information',
    })
    .output(VersionInfoSchema),
  getTelemetry: oc
    .route({
      method: 'GET',
      path: '/telemetry',
      tags: ['Service'],
      summary: 'Collect telemetry data',
      description:
        'Collect telemetry data including app info, system info, collections info, cluster info, configs and statistics',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        anonymize: z.stringbool().exactOptional(),
        details_level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        per_collection: z.stringbool().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(60)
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
        result: TelemetryDataSchema.exactOptional(),
      }),
    ),
  getMetrics: oc
    .route({
      method: 'GET',
      path: '/metrics',
      tags: ['Service'],
      summary: 'Collect Prometheus metrics data',
      description:
        'Collect metrics data including app info, collections info, cluster info and statistics',
      successDescription: 'Metrics data in Prometheus format',
    })
    .input(
      z.object({
        anonymize: z.stringbool().exactOptional(),
        per_collection: z.stringbool().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(60)
          .exactOptional(),
      }),
    ),
  getHealthz: oc.route({
    method: 'GET',
    path: '/healthz',
    tags: ['Service'],
    summary: 'Kubernetes healthz endpoint',
    description:
      'Liveness-style health check. Returns 200 as soon as the HTTP API is serving requests. It does not inspect collections, shards or consensus state, and is identical to `/livez`. Use it only to detect whether the process is up and responsive.',
    successDescription: 'Healthz response',
  }),
  getLivez: oc.route({
    method: 'GET',
    path: '/livez',
    tags: ['Service'],
    summary: 'Kubernetes livez endpoint',
    description:
      'Kubernetes liveness probe. Returns 200 as soon as the HTTP API is serving requests. It does not inspect collections, shards or consensus state, and is identical to `/healthz`. A failure indicates the process is unresponsive and should be restarted.',
    successDescription: 'Healthz response',
  }),
  getReadyz: oc.route({
    method: 'GET',
    path: '/readyz',
    tags: ['Service'],
    summary: 'Kubernetes readyz endpoint',
    description:
      'Kubernetes readiness probe. Checks the instance and waits out pending data operations to see when it can start accepting traffic. In a distributed deployment it returns 200 only once the node has caught up with the cluster consensus commit and its local shards are healthy; otherwise it returns 503. In a single-node deployment it always returns 200 once the API is up. Use it to decide when to route traffic to the instance.',
    successDescription: 'The instance is ready to accept traffic',
  }),
  getIssues: oc
    .route({
      method: 'GET',
      path: '/issues',
      tags: ['Beta'],
      summary: 'Get issues',
      description: 'Get a report of performance issues and configuration suggestions',
      successDescription: 'Successful response',
    })
    .output(z.object({})),
  deleteIssues: oc
    .route({
      method: 'DELETE',
      path: '/issues',
      tags: ['Beta'],
      summary: 'Clear issues',
      description: 'Removes all issues reported so far',
      successDescription: 'successful operation',
    })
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
    ),
  getCluster: oc
    .route({
      method: 'GET',
      path: '/cluster',
      tags: ['Distributed'],
      summary: 'Get cluster status info',
      description: 'Get information about the current state and composition of the cluster',
      successDescription: 'successful operation',
    })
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
        result: ClusterStatusSchema.exactOptional(),
      }),
    ),
  getClusterTelemetry: oc
    .route({
      method: 'GET',
      path: '/cluster/telemetry',
      tags: ['Distributed'],
      summary: 'Collect cluster telemetry data',
      description:
        'Get telemetry data, from the point of view of the cluster. This includes peers info, collections info, shard transfers, and resharding status',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        details_level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(60)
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
        result: DistributedTelemetryDataSchema.exactOptional(),
      }),
    ),
  postClusterRecover: oc
    .route({
      method: 'POST',
      path: '/cluster/recover',
      tags: ['Distributed'],
      summary: 'Tries to recover current peer Raft state.',
      successDescription: 'successful operation',
    })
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
    ),
  deleteClusterPeerPeerId: oc
    .route({
      method: 'DELETE',
      path: '/cluster/peer/{peer_id}',
      tags: ['Distributed'],
      summary: 'Remove peer from the cluster',
      description:
        'Tries to remove peer from the cluster. Will return an error if peer has shards on it.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        peer_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        force: z.stringbool().default(false).exactOptional(),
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
    ),
  getQuotas: oc
    .route({
      method: 'GET',
      path: '/quotas',
      tags: ['Quotas'],
      summary: 'Get global quotas',
      description:
        'Get the cluster-wide resource quota configuration, together with the current utilization it is measured against.\nThe configuration is the same on every peer, but the reported utilization is for the node serving this request only -\nmemory and disk are node-local, so query each peer to see where the whole cluster stands.\n',
      successDescription: 'successful operation',
    })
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
        result: QuotaStatusSchema.exactOptional(),
      }),
    ),
  putQuotas: oc
    .route({
      method: 'PUT',
      path: '/quotas',
      tags: ['Quotas'],
      summary: 'Set global quotas',
      description:
        'Replace the cluster-wide resource quota configuration. The new configuration is propagated to every peer through consensus and persisted, so it survives restarts',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        wait: z.stringbool().default(false).exactOptional(),
        enabled: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether the limits below are enforced.' })
          .exactOptional(),
        max_resident_memory_percent: z
          .int()
          .min(1)
          .max(100)
          .nullable()
          .meta({
            description:
              'Reject memory-consuming updates once process resident memory reaches this percentage of total system memory (or of the cgroup limit, if one applies).',
          })
          .exactOptional(),
        max_disk_usage_percent: z
          .int()
          .min(1)
          .max(100)
          .nullable()
          .meta({
            description:
              'Reject disk-consuming updates once the filesystem hosting the storage directory is filled to this percentage of its capacity.',
          })
          .exactOptional(),
        release_margin_percent: z
          .int()
          .min(0)
          .max(100)
          .nullable()
          .meta({
            description:
              'How many percentage points below its limit a resource has to fall before this node starts accepting work again.\n\nWithout a margin, a resource resting on its limit crosses it in both directions on the noise between two readings, putting the node in and out of service each time — and restarting a shard recovery with it. Raise it where usage is volatile; `0` disables the margin and releases as soon as usage is back under the limit.\n\nUnset leaves the built-in default in force, so a config written today does not pin a number that a later release may want to revise.',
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
    ),
  getCollections: oc
    .route({
      method: 'GET',
      path: '/collections',
      tags: ['Collections'],
      summary: 'List collections',
      description: 'Get list name of all existing collections',
      successDescription: 'successful operation',
    })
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
    ),
  getCollectionsCollectionName: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_name}',
      tags: ['Collections'],
      summary: 'Collection info',
      description: 'Get detailed information about specified existing collection',
      successDescription: 'successful operation',
    })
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
    ),
  putCollectionsCollectionName: oc
    .route({
      method: 'PUT',
      path: '/collections/{collection_name}',
      tags: ['Collections'],
      summary: 'Create collection',
      description: 'Create new collection with given parameters',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  deleteCollectionsCollectionName: oc
    .route({
      method: 'DELETE',
      path: '/collections/{collection_name}',
      tags: ['Collections'],
      summary: 'Delete collection',
      description: 'Drop collection and all associated data',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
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
    ),
  patchCollectionsCollectionName: oc
    .route({
      method: 'PATCH',
      path: '/collections/{collection_name}',
      tags: ['Collections'],
      summary: 'Update collection parameters',
      description: 'Update parameters of the existing collection',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  postCollectionsAliases: oc
    .route({
      method: 'POST',
      path: '/collections/aliases',
      tags: ['Aliases'],
      summary: 'Update aliases of the collections',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  putCollectionsCollectionNameIndex: oc
    .route({
      method: 'PUT',
      path: '/collections/{collection_name}/index',
      tags: ['Indexes'],
      summary: 'Create index for field in collection',
      description: 'Create index for field in collection',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.stringbool().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  getCollectionsCollectionNameExists: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_name}/exists',
      tags: ['Collections'],
      summary: 'Check the existence of a collection',
      description: 'Returns "true" if the given collection name exists, and "false" otherwise',
      successDescription: 'successful operation',
    })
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
    ),
  deleteCollectionsCollectionNameIndexFieldName: oc
    .route({
      method: 'DELETE',
      path: '/collections/{collection_name}/index/{field_name}',
      tags: ['Indexes'],
      summary: 'Delete index for field in collection',
      description: 'Delete field index for collection',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        field_name: z.string(),
        wait: z.stringbool().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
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
    ),
  putCollectionsCollectionNameVectorsVectorName: oc
    .route({
      method: 'PUT',
      path: '/collections/{collection_name}/vectors/{vector_name}',
      tags: ['Collections'],
      summary: 'Create named vector',
      description: 'Create a new named vector on an existing collection',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        vector_name: z.string(),
        wait: z.stringbool().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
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
    ),
  deleteCollectionsCollectionNameVectorsVectorName: oc
    .route({
      method: 'DELETE',
      path: '/collections/{collection_name}/vectors/{vector_name}',
      tags: ['Collections'],
      summary: 'Delete named vector',
      description: 'Delete a named vector from a collection',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        vector_name: z.string(),
        wait: z.stringbool().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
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
    ),
  getCollectionsCollectionNameCluster: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_name}/cluster',
      tags: ['Distributed'],
      summary: 'Collection cluster info',
      description: 'Get cluster information for a collection',
      successDescription: 'successful operation',
    })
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
    ),
  postCollectionsCollectionNameCluster: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/cluster',
      tags: ['Distributed'],
      summary: 'Update collection cluster setup',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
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
    ),
  getCollectionsCollectionNameOptimizations: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_name}/optimizations',
      tags: ['Collections'],
      summary: 'Get optimization progress',
      description: 'Get progress of ongoing and completed optimizations for a collection',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        with: z.string().exactOptional(),
        completed_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(16)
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
        result: OptimizationsResponseSchema.exactOptional(),
      }),
    ),
  getCollectionsCollectionNameAliases: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_name}/aliases',
      tags: ['Aliases'],
      summary: 'List aliases for collection',
      description: 'Get list of all aliases for a collection',
      successDescription: 'successful operation',
    })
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
    ),
  getAliases: oc
    .route({
      method: 'GET',
      path: '/aliases',
      tags: ['Aliases'],
      summary: 'List collections aliases',
      description: 'Get list of all existing collections aliases',
      successDescription: 'successful operation',
    })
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
    ),
  postCollectionsCollectionNameSnapshotsUpload: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/snapshots/upload',
      tags: ['Snapshots'],
      summary: 'Recover from an uploaded snapshot',
      description:
        'Recover local collection data from an uploaded snapshot. This will overwrite any data, stored on this node, for the collection. If collection does not exist - it will be created.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.stringbool().exactOptional(),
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
    ),
  putCollectionsCollectionNameSnapshotsRecover: oc
    .route({
      method: 'PUT',
      path: '/collections/{collection_name}/snapshots/recover',
      tags: ['Snapshots'],
      summary: 'Recover from a snapshot',
      description:
        'Recover local collection data from a snapshot. This will overwrite any data, stored on this node, for the collection. If collection does not exist - it will be created.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.stringbool().exactOptional(),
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
    ),
  getCollectionsCollectionNameSnapshots: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_name}/snapshots',
      tags: ['Snapshots'],
      summary: 'List collection snapshots',
      description: 'Get list of snapshots for a collection',
      successDescription: 'successful operation',
    })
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
    ),
  postCollectionsCollectionNameSnapshots: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/snapshots',
      tags: ['Snapshots'],
      summary: 'Create collection snapshot',
      description: 'Create new snapshot for a collection',
      successDescription: 'successful operation',
    })
    .input(z.object({ collection_name: z.string(), wait: z.stringbool().exactOptional() }))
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
    ),
  getCollectionsCollectionNameSnapshotsSnapshotName: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_name}/snapshots/{snapshot_name}',
      tags: ['Snapshots'],
      summary: 'Download collection snapshot',
      description: 'Download specified snapshot from a collection as a file',
      successDescription: 'Snapshot file',
    })
    .input(z.object({ collection_name: z.string(), snapshot_name: z.string() })),
  deleteCollectionsCollectionNameSnapshotsSnapshotName: oc
    .route({
      method: 'DELETE',
      path: '/collections/{collection_name}/snapshots/{snapshot_name}',
      tags: ['Snapshots'],
      summary: 'Delete collection snapshot',
      description: 'Delete snapshot for a collection',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        snapshot_name: z.string(),
        wait: z.stringbool().exactOptional(),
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
    ),
  getSnapshots: oc
    .route({
      method: 'GET',
      path: '/snapshots',
      tags: ['Snapshots'],
      summary: 'List of storage snapshots',
      description: 'Get list of snapshots of the whole storage',
      successDescription: 'successful operation',
    })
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
    ),
  postSnapshots: oc
    .route({
      method: 'POST',
      path: '/snapshots',
      tags: ['Snapshots'],
      summary: 'Create storage snapshot',
      description: 'Create new snapshot of the whole storage',
      successDescription: 'successful operation',
    })
    .input(z.object({ wait: z.stringbool().exactOptional() }))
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
    ),
  getSnapshotsSnapshotName: oc
    .route({
      method: 'GET',
      path: '/snapshots/{snapshot_name}',
      tags: ['Snapshots'],
      summary: 'Download storage snapshot',
      description: 'Download specified snapshot of the whole storage as a file',
      successDescription: 'Snapshot file',
    })
    .input(z.object({ snapshot_name: z.string() })),
  deleteSnapshotsSnapshotName: oc
    .route({
      method: 'DELETE',
      path: '/snapshots/{snapshot_name}',
      tags: ['Snapshots'],
      summary: 'Delete storage snapshot',
      description: 'Delete snapshot of the whole storage',
      successDescription: 'successful operation',
    })
    .input(z.object({ snapshot_name: z.string(), wait: z.stringbool().exactOptional() }))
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
    ),
  getCollectionsCollectionNameShardsShardIdSnapshot: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_name}/shards/{shard_id}/snapshot',
      tags: ['Snapshots'],
      summary: 'Download shard snapshot',
      description: 'Stream the current state of a shard as a snapshot file',
      successDescription: 'Snapshot file',
    })
    .input(
      z.object({
        collection_name: z.string(),
        shard_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  postCollectionsCollectionNameShardsShardIdSnapshotsUpload: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/shards/{shard_id}/snapshots/upload',
      tags: ['Snapshots'],
      summary: 'Recover shard from an uploaded snapshot',
      description:
        'Recover shard of a local collection from an uploaded snapshot. This will overwrite any data, stored on this node, for the collection shard.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        shard_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        wait: z.stringbool().exactOptional(),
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
    ),
  putCollectionsCollectionNameShardsShardIdSnapshotsRecover: oc
    .route({
      method: 'PUT',
      path: '/collections/{collection_name}/shards/{shard_id}/snapshots/recover',
      tags: ['Snapshots'],
      summary: 'Recover from a snapshot',
      description:
        'Recover shard of a local collection data from a snapshot. This will overwrite any data, stored in this shard, for the collection.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        shard_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        wait: z.stringbool().exactOptional(),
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
    ),
  getCollectionsCollectionNameShardsShardIdSnapshots: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_name}/shards/{shard_id}/snapshots',
      tags: ['Snapshots'],
      summary: 'List shards snapshots for a collection',
      description: 'Get list of snapshots for a shard of a collection',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        shard_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
        result: z.array(SnapshotDescriptionSchema).exactOptional(),
      }),
    ),
  postCollectionsCollectionNameShardsShardIdSnapshots: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/shards/{shard_id}/snapshots',
      tags: ['Snapshots'],
      summary: 'Create shard snapshot',
      description: 'Create new snapshot of a shard for a collection',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        shard_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        wait: z.stringbool().exactOptional(),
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
    ),
  getCollectionsCollectionNameShardsShardIdSnapshotsSnapshotName: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_name}/shards/{shard_id}/snapshots/{snapshot_name}',
      tags: ['Snapshots'],
      summary: 'Download collection snapshot',
      description: 'Download specified snapshot of a shard from a collection as a file',
      successDescription: 'Snapshot file',
    })
    .input(
      z.object({
        collection_name: z.string(),
        shard_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        snapshot_name: z.string(),
      }),
    ),
  deleteCollectionsCollectionNameShardsShardIdSnapshotsSnapshotName: oc
    .route({
      method: 'DELETE',
      path: '/collections/{collection_name}/shards/{shard_id}/snapshots/{snapshot_name}',
      tags: ['Snapshots'],
      summary: 'Delete shard snapshot',
      description: 'Delete snapshot of a shard for a collection',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        shard_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        snapshot_name: z.string(),
        wait: z.stringbool().exactOptional(),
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
    ),
  getCollectionsCollectionNamePointsId: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_name}/points/{id}',
      tags: ['Points'],
      summary: 'Get point',
      description: 'Retrieve full information of single point by id',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        id: ExtendedPointIdSchema,
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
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
        result: RecordSchema.exactOptional(),
      }),
    ),
  postCollectionsCollectionNamePoints: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/points',
      tags: ['Points'],
      summary: 'Get points',
      description: 'Retrieve multiple points by specified IDs',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  putCollectionsCollectionNamePoints: oc
    .route({
      method: 'PUT',
      path: '/collections/{collection_name}/points',
      tags: ['Points'],
      summary: 'Upsert points',
      description:
        'Perform insert + updates on points. If point with given ID already exists - it will be overwritten.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.stringbool().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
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
    ),
  postCollectionsCollectionNamePointsDelete: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/points/delete',
      tags: ['Points'],
      summary: 'Delete points',
      description: 'Delete points',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.stringbool().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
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
    ),
  putCollectionsCollectionNamePointsVectors: oc
    .route({
      method: 'PUT',
      path: '/collections/{collection_name}/points/vectors',
      tags: ['Points'],
      summary: 'Update vectors',
      description: 'Update specified named vectors on points, keep unspecified vectors intact.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.stringbool().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  postCollectionsCollectionNamePointsVectorsDelete: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/points/vectors/delete',
      tags: ['Points'],
      summary: 'Delete vectors',
      description: 'Delete named vectors from the given points.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.stringbool().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  postCollectionsCollectionNamePointsPayload: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/points/payload',
      tags: ['Points'],
      summary: 'Set payload',
      description: 'Set payload values for points',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.stringbool().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  putCollectionsCollectionNamePointsPayload: oc
    .route({
      method: 'PUT',
      path: '/collections/{collection_name}/points/payload',
      tags: ['Points'],
      summary: 'Overwrite payload',
      description: 'Replace full payload of points with new one',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.stringbool().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  postCollectionsCollectionNamePointsPayloadDelete: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/points/payload/delete',
      tags: ['Points'],
      summary: 'Delete payload',
      description: 'Delete specified key payload for points',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.stringbool().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  postCollectionsCollectionNamePointsPayloadClear: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/points/payload/clear',
      tags: ['Points'],
      summary: 'Clear payload',
      description: 'Remove all payload for specified points',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.stringbool().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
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
    ),
  postCollectionsCollectionNamePointsBatch: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/points/batch',
      tags: ['Points'],
      summary: 'Batch update points',
      description: 'Apply a series of update operations for points, vectors and payloads',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        wait: z.stringbool().exactOptional(),
        ordering: WriteOrderingSchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  postCollectionsCollectionNamePointsScroll: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/points/scroll',
      tags: ['Points'],
      summary: 'Scroll points',
      description:
        'Scroll request - paginate over all points which matches given filtering condition',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  postCollectionsCollectionNamePointsCount: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/points/count',
      tags: ['Points'],
      summary: 'Count points',
      description: 'Count points which matches given filtering condition',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  postCollectionsCollectionNameFacet: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/facet',
      tags: ['Points'],
      summary: 'Facet a payload key with a given filter.',
      description:
        'Count points that satisfy the given filter for each unique value of a payload key.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  postCollectionsCollectionNamePointsQuery: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/points/query',
      tags: ['Search'],
      summary: 'Query points',
      description:
        'Universally query points. This endpoint covers all capabilities of search, recommend, discover, filters. But also enables hybrid and multi-stage queries.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  postCollectionsCollectionNamePointsQueryBatch: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/points/query/batch',
      tags: ['Search'],
      summary: 'Query points in batch',
      description:
        'Universally query points in batch. This endpoint covers all capabilities of search, recommend, discover, filters. But also enables hybrid and multi-stage queries.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  postCollectionsCollectionNamePointsQueryGroups: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/points/query/groups',
      tags: ['Search'],
      summary: 'Query points, grouped by a given payload field',
      description: 'Universally query points, grouped by a given payload field',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  postCollectionsCollectionNamePointsSearchMatrixPairs: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/points/search/matrix/pairs',
      tags: ['Search'],
      summary: 'Search points matrix distance pairs',
      description: 'Compute distance matrix for sampled points with a pair based output format',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
  postCollectionsCollectionNamePointsSearchMatrixOffsets: oc
    .route({
      method: 'POST',
      path: '/collections/{collection_name}/points/search/matrix/offsets',
      tags: ['Search'],
      summary: 'Search points matrix distance offsets',
      description: 'Compute distance matrix for sampled points with an offset based output format',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        collection_name: z.string(),
        consistency: ReadConsistencySchema.exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
    ),
}
