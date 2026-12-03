import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ collection_name: type('string') }))
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': ShardKeysResponseSchema,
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
      type({
        collection_name: type('string'),
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        shard_key: ShardKeySchema,
        'shards_number?': type(
          'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 | null',
        ).describe(
          'How many shards to create for this key If not specified, will use the default value from config',
        ),
        'replication_factor?': type(
          'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 | null',
        ).describe(
          'How many replicas to create for each shard If not specified, will use the default value from config',
        ),
        'placement?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          ).array(),
        )
          .or('null')
          .describe(
            'Placement of shards for this key List of peer ids, that can be used to place shards for this key If not specified, will be randomly placed among all peers',
          ),
        'initial_state?': type(ReplicaStateSchema)
          .or('unknown | null')
          .describe(
            'Initial state of the shards for this key If not specified, will be `Initializing` first and then `Active` Warning: do not change this unless you know what you are doing',
          ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
      type({
        collection_name: type('string'),
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        shard_key: ShardKeySchema,
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
      type({
        'anonymize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'details_level?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'per_collection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': TelemetryDataSchema,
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
      type({
        'anonymize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'per_collection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
    .output(type({})),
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
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': ClusterStatusSchema,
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
      type({
        'details_level?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': DistributedTelemetryDataSchema,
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
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
      type({
        peer_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': QuotaStatusSchema,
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
      type({
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enabled?': type('boolean').describe('Whether the limits below are enforced.'),
        'max_resident_memory_percent?': type(
          'number.integer >= 1 & number.integer <= 100 | null',
        ).describe(
          'Reject memory-consuming updates once process resident memory reaches this percentage of total system memory (or of the cgroup limit, if one applies).',
        ),
        'max_disk_usage_percent?': type(
          'number.integer >= 1 & number.integer <= 100 | null',
        ).describe(
          'Reject disk-consuming updates once the filesystem hosting the storage directory is filled to this percentage of its capacity.',
        ),
        'release_margin_percent?': type(
          'number.integer >= 0 & number.integer <= 100 | null',
        ).describe(
          'How many percentage points below its limit a resource has to fall before this node starts accepting work again.\n\nWithout a margin, a resource resting on its limit crosses it in both directions on the noise between two readings, putting the node in and out of service each time — and restarting a shard recovery with it. Raise it where usage is volatile; `0` disables the margin and releases as soon as usage is back under the limit.\n\nUnset leaves the built-in default in force, so a config written today does not pin a number that a later release may want to revise.',
        ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': CollectionsResponseSchema,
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
    .input(type({ collection_name: type('string') }))
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': CollectionInfoSchema,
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
      type({
        collection_name: type('string'),
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'vectors?': VectorsConfigSchema,
        'shard_number?': type(
          'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 | null',
        ).describe(
          'For auto sharding: Number of shards in collection. - If not specified, selected automatically - Minimum is 1\n\nFor custom sharding: Number of shards in collection per shard group. - Default is 1, meaning that each shard key will be mapped to a single shard - Minimum is 1',
        ),
        'sharding_method?': type(ShardingMethodSchema)
          .or('unknown | null')
          .describe(
            'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
          ),
        'replication_factor?': type(
          'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 | null',
        ).describe('Number of shards replicas. Default is 1 Minimum is 1'),
        'write_consistency_factor?': type(
          'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 1 | null',
        ).describe(
          'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
        ),
        'on_disk_payload?': type('boolean | null').describe(
          "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
        ),
        'payload?': type(PayloadStorageParamsSchema)
          .or('unknown | null')
          .describe('Configuration of the payload storage'),
        'id_tracker?': type(IdTrackerParamsSchema)
          .or('unknown | null')
          .describe('Configuration of the point id tracker'),
        'hnsw_config?': type(HnswConfigDiffSchema)
          .or('unknown | null')
          .describe(
            'Custom params for HNSW index. If none - values from service configuration file are used.',
          ),
        'wal_config?': type(WalConfigDiffSchema)
          .or('unknown | null')
          .describe(
            'Custom params for WAL. If none - values from service configuration file are used.',
          ),
        'optimizers_config?': type(OptimizersConfigDiffSchema)
          .or('unknown | null')
          .describe(
            'Custom params for Optimizers.  If none - values from service configuration file are used.',
          ),
        'quantization_config?': type(QuantizationConfigSchema)
          .or('unknown | null')
          .describe('Quantization parameters. If none - quantization is disabled.'),
        'sparse_vectors?': type(type({ '[string]': SparseVectorParamsSchema }))
          .or('null')
          .describe('Sparse vector data config.'),
        'strict_mode_config?': type(StrictModeConfigSchema)
          .or('unknown | null')
          .describe('Strict-mode config.'),
        'metadata?': type(PayloadSchema)
          .or('unknown | null')
          .describe(
            'Arbitrary JSON metadata for the collection This can be used to store application-specific information such as creation time, migration data, inference model info, etc.',
          ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
      type({
        collection_name: type('string'),
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
      type({
        collection_name: type('string'),
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'vectors?': type(VectorsConfigDiffSchema)
          .or('unknown | null')
          .describe(
            'Map of vector data parameters to update for each named vector. To update parameters in a collection having a single unnamed vector, use an empty string as name.',
          ),
        'optimizers_config?': type(OptimizersConfigDiffSchema)
          .or('unknown | null')
          .describe(
            'Custom params for Optimizers.  If none - it is left unchanged. This operation is blocking, it will only proceed once all current optimizations are complete',
          ),
        'params?': type(CollectionParamsDiffSchema)
          .or('unknown | null')
          .describe('Collection base params. If none - it is left unchanged.'),
        'hnsw_config?': type(HnswConfigDiffSchema)
          .or('unknown | null')
          .describe(
            'HNSW parameters to update for the collection index. If none - it is left unchanged.',
          ),
        'quantization_config?': type(QuantizationConfigDiffSchema)
          .or('unknown | null')
          .describe('Quantization parameters to update. If none - it is left unchanged.'),
        'sparse_vectors?': type(SparseVectorsConfigSchema)
          .or('unknown | null')
          .describe('Map of sparse vector data parameters to update for each sparse vector.'),
        'strict_mode_config?': type(StrictModeConfigSchema).or('unknown | null'),
        'metadata?': type(PayloadSchema)
          .or('unknown | null')
          .describe(
            'Metadata to update for the collection. If provided, this will merge with existing metadata. Individual keys can be removed by setting their value to `null`.',
          ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
      type({
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        actions: type(AliasOperationsSchema).array(),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
      type({
        collection_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': WriteOrderingSchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        field_name: type('string'),
        'field_schema?': type(PayloadFieldSchemaSchema).or('unknown | null'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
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
    .input(type({ collection_name: type('string') }))
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': CollectionExistenceSchema,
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
      type({
        collection_name: type('string'),
        field_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': WriteOrderingSchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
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
      type({
        collection_name: type('string'),
        vector_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': WriteOrderingSchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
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
      type({
        collection_name: type('string'),
        vector_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': WriteOrderingSchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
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
    .input(type({ collection_name: type('string') }))
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': CollectionClusterInfoSchema,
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
      type({
        collection_name: type('string'),
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
      type({
        collection_name: type('string'),
        'with?': type('string'),
        'completed_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': OptimizationsResponseSchema,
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
    .input(type({ collection_name: type('string') }))
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': CollectionsAliasesResponseSchema,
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
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': CollectionsAliasesResponseSchema,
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
      type({
        collection_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'priority?': SnapshotPrioritySchema,
        'checksum?': type('string'),
      }),
    )
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
      type({
        collection_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        location: type('string.url').describe(
          'Examples: - URL `http://localhost:8080/collections/my_collection/snapshots/my_snapshot` - Local path `file:///qdrant/snapshots/test_collection-2022-08-04-10-49-10.snapshot`',
        ),
        'priority?': type(SnapshotPrioritySchema)
          .or('unknown | null')
          .describe(
            'Defines which data should be used as a source of truth if there are other replicas in the cluster. If set to `Snapshot`, the snapshot will be used as a source of truth, and the current state will be overwritten. If set to `Replica`, the current state will be used as a source of truth, and after recovery it will be synchronized from other replicas.',
          ),
        'checksum?': type('string | null').describe(
          'Optional SHA256 checksum to verify snapshot integrity before recovery.',
        ),
        'api_key?': type('string | null').describe(
          'Optional API key used when fetching the snapshot from a remote URL.',
        ),
      }),
    )
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
    .input(type({ collection_name: type('string') }))
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': type(SnapshotDescriptionSchema).array(),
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
    .input(
      type({
        collection_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': SnapshotDescriptionSchema,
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
    .input(type({ collection_name: type('string'), snapshot_name: type('string') })),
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
      type({
        collection_name: type('string'),
        snapshot_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': type(SnapshotDescriptionSchema).array(),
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
    .input(
      type({
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': SnapshotDescriptionSchema,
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
    .input(type({ snapshot_name: type('string') })),
  deleteSnapshotsSnapshotName: oc
    .route({
      method: 'DELETE',
      path: '/snapshots/{snapshot_name}',
      tags: ['Snapshots'],
      summary: 'Delete storage snapshot',
      description: 'Delete snapshot of the whole storage',
      successDescription: 'successful operation',
    })
    .input(
      type({
        snapshot_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
      type({
        collection_name: type('string'),
        shard_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        collection_name: type('string'),
        shard_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'priority?': SnapshotPrioritySchema,
        'checksum?': type('string'),
      }),
    )
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
      type({
        collection_name: type('string'),
        shard_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        location: ShardSnapshotLocationSchema,
        'priority?': type(SnapshotPrioritySchema).or('unknown | null'),
        'checksum?': type('string | null').describe(
          'Optional SHA256 checksum to verify snapshot integrity before recovery.',
        ),
        'api_key?': type('string | null').describe(
          'Optional API key used when fetching the snapshot from a remote URL.',
        ),
      }),
    )
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
      type({
        collection_name: type('string'),
        shard_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': type(SnapshotDescriptionSchema).array(),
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
      type({
        collection_name: type('string'),
        shard_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': SnapshotDescriptionSchema,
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
      type({
        collection_name: type('string'),
        shard_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        snapshot_name: type('string'),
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
      type({
        collection_name: type('string'),
        shard_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        snapshot_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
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
      type({
        collection_name: type('string'),
        id: ExtendedPointIdSchema,
        'consistency?': ReadConsistencySchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': RecordSchema,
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
      type({
        collection_name: type('string'),
        'consistency?': ReadConsistencySchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'shard_key?': type(ShardKeySelectorSchema)
          .or('unknown | null')
          .describe(
            'Specify in which shards to look for the points, if not specified - look in all shards',
          ),
        ids: type(ExtendedPointIdSchema).array().describe('Look for points with ids'),
        'with_payload?': type(WithPayloadInterfaceSchema)
          .or('unknown | null')
          .describe('Select which payload to return with the response. Default is true.'),
        'with_vector?': WithVectorSchema,
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': type(RecordSchema).array(),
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
      type({
        collection_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': WriteOrderingSchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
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
      type({
        collection_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': WriteOrderingSchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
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
      type({
        collection_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': WriteOrderingSchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        points: type(type(PointVectorsSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('Points with named vectors'),
        'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
        'update_filter?': type(FilterSchema).or('unknown | null'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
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
      type({
        collection_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': WriteOrderingSchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'points?': type(type(ExtendedPointIdSchema).array())
          .or('null')
          .describe('Deletes values from each point in this list'),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe('Deletes values from points that satisfy this filter condition'),
        vector: type('string[]')
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Vector names'),
        'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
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
      type({
        collection_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': WriteOrderingSchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        payload: PayloadSchema,
        'points?': type(type(ExtendedPointIdSchema).array())
          .or('null')
          .describe('Assigns payload to each point in this list'),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe('Assigns payload to each point that satisfy this filter condition'),
        'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
        'key?': type('string | null').describe(
          'Assigns payload to each point that satisfy this path of property',
        ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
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
      type({
        collection_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': WriteOrderingSchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        payload: PayloadSchema,
        'points?': type(type(ExtendedPointIdSchema).array())
          .or('null')
          .describe('Assigns payload to each point in this list'),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe('Assigns payload to each point that satisfy this filter condition'),
        'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
        'key?': type('string | null').describe(
          'Assigns payload to each point that satisfy this path of property',
        ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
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
      type({
        collection_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': WriteOrderingSchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        keys: type('string[]').describe('List of payload keys to remove from payload'),
        'points?': type(type(ExtendedPointIdSchema).array())
          .or('null')
          .describe('Deletes values from each point in this list'),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe('Deletes values from points that satisfy this filter condition'),
        'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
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
      type({
        collection_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': WriteOrderingSchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': UpdateResultSchema,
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
      type({
        collection_name: type('string'),
        'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': WriteOrderingSchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        operations: type(UpdateOperationSchema).array(),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': type(UpdateResultSchema).array(),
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
      type({
        collection_name: type('string'),
        'consistency?': ReadConsistencySchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'shard_key?': type(ShardKeySelectorSchema)
          .or('unknown | null')
          .describe(
            'Specify in which shards to look for the points, if not specified - look in all shards',
          ),
        'offset?': type(ExtendedPointIdSchema)
          .or('unknown | null')
          .describe('Start ID to read points from.'),
        'limit?': type('number.integer >= 1 | null').describe('Page size. Default: 10'),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe(
            'Look only for points which satisfies this conditions. If not provided - all points.',
          ),
        'with_payload?': type(WithPayloadInterfaceSchema)
          .or('unknown | null')
          .describe('Select which payload to return with the response. Default is true.'),
        'with_vector?': WithVectorSchema,
        'order_by?': type(OrderByInterfaceSchema)
          .or('unknown | null')
          .describe('Order the records by a payload field.'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': ScrollResultSchema,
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
      type({
        collection_name: type('string'),
        'consistency?': ReadConsistencySchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'shard_key?': type(ShardKeySelectorSchema)
          .or('unknown | null')
          .describe(
            'Specify in which shards to look for the points, if not specified - look in all shards',
          ),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe('Look only for points which satisfies this conditions'),
        'exact?': type('boolean').describe(
          'If true, count exact number of points. If false, count approximate number of points faster. Approximate count might be unreliable during the indexing process. Default: true',
        ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': CountResultSchema,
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
      type({
        collection_name: type('string'),
        'consistency?': ReadConsistencySchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
        key: type('string').describe('Payload key to use for faceting.'),
        'limit?': type('number.integer >= 1 | null').describe(
          'Max number of hits to return. Default is 10.',
        ),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe('Filter conditions - only consider points that satisfy these conditions.'),
        'exact?': type('boolean | null').describe(
          'Whether to do a more expensive exact count for each of the values in the facet. Default is false.',
        ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': FacetResponseSchema,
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
      type({
        collection_name: type('string'),
        'consistency?': ReadConsistencySchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
        'prefetch?': type(type(PrefetchSchema).or(type(PrefetchSchema).array()))
          .or('unknown | null')
          .describe(
            'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
          ),
        'query?': type(QueryInterfaceSchema)
          .or('unknown | null')
          .describe(
            'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
          ),
        'using?': type('string | null').describe(
          'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
        ),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe(
            'Filter conditions - return only those points that satisfy the specified conditions.',
          ),
        'params?': type(SearchParamsSchema)
          .or('unknown | null')
          .describe('Search params for when there is no prefetch'),
        'score_threshold?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe('Return points with scores better than this threshold.'),
        'limit?': type('number.integer >= 1 | null').describe(
          'Max number of points to return. Default is 10.',
        ),
        'offset?': type('number.integer >= 0 | null').describe(
          'Offset of the result. Skip this many points. Default is 0',
        ),
        'with_vector?': type(WithVectorSchema)
          .or('unknown | null')
          .describe(
            'Options for specifying which vectors to include into the response. Default is false.',
          ),
        'with_payload?': type(WithPayloadInterfaceSchema)
          .or('unknown | null')
          .describe('Options for specifying which payload to include or not. Default is false.'),
        'lookup_from?': type(LookupLocationSchema)
          .or('unknown | null')
          .describe(
            "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
          ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': QueryResponseSchema,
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
      type({
        collection_name: type('string'),
        'consistency?': ReadConsistencySchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        searches: type(QueryRequestSchema).array(),
        'on_error?': type(BatchErrorModeSchema)
          .or('unknown | null')
          .describe('What to do if one of the queries in the batch fails. Default: `fail_batch`'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': type(QueryResponseSchema).array(),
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
      type({
        collection_name: type('string'),
        'consistency?': ReadConsistencySchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'shard_key?': type(ShardKeySelectorSchema).or('unknown | null'),
        'prefetch?': type(type(PrefetchSchema).or(type(PrefetchSchema).array()))
          .or('unknown | null')
          .describe(
            'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
          ),
        'query?': type(QueryInterfaceSchema)
          .or('unknown | null')
          .describe(
            'Query to perform. If missing without prefetches, returns points ordered by their IDs.',
          ),
        'using?': type('string | null').describe(
          'Define which vector name to use for querying. If missing, the default vector is used. For a `text` query, the payload field whose text index to search.',
        ),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe(
            'Filter conditions - return only those points that satisfy the specified conditions.',
          ),
        'params?': type(SearchParamsSchema)
          .or('unknown | null')
          .describe('Search params for when there is no prefetch'),
        'score_threshold?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe('Return points with scores better than this threshold.'),
        'with_vector?': type(WithVectorSchema)
          .or('unknown | null')
          .describe(
            'Options for specifying which vectors to include into the response. Default is false.',
          ),
        'with_payload?': type(WithPayloadInterfaceSchema)
          .or('unknown | null')
          .describe('Options for specifying which payload to include or not. Default is false.'),
        'lookup_from?': type(LookupLocationSchema)
          .or('unknown | null')
          .describe(
            "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
          ),
        group_by: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Payload field to group by, must be a string or number field. If the field contains more than 1 value, all values will be used for grouping. One point can be in multiple groups.',
          ),
        'group_size?': type('number.integer >= 1 | null').describe(
          'Maximum amount of points to return per group. Default is 3.',
        ),
        'limit?': type('number.integer >= 1 | null').describe(
          'Maximum amount of groups to return. Default is 10.',
        ),
        'with_lookup?': type(WithLookupInterfaceSchema)
          .or('unknown | null')
          .describe('Look for points in another collection using the group ids'),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': GroupsResultSchema,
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
      type({
        collection_name: type('string'),
        'consistency?': ReadConsistencySchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'shard_key?': type(ShardKeySelectorSchema)
          .or('unknown | null')
          .describe(
            'Specify in which shards to look for the points, if not specified - look in all shards',
          ),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe('Look only for points which satisfies this conditions'),
        'sample?': type('number.integer >= 2 | null').describe(
          'How many points to select and search within. Default is 10.',
        ),
        'limit?': type('number.integer >= 1 | null').describe(
          'How many neighbours per sample to find. Default is 3.',
        ),
        'using?': type('string | null').describe(
          'Define which vector name to use for querying. If missing, the default vector is used.',
        ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': SearchMatrixPairsResponseSchema,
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
      type({
        collection_name: type('string'),
        'consistency?': ReadConsistencySchema,
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'shard_key?': type(ShardKeySelectorSchema)
          .or('unknown | null')
          .describe(
            'Specify in which shards to look for the points, if not specified - look in all shards',
          ),
        'filter?': type(FilterSchema)
          .or('unknown | null')
          .describe('Look only for points which satisfies this conditions'),
        'sample?': type('number.integer >= 2 | null').describe(
          'How many points to select and search within. Default is 10.',
        ),
        'limit?': type('number.integer >= 1 | null').describe(
          'How many neighbours per sample to find. Default is 3.',
        ),
        'using?': type('string | null').describe(
          'Define which vector name to use for querying. If missing, the default vector is used.',
        ),
      }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': SearchMatrixOffsetsResponseSchema,
      }),
    ),
}
