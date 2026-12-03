import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        collection_name: v.string(),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
      v.object({
        collection_name: v.string(),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
      v.object({
        anonymize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        details_level: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        per_collection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '60',
            ),
            v.metadata({ default: 60 }),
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
        result: v.optional(TelemetryDataSchema),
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
      v.object({
        anonymize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        per_collection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '60',
            ),
            v.metadata({ default: 60 }),
          ),
        ),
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
    .output(v.object({})),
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
        result: v.optional(ClusterStatusSchema),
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
      v.object({
        details_level: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '60',
            ),
            v.metadata({ default: 60 }),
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
        result: v.optional(DistributedTelemetryDataSchema),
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
      v.object({
        peer_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        force: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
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
        result: v.optional(QuotaStatusSchema),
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
      v.object({
        wait: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether the limits below are enforced.'),
          ),
        ),
        max_resident_memory_percent: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
            v.description(
              'Reject memory-consuming updates once process resident memory reaches this percentage of total system memory (or of the cgroup limit, if one applies).',
            ),
          ),
        ),
        max_disk_usage_percent: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
            v.description(
              'Reject disk-consuming updates once the filesystem hosting the storage directory is filled to this percentage of its capacity.',
            ),
          ),
        ),
        release_margin_percent: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
            v.description(
              'How many percentage points below its limit a resource has to fall before this node starts accepting work again.\n\nWithout a margin, a resource resting on its limit crosses it in both directions on the noise between two readings, putting the node in and out of service each time — and restarting a shard recovery with it. Raise it where usage is volatile; `0` disables the margin and releases as soon as usage is back under the limit.\n\nUnset leaves the built-in default in force, so a config written today does not pin a number that a later release may want to revise.',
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
      v.object({
        collection_name: v.string(),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        vectors: v.optional(VectorsConfigSchema),
        shard_number: v.optional(
          v.pipe(
            v.optional(
              v.nullable(
                v.pipe(
                  v.number(),
                  v.integer(),
                  v.minValue(0),
                  v.maxValue(4294967295),
                  v.minValue(1),
                ),
              ),
              null,
            ),
            v.description(
              'For auto sharding: Number of shards in collection. - If not specified, selected automatically - Minimum is 1\n\nFor custom sharding: Number of shards in collection per shard group. - Default is 1, meaning that each shard key will be mapped to a single shard - Minimum is 1',
            ),
          ),
        ),
        sharding_method: v.optional(
          v.pipe(
            v.optional(v.union([ShardingMethodSchema, v.nullable(v.any())]), null),
            v.description(
              'Sharding method Default is Auto - points are distributed across all available shards Custom - points are distributed across shards according to shard key',
            ),
          ),
        ),
        replication_factor: v.optional(
          v.pipe(
            v.optional(
              v.nullable(
                v.pipe(
                  v.number(),
                  v.integer(),
                  v.minValue(0),
                  v.maxValue(4294967295),
                  v.minValue(1),
                ),
              ),
              null,
            ),
            v.description('Number of shards replicas. Default is 1 Minimum is 1'),
          ),
        ),
        write_consistency_factor: v.optional(
          v.pipe(
            v.optional(
              v.nullable(
                v.pipe(
                  v.number(),
                  v.integer(),
                  v.minValue(0),
                  v.maxValue(4294967295),
                  v.minValue(1),
                ),
              ),
              null,
            ),
            v.description(
              'Defines how many replicas should apply the operation for us to consider it successful. Increasing this number will make the collection more resilient to inconsistencies, but will also make it fail if not enough replicas are available. Does not have any performance impact.',
            ),
          ),
        ),
        on_disk_payload: v.optional(
          v.pipe(
            v.optional(v.nullable(v.boolean()), null),
            v.description(
              "Deprecated: use `payload.memory` instead. If true - point's payload will not be stored in memory. It will be read from the disk every time it is requested. This setting saves RAM by (slightly) increasing the response time. Note: those payload values that are involved in filtering and are indexed - remain in RAM.\n\nDefault: true",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        payload: v.optional(
          v.pipe(
            v.optional(v.union([PayloadStorageParamsSchema, v.nullable(v.any())]), null),
            v.description('Configuration of the payload storage'),
          ),
        ),
        id_tracker: v.optional(
          v.pipe(
            v.optional(v.union([IdTrackerParamsSchema, v.nullable(v.any())]), null),
            v.description('Configuration of the point id tracker'),
          ),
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
        quantization_config: v.optional(
          v.pipe(
            v.optional(v.union([QuantizationConfigSchema, v.nullable(v.any())]), null),
            v.description('Quantization parameters. If none - quantization is disabled.'),
          ),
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
      v.object({
        collection_name: v.string(),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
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
      v.object({
        collection_name: v.string(),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
        quantization_config: v.optional(
          v.pipe(
            v.optional(v.union([QuantizationConfigDiffSchema, v.nullable(v.any())]), null),
            v.description('Quantization parameters to update. If none - it is left unchanged.'),
          ),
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
      v.object({
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
      v.object({
        collection_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
      v.object({
        collection_name: v.string(),
        field_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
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
      v.object({
        collection_name: v.string(),
        vector_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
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
      v.object({
        collection_name: v.string(),
        vector_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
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
      v.object({
        collection_name: v.string(),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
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
      v.object({
        collection_name: v.string(),
        with: v.optional(v.string()),
        completed_limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '16',
            ),
            v.metadata({ default: 16 }),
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
        result: v.optional(OptimizationsResponseSchema),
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
      v.object({
        collection_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        collection_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        location: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Examples: - URL `http://localhost:8080/collections/my_collection/snapshots/my_snapshot` - Local path `file:///qdrant/snapshots/test_collection-2022-08-04-10-49-10.snapshot`',
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.optional(v.union([SnapshotPrioritySchema, v.nullable(v.any())]), null),
            v.description(
              'Defines which data should be used as a source of truth if there are other replicas in the cluster. If set to `Snapshot`, the snapshot will be used as a source of truth, and the current state will be overwritten. If set to `Replica`, the current state will be used as a source of truth, and after recovery it will be synchronized from other replicas.',
            ),
          ),
        ),
        checksum: v.optional(
          v.pipe(
            v.optional(v.nullable(v.string()), null),
            v.description('Optional SHA256 checksum to verify snapshot integrity before recovery.'),
          ),
        ),
        api_key: v.optional(
          v.pipe(
            v.optional(v.nullable(v.string()), null),
            v.description('Optional API key used when fetching the snapshot from a remote URL.'),
          ),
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
      v.object({
        collection_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
          result: SnapshotDescriptionSchema,
        }),
      ),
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
    .input(v.object({ collection_name: v.string(), snapshot_name: v.string() })),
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
      v.object({
        collection_name: v.string(),
        snapshot_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
          result: SnapshotDescriptionSchema,
        }),
      ),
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
    .input(v.object({ snapshot_name: v.string() })),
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
      v.object({
        snapshot_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        location: ShardSnapshotLocationSchema,
        priority: v.optional(
          v.optional(v.union([SnapshotPrioritySchema, v.nullable(v.any())]), null),
        ),
        checksum: v.optional(
          v.pipe(
            v.optional(v.nullable(v.string()), null),
            v.description('Optional SHA256 checksum to verify snapshot integrity before recovery.'),
          ),
        ),
        api_key: v.optional(
          v.pipe(
            v.optional(v.nullable(v.string()), null),
            v.description('Optional API key used when fetching the snapshot from a remote URL.'),
          ),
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
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
        result: v.optional(v.array(SnapshotDescriptionSchema)),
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
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
          result: SnapshotDescriptionSchema,
        }),
      ),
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
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        snapshot_name: v.string(),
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
      v.object({
        collection_name: v.string(),
        shard_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        snapshot_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        collection_name: v.string(),
        id: ExtendedPointIdSchema,
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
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
        result: v.optional(RecordSchema),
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
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
      v.object({
        collection_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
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
      v.object({
        collection_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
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
      v.object({
        collection_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
      v.object({
        collection_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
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
      v.object({
        collection_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
      v.object({
        collection_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
      v.object({
        collection_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
      v.object({
        collection_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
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
      v.object({
        collection_name: v.string(),
        wait: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ordering: v.optional(WriteOrderingSchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
        exact: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'If true, count exact number of points. If false, count approximate number of points faster. Approximate count might be unreliable during the indexing process. Default: true',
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
        result: v.optional(CountResultSchema),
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
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
        prefetch: v.optional(
          v.pipe(
            v.optional(
              v.union([PrefetchSchema, v.array(PrefetchSchema), v.nullable(v.any())]),
              null,
            ),
            v.description(
              'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
            ),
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
        lookup_from: v.optional(
          v.pipe(
            v.optional(v.union([LookupLocationSchema, v.nullable(v.any())]), null),
            v.description(
              "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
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
        result: v.optional(QueryResponseSchema),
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
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        shard_key: v.optional(v.union([ShardKeySelectorSchema, v.nullable(v.any())])),
        prefetch: v.optional(
          v.pipe(
            v.optional(
              v.union([PrefetchSchema, v.array(PrefetchSchema), v.nullable(v.any())]),
              null,
            ),
            v.description(
              'Sub-requests to perform first. If present, the query will be performed on the results of the prefetch(es).',
            ),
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
        lookup_from: v.optional(
          v.pipe(
            v.optional(v.union([LookupLocationSchema, v.nullable(v.any())]), null),
            v.description(
              "The location to use for IDs lookup, if not specified - use the current collection and the 'using' vector Note: the other collection vectors should have the same vector size as the 'using' vector in the current collection",
            ),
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
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
      v.object({
        collection_name: v.string(),
        consistency: v.optional(ReadConsistencySchema),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
    ),
}
