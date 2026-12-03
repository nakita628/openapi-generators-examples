import * as v from 'valibot'

export const ResourceMetadataSchema = v.object({
  self: v.string(),
  resource_name: v.optional(v.nullable(v.string())),
})

export type ResourceMetadataSchema = v.InferOutput<typeof ResourceMetadataSchema>

export const ResourceSchema = v.object({ kind: v.string(), metadata: ResourceMetadataSchema })

export type ResourceSchema = v.InferOutput<typeof ResourceSchema>

export const ConfigSourceSchema = v.string()

export type ConfigSourceSchema = v.InferOutput<typeof ConfigSourceSchema>

export const ConfigSynonymDataSchema = v.object({
  name: v.string(),
  value: v.optional(v.nullable(v.string())),
  source: ConfigSourceSchema,
})

export type ConfigSynonymDataSchema = v.InferOutput<typeof ConfigSynonymDataSchema>

export const AbstractConfigDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    name: v.string(),
    value: v.optional(v.nullable(v.string())),
    is_default: v.boolean(),
    is_read_only: v.boolean(),
    is_sensitive: v.boolean(),
    source: ConfigSourceSchema,
    synonyms: v.array(ConfigSynonymDataSchema),
  }),
])

export type AbstractConfigDataSchema = v.InferOutput<typeof AbstractConfigDataSchema>

export const AclResourceTypeSchema = v.picklist([
  'UNKNOWN',
  'ANY',
  'TOPIC',
  'GROUP',
  'CLUSTER',
  'TRANSACTIONAL_ID',
  'DELEGATION_TOKEN',
])

export type AclResourceTypeSchema = v.InferOutput<typeof AclResourceTypeSchema>

export const AclPatternTypeSchema = v.string()

export type AclPatternTypeSchema = v.InferOutput<typeof AclPatternTypeSchema>

export const AclOperationSchema = v.string()

export type AclOperationSchema = v.InferOutput<typeof AclOperationSchema>

export const AclPermissionSchema = v.string()

export type AclPermissionSchema = v.InferOutput<typeof AclPermissionSchema>

export const AclDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    resource_type: AclResourceTypeSchema,
    resource_name: v.string(),
    pattern_type: AclPatternTypeSchema,
    principal: v.string(),
    host: v.string(),
    operation: AclOperationSchema,
    permission: AclPermissionSchema,
  }),
])

export type AclDataSchema = v.InferOutput<typeof AclDataSchema>

export const ResourceCollectionMetadataSchema = v.object({
  self: v.string(),
  next: v.optional(v.nullable(v.string())),
})

export type ResourceCollectionMetadataSchema = v.InferOutput<
  typeof ResourceCollectionMetadataSchema
>

export const ResourceCollectionSchema = v.object({
  kind: v.string(),
  metadata: ResourceCollectionMetadataSchema,
})

export type ResourceCollectionSchema = v.InferOutput<typeof ResourceCollectionSchema>

export const AclDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(AclDataSchema) }),
])

export type AclDataListSchema = v.InferOutput<typeof AclDataListSchema>

export const AlterConfigBatchRequestDataSchema = v.object({
  data: v.array(
    v.object({
      name: v.string(),
      value: v.optional(v.nullable(v.string())),
      operation: v.optional(v.nullable(v.string())),
    }),
  ),
  validate_only: v.optional(v.boolean()),
})

export type AlterConfigBatchRequestDataSchema = v.InferOutput<
  typeof AlterConfigBatchRequestDataSchema
>

export const AnyValueSchema = v.nullable(v.any())

export type AnyValueSchema = v.InferOutput<typeof AnyValueSchema>

export const AuthorizedOperationsSchema = v.array(v.string())

export type AuthorizedOperationsSchema = v.InferOutput<typeof AuthorizedOperationsSchema>

export const BrokerConfigDataSchema = v.intersect([
  AbstractConfigDataSchema,
  v.object({ broker_id: v.pipe(v.number(), v.integer()) }),
])

export type BrokerConfigDataSchema = v.InferOutput<typeof BrokerConfigDataSchema>

export const BrokerConfigDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(BrokerConfigDataSchema) }),
])

export type BrokerConfigDataListSchema = v.InferOutput<typeof BrokerConfigDataListSchema>

export const RelationshipSchema = v.object({ related: v.string() })

export type RelationshipSchema = v.InferOutput<typeof RelationshipSchema>

export const BrokerDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    broker_id: v.pipe(v.number(), v.integer()),
    host: v.optional(v.nullable(v.string())),
    port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    rack: v.optional(v.nullable(v.string())),
    configs: RelationshipSchema,
    partition_replicas: RelationshipSchema,
  }),
])

export type BrokerDataSchema = v.InferOutput<typeof BrokerDataSchema>

export const BrokerDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(BrokerDataSchema) }),
])

export type BrokerDataListSchema = v.InferOutput<typeof BrokerDataListSchema>

export const ClusterConfigTypeSchema = v.string()

export type ClusterConfigTypeSchema = v.InferOutput<typeof ClusterConfigTypeSchema>

export const ClusterConfigDataSchema = v.intersect([
  AbstractConfigDataSchema,
  v.object({ config_type: ClusterConfigTypeSchema }),
])

export type ClusterConfigDataSchema = v.InferOutput<typeof ClusterConfigDataSchema>

export const ClusterConfigDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(ClusterConfigDataSchema) }),
])

export type ClusterConfigDataListSchema = v.InferOutput<typeof ClusterConfigDataListSchema>

export const ClusterDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    controller: v.optional(RelationshipSchema),
    acls: RelationshipSchema,
    brokers: RelationshipSchema,
    broker_configs: RelationshipSchema,
    consumer_groups: RelationshipSchema,
    topics: RelationshipSchema,
    partition_reassignments: RelationshipSchema,
  }),
])

export type ClusterDataSchema = v.InferOutput<typeof ClusterDataSchema>

export const ClusterDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(ClusterDataSchema) }),
])

export type ClusterDataListSchema = v.InferOutput<typeof ClusterDataListSchema>

export const CreateAclRequestDataSchema = v.object({
  resource_type: AclResourceTypeSchema,
  resource_name: v.string(),
  pattern_type: AclPatternTypeSchema,
  principal: v.string(),
  host: v.string(),
  operation: AclOperationSchema,
  permission: AclPermissionSchema,
})

export type CreateAclRequestDataSchema = v.InferOutput<typeof CreateAclRequestDataSchema>

export const CreateAclRequestDataListSchema = v.object({
  data: v.array(CreateAclRequestDataSchema),
})

export type CreateAclRequestDataListSchema = v.InferOutput<typeof CreateAclRequestDataListSchema>

export const CreateTopicRequestDataSchema = v.object({
  topic_name: v.string(),
  partitions_count: v.optional(v.pipe(v.number(), v.integer())),
  replication_factor: v.optional(v.pipe(v.number(), v.integer())),
  replicas_assignments: v.optional(v.record(v.string(), v.array(v.pipe(v.number(), v.integer())))),
  configs: v.optional(
    v.array(v.object({ name: v.string(), value: v.optional(v.nullable(v.string())) })),
  ),
  validate_only: v.optional(v.boolean()),
})

export type CreateTopicRequestDataSchema = v.InferOutput<typeof CreateTopicRequestDataSchema>

export const ConsumerAssignmentDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    consumer_group_id: v.string(),
    consumer_id: v.string(),
    topic_name: v.string(),
    partition_id: v.pipe(v.number(), v.integer()),
    partition: RelationshipSchema,
    lag: RelationshipSchema,
  }),
])

export type ConsumerAssignmentDataSchema = v.InferOutput<typeof ConsumerAssignmentDataSchema>

export const ConsumerAssignmentDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(ConsumerAssignmentDataSchema) }),
])

export type ConsumerAssignmentDataListSchema = v.InferOutput<
  typeof ConsumerAssignmentDataListSchema
>

export const ConsumerDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    consumer_group_id: v.string(),
    consumer_id: v.string(),
    instance_id: v.optional(v.nullable(v.string())),
    client_id: v.string(),
    assignments: RelationshipSchema,
  }),
])

export type ConsumerDataSchema = v.InferOutput<typeof ConsumerDataSchema>

export const ConsumerDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(ConsumerDataSchema) }),
])

export type ConsumerDataListSchema = v.InferOutput<typeof ConsumerDataListSchema>

export const ConsumerGroupStateSchema = v.string()

export type ConsumerGroupStateSchema = v.InferOutput<typeof ConsumerGroupStateSchema>

export const ConsumerGroupTypeSchema = v.string()

export type ConsumerGroupTypeSchema = v.InferOutput<typeof ConsumerGroupTypeSchema>

export const ConsumerGroupDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    consumer_group_id: v.string(),
    is_simple: v.boolean(),
    partition_assignor: v.string(),
    state: ConsumerGroupStateSchema,
    type: ConsumerGroupTypeSchema,
    is_mixed_consumer_group: v.boolean(),
    coordinator: RelationshipSchema,
    consumers: RelationshipSchema,
    lag_summary: RelationshipSchema,
  }),
])

export type ConsumerGroupDataSchema = v.InferOutput<typeof ConsumerGroupDataSchema>

export const ConsumerGroupDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(ConsumerGroupDataSchema) }),
])

export type ConsumerGroupDataListSchema = v.InferOutput<typeof ConsumerGroupDataListSchema>

export const ConsumerLagDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    consumer_group_id: v.string(),
    topic_name: v.string(),
    partition_id: v.pipe(v.number(), v.integer()),
    current_offset: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    log_end_offset: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lag: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    consumer_id: v.string(),
    instance_id: v.optional(v.nullable(v.string())),
    client_id: v.string(),
  }),
])

export type ConsumerLagDataSchema = v.InferOutput<typeof ConsumerLagDataSchema>

export const ConsumerLagDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(ConsumerLagDataSchema) }),
])

export type ConsumerLagDataListSchema = v.InferOutput<typeof ConsumerLagDataListSchema>

export const ConsumerGroupLagSummaryDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    consumer_group_id: v.string(),
    max_lag_consumer_id: v.string(),
    max_lag_instance_id: v.optional(v.nullable(v.string())),
    max_lag_client_id: v.string(),
    max_lag_topic_name: v.string(),
    max_lag_partition_id: v.pipe(v.number(), v.integer()),
    max_lag: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total_lag: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    max_lag_consumer: RelationshipSchema,
    max_lag_partition: RelationshipSchema,
  }),
])

export type ConsumerGroupLagSummaryDataSchema = v.InferOutput<
  typeof ConsumerGroupLagSummaryDataSchema
>

export const ErrorSchema = v.object({
  error_code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  message: v.nullable(v.string()),
})

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const PartitionDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    topic_name: v.string(),
    partition_id: v.pipe(v.number(), v.integer()),
    leader: v.optional(RelationshipSchema),
    replicas: RelationshipSchema,
    reassignment: RelationshipSchema,
  }),
])

export type PartitionDataSchema = v.InferOutput<typeof PartitionDataSchema>

export const PartitionDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(PartitionDataSchema) }),
])

export type PartitionDataListSchema = v.InferOutput<typeof PartitionDataListSchema>

export const PartitionWithOffsetsDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    topic_name: v.string(),
    partition_id: v.pipe(v.number(), v.integer()),
    earliest_offset: v.any(),
    latest_offset: v.any(),
  }),
])

export type PartitionWithOffsetsDataSchema = v.InferOutput<typeof PartitionWithOffsetsDataSchema>

export const ProduceResponseDataSchema = v.nullable(
  v.object({
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    type: v.nullable(v.string()),
    subject: v.optional(v.nullable(v.string())),
    schema_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    schema_version: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  }),
)

export type ProduceResponseDataSchema = v.InferOutput<typeof ProduceResponseDataSchema>

export const ProduceBatchResponseSuccessEntrySchema = v.object({
  id: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
    v.description('Batch entry ID.'),
  ),
  cluster_id: v.optional(v.string()),
  topic_name: v.optional(v.string()),
  partition_id: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  offset: v.optional(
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
  timestamp: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  key: v.optional(ProduceResponseDataSchema),
  value: v.optional(ProduceResponseDataSchema),
})

export type ProduceBatchResponseSuccessEntrySchema = v.InferOutput<
  typeof ProduceBatchResponseSuccessEntrySchema
>

export const ProduceBatchResponseFailureEntrySchema = v.object({
  id: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
    v.description('Batch entry ID.'),
  ),
  error_code: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Error code.'),
  ),
  message: v.optional(v.pipe(v.string(), v.description('Error message.'))),
})

export type ProduceBatchResponseFailureEntrySchema = v.InferOutput<
  typeof ProduceBatchResponseFailureEntrySchema
>

export const ProduceBatchResponseSchema = v.pipe(
  v.partial(
    v.object({
      successes: v.pipe(
        v.array(ProduceBatchResponseSuccessEntrySchema),
        v.description('Successful batch results.'),
      ),
      failures: v.pipe(
        v.array(ProduceBatchResponseFailureEntrySchema),
        v.description('Failed batch results.'),
      ),
    }),
  ),
  v.description('Response for producing a batch of records.'),
)

export type ProduceBatchResponseSchema = v.InferOutput<typeof ProduceBatchResponseSchema>

export const ProduceResponseSchema = v.object({
  error_code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  message: v.optional(v.string()),
  cluster_id: v.optional(v.string()),
  topic_name: v.optional(v.string()),
  partition_id: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  offset: v.optional(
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
  timestamp: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  key: v.optional(ProduceResponseDataSchema),
  value: v.optional(ProduceResponseDataSchema),
})

export type ProduceResponseSchema = v.InferOutput<typeof ProduceResponseSchema>

export const ProduceRequestHeaderSchema = v.object({
  name: v.string(),
  value: v.optional(v.nullable(v.string())),
})

export type ProduceRequestHeaderSchema = v.InferOutput<typeof ProduceRequestHeaderSchema>

export const ProduceRequestDataSchema = v.nullable(
  v.partial(
    v.object({
      type: v.string(),
      subject: v.nullable(v.string()),
      subject_name_strategy: v.nullable(v.string()),
      schema_id: v.nullable(v.pipe(v.number(), v.integer())),
      schema_version: v.nullable(v.pipe(v.number(), v.integer())),
      schema: v.nullable(v.string()),
      data: AnyValueSchema,
    }),
  ),
)

export type ProduceRequestDataSchema = v.InferOutput<typeof ProduceRequestDataSchema>

export const ProduceBatchRequestEntrySchema = v.object({
  id: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
    v.description('Batch entry ID.'),
  ),
  partition_id: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  headers: v.optional(v.array(ProduceRequestHeaderSchema)),
  key: v.optional(ProduceRequestDataSchema),
  value: v.optional(ProduceRequestDataSchema),
  timestamp: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type ProduceBatchRequestEntrySchema = v.InferOutput<typeof ProduceBatchRequestEntrySchema>

export const ProduceBatchRequestSchema = v.pipe(
  v.object({ entries: v.array(ProduceBatchRequestEntrySchema) }),
  v.description('Request for producing a batch of records.'),
)

export type ProduceBatchRequestSchema = v.InferOutput<typeof ProduceBatchRequestSchema>

export const ProduceRequestSchema = v.partial(
  v.object({
    partition_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    headers: v.array(ProduceRequestHeaderSchema),
    key: ProduceRequestDataSchema,
    value: ProduceRequestDataSchema,
    timestamp: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type ProduceRequestSchema = v.InferOutput<typeof ProduceRequestSchema>

export const ReassignmentDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    topic_name: v.string(),
    partition_id: v.pipe(v.number(), v.integer()),
    adding_replicas: v.array(v.pipe(v.number(), v.integer())),
    removing_replicas: v.array(v.pipe(v.number(), v.integer())),
    replicas: RelationshipSchema,
  }),
])

export type ReassignmentDataSchema = v.InferOutput<typeof ReassignmentDataSchema>

export const ReassignmentDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(ReassignmentDataSchema) }),
])

export type ReassignmentDataListSchema = v.InferOutput<typeof ReassignmentDataListSchema>

export const ReplicaDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    topic_name: v.string(),
    partition_id: v.pipe(v.number(), v.integer()),
    broker_id: v.pipe(v.number(), v.integer()),
    is_leader: v.boolean(),
    is_in_sync: v.boolean(),
    broker: RelationshipSchema,
  }),
])

export type ReplicaDataSchema = v.InferOutput<typeof ReplicaDataSchema>

export const ReplicaDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(ReplicaDataSchema) }),
])

export type ReplicaDataListSchema = v.InferOutput<typeof ReplicaDataListSchema>

export const TopicConfigDataSchema = v.intersect([
  AbstractConfigDataSchema,
  v.object({ topic_name: v.string() }),
])

export type TopicConfigDataSchema = v.InferOutput<typeof TopicConfigDataSchema>

export const TopicConfigDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(TopicConfigDataSchema) }),
])

export type TopicConfigDataListSchema = v.InferOutput<typeof TopicConfigDataListSchema>

export const TopicDataSchema = v.intersect([
  ResourceSchema,
  v.object({
    cluster_id: v.string(),
    topic_name: v.string(),
    is_internal: v.boolean(),
    replication_factor: v.pipe(v.number(), v.integer()),
    partitions_count: v.pipe(v.number(), v.integer()),
    partitions: RelationshipSchema,
    configs: RelationshipSchema,
    partition_reassignments: RelationshipSchema,
    authorized_operations: v.optional(AuthorizedOperationsSchema),
  }),
])

export type TopicDataSchema = v.InferOutput<typeof TopicDataSchema>

export const TopicDataListSchema = v.intersect([
  ResourceCollectionSchema,
  v.object({ data: v.array(TopicDataSchema) }),
])

export type TopicDataListSchema = v.InferOutput<typeof TopicDataListSchema>

export const UpdateConfigRequestDataSchema = v.partial(v.object({ value: v.nullable(v.string()) }))

export type UpdateConfigRequestDataSchema = v.InferOutput<typeof UpdateConfigRequestDataSchema>

export const UpdatePartitionCountRequestDataSchema = v.object({
  partitions_count: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
})

export type UpdatePartitionCountRequestDataSchema = v.InferOutput<
  typeof UpdatePartitionCountRequestDataSchema
>
