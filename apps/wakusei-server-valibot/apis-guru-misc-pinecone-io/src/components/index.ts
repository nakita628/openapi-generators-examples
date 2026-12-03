import * as v from 'valibot'

export const CollectionNameSchema = v.pipe(
  v.string(),
  v.description('The unique name of a collection.'),
  v.metadata({ examples: ['example'] }),
)

export type CollectionNameSchema = v.InferOutput<typeof CollectionNameSchema>

export const CollectionStateSchema = v.pipe(
  v.string(),
  v.description('The current status of a collection.'),
  v.metadata({ examples: ['Ready'] }),
)

export type CollectionStateSchema = v.InferOutput<typeof CollectionStateSchema>

export const CollectionSchema = v.object({
  name: CollectionNameSchema,
  size: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ examples: [3590359] }),
  ),
  status: CollectionStateSchema,
})

export type CollectionSchema = v.InferOutput<typeof CollectionSchema>

export const IndexNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(45)),
  v.description('The unique name of an index.'),
  v.metadata({ examples: ['example'] }),
)

export type IndexNameSchema = v.InferOutput<typeof IndexNameSchema>

export const CollectionDefinitionSchema = v.object({
  name: CollectionNameSchema,
  source: IndexNameSchema,
})

export type CollectionDefinitionSchema = v.InferOutput<typeof CollectionDefinitionSchema>

export const CollectionsListSchema = v.array(CollectionNameSchema)

export type CollectionsListSchema = v.InferOutput<typeof CollectionsListSchema>

export const VectorFilterSchema = v.pipe(
  v.any(),
  v.description(
    'If this parameter is present, the operation only affects vectors that satisfy the filter. See https://www.pinecone.io/docs/metadata-filtering/.',
  ),
  v.metadata({ examples: [{ hello: ['alpha', 'bravo'] }] }),
)

export type VectorFilterSchema = v.InferOutput<typeof VectorFilterSchema>

export const VectorIdSchema = v.pipe(
  v.string(),
  v.description('The unique ID of a vector'),
  v.metadata({ examples: ['vector-0'] }),
)

export type VectorIdSchema = v.InferOutput<typeof VectorIdSchema>

export const NamespaceNameSchema = v.pipe(
  v.string(),
  v.description('An index namespace name'),
  v.metadata({ examples: ['namespace-0'] }),
)

export type NamespaceNameSchema = v.InferOutput<typeof NamespaceNameSchema>

export const DeleteRequestSchema = v.object({
  deleteAll: v.optional(v.boolean(), false),
  filter: v.optional(VectorFilterSchema),
  ids: v.optional(v.array(VectorIdSchema)),
  namespace: v.optional(NamespaceNameSchema),
})

export type DeleteRequestSchema = v.InferOutput<typeof DeleteRequestSchema>

export const DeleteResponseSchema = v.partial(v.object({}))

export type DeleteResponseSchema = v.InferOutput<typeof DeleteResponseSchema>

export const DescribeIndexStatsRequestSchema = v.partial(v.object({ filter: VectorFilterSchema }))

export type DescribeIndexStatsRequestSchema = v.InferOutput<typeof DescribeIndexStatsRequestSchema>

export const VectorDimensionalitySchema = v.pipe(
  v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(1),
    v.maxValue(20000),
  ),
  v.description('The number of dimensions in the vector representation'),
)

export type VectorDimensionalitySchema = v.InferOutput<typeof VectorDimensionalitySchema>

export const IndexNamespaceStatsSchema = v.partial(
  v.object({
    vectorCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type IndexNamespaceStatsSchema = v.InferOutput<typeof IndexNamespaceStatsSchema>

export const DescribeIndexStatsResponseSchema = v.partial(
  v.object({
    dimension: VectorDimensionalitySchema,
    indexFullness: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'The fullness of the index, regardless of whether a metadata filter expression was passed. The granularity of this metric is 10%.',
      ),
    ),
    namespaces: v.record(v.string(), IndexNamespaceStatsSchema),
    totalVectorCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type DescribeIndexStatsResponseSchema = v.InferOutput<
  typeof DescribeIndexStatsResponseSchema
>

export const EnvironmentSchema = v.picklist([
  'us-west1-gcp',
  'us-east1-gcp',
  'eu-west1-gcp',
  'us-east1-aws',
])

export type EnvironmentSchema = v.InferOutput<typeof EnvironmentSchema>

export const ErrorMessageSchema = v.string()

export type ErrorMessageSchema = v.InferOutput<typeof ErrorMessageSchema>

export const FetchRequestSchema = v.object({
  ids: v.array(VectorIdSchema),
  namespace: v.optional(NamespaceNameSchema),
})

export type FetchRequestSchema = v.InferOutput<typeof FetchRequestSchema>

export const VectorDataSchema = v.pipe(
  v.array(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  v.description(
    'Vector dense data. This should be the same length as the dimension of the index being queried.',
  ),
  v.metadata({ examples: [[1, 2, 3]] }),
)

export type VectorDataSchema = v.InferOutput<typeof VectorDataSchema>

export const FetchResponseSchema = v.partial(
  v.object({ namespace: NamespaceNameSchema, vectors: v.record(v.string(), VectorDataSchema) }),
)

export type FetchResponseSchema = v.InferOutput<typeof FetchResponseSchema>

export const IndexMetricSchema = v.pipe(
  v.picklist(['euclidean', 'cosine', 'dotproduct']),
  v.description('The vector similarity metric of the index'),
)

export type IndexMetricSchema = v.InferOutput<typeof IndexMetricSchema>

export const PodTypeSchema = v.pipe(
  v.picklist([
    's1.x1',
    's1.x2',
    's1.x4',
    's1.x8',
    'p1.x1',
    'p1.x2',
    'p1.x4',
    'p1.x8',
    'p2.x1',
    'p2.x2',
    'p2.x4',
    'p2.x8',
  ]),
  v.description('The pod type'),
)

export type PodTypeSchema = v.InferOutput<typeof PodTypeSchema>

export const IndexDatabaseSchema = v.partial(
  v.object({
    dimension: VectorDimensionalitySchema,
    metric: IndexMetricSchema,
    name: IndexNameSchema,
    pod_type: PodTypeSchema,
    pods: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
    replicas: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
    shards: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
  }),
)

export type IndexDatabaseSchema = v.InferOutput<typeof IndexDatabaseSchema>

export const IndexStateSchema = v.pipe(
  v.picklist(['Initializing', 'ScalingUp', 'ScalingDown', 'Terminating', 'Ready']),
  v.description('The current status of a index.'),
  v.metadata({ examples: ['Ready'] }),
)

export type IndexStateSchema = v.InferOutput<typeof IndexStateSchema>

export const IndexStatusSchema = v.partial(
  v.object({
    host: v.pipe(
      v.string(),
      v.regex(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ready: v.boolean(),
    state: IndexStateSchema,
  }),
)

export type IndexStatusSchema = v.InferOutput<typeof IndexStatusSchema>

export const IndexSchema = v.partial(
  v.object({ database: IndexDatabaseSchema, status: IndexStatusSchema }),
)

export type IndexSchema = v.InferOutput<typeof IndexSchema>

export const IndexConfigurationSchema = v.object({
  pod_type: v.optional(PodTypeSchema),
  replicas: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      1,
    ),
    v.description('The desired number of replicas for the index.'),
  ),
})

export type IndexConfigurationSchema = v.InferOutput<typeof IndexConfigurationSchema>

export const IndexMetadataConfigSchema = v.pipe(
  v.partial(
    v.object({ indexed: v.pipe(v.array(v.string()), v.metadata({ examples: [['hello']] })) }),
  ),
  v.description(
    "Configuration for the behavior of Pinecone's internal metadata index. By default, all metadata is indexed; when metadata_config is present, only specified metadata fields are indexed.",
  ),
)

export type IndexMetadataConfigSchema = v.InferOutput<typeof IndexMetadataConfigSchema>

export const IndexDefinitionSchema = v.object({
  dimension: VectorDimensionalitySchema,
  metadata_config: v.optional(IndexMetadataConfigSchema),
  metric: v.optional(IndexMetricSchema),
  name: IndexNameSchema,
  pod_type: v.optional(PodTypeSchema),
  pods: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      1,
    ),
    v.description('The number of pods for the index to use,including replicas.'),
  ),
  replicas: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      1,
    ),
    v.description(
      'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput.',
    ),
  ),
  source_collection: v.optional(CollectionNameSchema),
})

export type IndexDefinitionSchema = v.InferOutput<typeof IndexDefinitionSchema>

export const IndexesListSchema = v.array(IndexNameSchema)

export type IndexesListSchema = v.InferOutput<typeof IndexesListSchema>

export const VectorMetadataSchema = v.pipe(v.any(), v.metadata({ examples: [{ hello: 'alpha' }] }))

export type VectorMetadataSchema = v.InferOutput<typeof VectorMetadataSchema>

export const SparseVectorDataSchema = v.pipe(
  v.object({
    indices: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('The indices of the sparse data.'),
      v.metadata({ examples: [[1]] }),
    ),
    values: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'The corresponding values of the sparse data, which must be the same length as the indices.',
      ),
      v.metadata({ examples: [[2]] }),
    ),
  }),
  v.description(
    'Vector sparse data. Represented as a list of indices and a list of corresponded values, which must be the same length.',
  ),
)

export type SparseVectorDataSchema = v.InferOutput<typeof SparseVectorDataSchema>

export const QueryMatchSchema = v.object({
  id: VectorIdSchema,
  metadata: v.optional(VectorMetadataSchema),
  score: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  sparseValues: v.optional(SparseVectorDataSchema),
  values: v.optional(VectorDataSchema),
})

export type QueryMatchSchema = v.InferOutput<typeof QueryMatchSchema>

export const QueryRequestSchema = v.object({
  filter: v.optional(VectorFilterSchema),
  id: v.optional(VectorIdSchema),
  includeMetadata: v.optional(v.boolean(), false),
  includeValues: v.optional(v.boolean(), false),
  namespace: v.optional(NamespaceNameSchema),
  sparseVector: v.optional(SparseVectorDataSchema),
  topK: v.pipe(
    v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(10000n),
      ),
      100n,
    ),
    v.description('The number of results to return for each query.'),
  ),
  vector: v.optional(VectorDataSchema),
})

export type QueryRequestSchema = v.InferOutput<typeof QueryRequestSchema>

export const QueryResponseSchema = v.partial(
  v.object({ matches: v.array(QueryMatchSchema), namespace: NamespaceNameSchema }),
)

export type QueryResponseSchema = v.InferOutput<typeof QueryResponseSchema>

export const UpdateRequestSchema = v.object({
  id: v.pipe(v.string(), v.description("The vector's unique ID")),
  namespace: v.optional(NamespaceNameSchema),
  setMetadata: v.optional(VectorMetadataSchema),
  sparseValues: v.optional(SparseVectorDataSchema),
  values: v.optional(VectorDataSchema),
})

export type UpdateRequestSchema = v.InferOutput<typeof UpdateRequestSchema>

export const UpdateResponseSchema = v.partial(v.object({}))

export type UpdateResponseSchema = v.InferOutput<typeof UpdateResponseSchema>

export const UpsertVectorSchema = v.partial(
  v.object({
    id: VectorIdSchema,
    metadata: VectorMetadataSchema,
    sparseValues: SparseVectorDataSchema,
    values: VectorDataSchema,
  }),
)

export type UpsertVectorSchema = v.InferOutput<typeof UpsertVectorSchema>

export const UpsertRequestSchema = v.object({
  namespace: v.optional(NamespaceNameSchema),
  vectors: v.array(UpsertVectorSchema),
})

export type UpsertRequestSchema = v.InferOutput<typeof UpsertRequestSchema>

export const UpsertResponseSchema = v.partial(
  v.object({
    upsertedCount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type UpsertResponseSchema = v.InferOutput<typeof UpsertResponseSchema>
