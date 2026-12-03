import * as z from 'zod'

export const ResourceMetadataSchema = z.object({
  self: z.string(),
  resource_name: z.string().nullable().exactOptional(),
})

export type ResourceMetadataSchema = z.infer<typeof ResourceMetadataSchema>

export const ResourceSchema = z.object({ kind: z.string(), metadata: ResourceMetadataSchema })

export type ResourceSchema = z.infer<typeof ResourceSchema>

export const ConfigSourceSchema = z.string()

export type ConfigSourceSchema = z.infer<typeof ConfigSourceSchema>

export const ConfigSynonymDataSchema = z.object({
  name: z.string(),
  value: z.string().nullable().exactOptional(),
  source: ConfigSourceSchema,
})

export type ConfigSynonymDataSchema = z.infer<typeof ConfigSynonymDataSchema>

export const AbstractConfigDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    name: z.string(),
    value: z.string().nullable().exactOptional(),
    is_default: z.boolean(),
    is_read_only: z.boolean(),
    is_sensitive: z.boolean(),
    source: ConfigSourceSchema,
    synonyms: z.array(ConfigSynonymDataSchema),
  }),
)

export type AbstractConfigDataSchema = z.infer<typeof AbstractConfigDataSchema>

export const AclResourceTypeSchema = z.enum([
  'UNKNOWN',
  'ANY',
  'TOPIC',
  'GROUP',
  'CLUSTER',
  'TRANSACTIONAL_ID',
  'DELEGATION_TOKEN',
])

export type AclResourceTypeSchema = z.infer<typeof AclResourceTypeSchema>

export const AclPatternTypeSchema = z.string()

export type AclPatternTypeSchema = z.infer<typeof AclPatternTypeSchema>

export const AclOperationSchema = z.string()

export type AclOperationSchema = z.infer<typeof AclOperationSchema>

export const AclPermissionSchema = z.string()

export type AclPermissionSchema = z.infer<typeof AclPermissionSchema>

export const AclDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    resource_type: AclResourceTypeSchema,
    resource_name: z.string(),
    pattern_type: AclPatternTypeSchema,
    principal: z.string(),
    host: z.string(),
    operation: AclOperationSchema,
    permission: AclPermissionSchema,
  }),
)

export type AclDataSchema = z.infer<typeof AclDataSchema>

export const ResourceCollectionMetadataSchema = z.object({
  self: z.string(),
  next: z.string().nullable().exactOptional(),
})

export type ResourceCollectionMetadataSchema = z.infer<typeof ResourceCollectionMetadataSchema>

export const ResourceCollectionSchema = z.object({
  kind: z.string(),
  metadata: ResourceCollectionMetadataSchema,
})

export type ResourceCollectionSchema = z.infer<typeof ResourceCollectionSchema>

export const AclDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(AclDataSchema) }),
)

export type AclDataListSchema = z.infer<typeof AclDataListSchema>

export const AlterConfigBatchRequestDataSchema = z.object({
  data: z.array(
    z.object({
      name: z.string(),
      value: z.string().nullable().exactOptional(),
      operation: z.string().nullable().exactOptional(),
    }),
  ),
  validate_only: z.boolean().exactOptional(),
})

export type AlterConfigBatchRequestDataSchema = z.infer<typeof AlterConfigBatchRequestDataSchema>

export const AnyValueSchema = z.any().nullable()

export type AnyValueSchema = z.infer<typeof AnyValueSchema>

export const AuthorizedOperationsSchema = z.array(z.string())

export type AuthorizedOperationsSchema = z.infer<typeof AuthorizedOperationsSchema>

export const BrokerConfigDataSchema = z.intersection(
  AbstractConfigDataSchema,
  z.object({ broker_id: z.int() }),
)

export type BrokerConfigDataSchema = z.infer<typeof BrokerConfigDataSchema>

export const BrokerConfigDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(BrokerConfigDataSchema) }),
)

export type BrokerConfigDataListSchema = z.infer<typeof BrokerConfigDataListSchema>

export const RelationshipSchema = z.object({ related: z.string() })

export type RelationshipSchema = z.infer<typeof RelationshipSchema>

export const BrokerDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    broker_id: z.int(),
    host: z.string().nullable().exactOptional(),
    port: z.int().nullable().exactOptional(),
    rack: z.string().nullable().exactOptional(),
    configs: RelationshipSchema,
    partition_replicas: RelationshipSchema,
  }),
)

export type BrokerDataSchema = z.infer<typeof BrokerDataSchema>

export const BrokerDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(BrokerDataSchema) }),
)

export type BrokerDataListSchema = z.infer<typeof BrokerDataListSchema>

export const ClusterConfigTypeSchema = z.string()

export type ClusterConfigTypeSchema = z.infer<typeof ClusterConfigTypeSchema>

export const ClusterConfigDataSchema = z.intersection(
  AbstractConfigDataSchema,
  z.object({ config_type: ClusterConfigTypeSchema }),
)

export type ClusterConfigDataSchema = z.infer<typeof ClusterConfigDataSchema>

export const ClusterConfigDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(ClusterConfigDataSchema) }),
)

export type ClusterConfigDataListSchema = z.infer<typeof ClusterConfigDataListSchema>

export const ClusterDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    controller: RelationshipSchema.exactOptional(),
    acls: RelationshipSchema,
    brokers: RelationshipSchema,
    broker_configs: RelationshipSchema,
    consumer_groups: RelationshipSchema,
    topics: RelationshipSchema,
    partition_reassignments: RelationshipSchema,
  }),
)

export type ClusterDataSchema = z.infer<typeof ClusterDataSchema>

export const ClusterDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(ClusterDataSchema) }),
)

export type ClusterDataListSchema = z.infer<typeof ClusterDataListSchema>

export const CreateAclRequestDataSchema = z.object({
  resource_type: AclResourceTypeSchema,
  resource_name: z.string(),
  pattern_type: AclPatternTypeSchema,
  principal: z.string(),
  host: z.string(),
  operation: AclOperationSchema,
  permission: AclPermissionSchema,
})

export type CreateAclRequestDataSchema = z.infer<typeof CreateAclRequestDataSchema>

export const CreateAclRequestDataListSchema = z.object({
  data: z.array(CreateAclRequestDataSchema),
})

export type CreateAclRequestDataListSchema = z.infer<typeof CreateAclRequestDataListSchema>

export const CreateTopicRequestDataSchema = z.object({
  topic_name: z.string(),
  partitions_count: z.int().exactOptional(),
  replication_factor: z.int().exactOptional(),
  replicas_assignments: z.record(z.string(), z.array(z.int())).exactOptional(),
  configs: z
    .array(z.object({ name: z.string(), value: z.string().nullable().exactOptional() }))
    .exactOptional(),
  validate_only: z.boolean().exactOptional(),
})

export type CreateTopicRequestDataSchema = z.infer<typeof CreateTopicRequestDataSchema>

export const ConsumerAssignmentDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    consumer_group_id: z.string(),
    consumer_id: z.string(),
    topic_name: z.string(),
    partition_id: z.int(),
    partition: RelationshipSchema,
    lag: RelationshipSchema,
  }),
)

export type ConsumerAssignmentDataSchema = z.infer<typeof ConsumerAssignmentDataSchema>

export const ConsumerAssignmentDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(ConsumerAssignmentDataSchema) }),
)

export type ConsumerAssignmentDataListSchema = z.infer<typeof ConsumerAssignmentDataListSchema>

export const ConsumerDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    consumer_group_id: z.string(),
    consumer_id: z.string(),
    instance_id: z.string().nullable().exactOptional(),
    client_id: z.string(),
    assignments: RelationshipSchema,
  }),
)

export type ConsumerDataSchema = z.infer<typeof ConsumerDataSchema>

export const ConsumerDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(ConsumerDataSchema) }),
)

export type ConsumerDataListSchema = z.infer<typeof ConsumerDataListSchema>

export const ConsumerGroupStateSchema = z.string()

export type ConsumerGroupStateSchema = z.infer<typeof ConsumerGroupStateSchema>

export const ConsumerGroupTypeSchema = z.string()

export type ConsumerGroupTypeSchema = z.infer<typeof ConsumerGroupTypeSchema>

export const ConsumerGroupDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    consumer_group_id: z.string(),
    is_simple: z.boolean(),
    partition_assignor: z.string(),
    state: ConsumerGroupStateSchema,
    type: ConsumerGroupTypeSchema,
    is_mixed_consumer_group: z.boolean(),
    coordinator: RelationshipSchema,
    consumers: RelationshipSchema,
    lag_summary: RelationshipSchema,
  }),
)

export type ConsumerGroupDataSchema = z.infer<typeof ConsumerGroupDataSchema>

export const ConsumerGroupDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(ConsumerGroupDataSchema) }),
)

export type ConsumerGroupDataListSchema = z.infer<typeof ConsumerGroupDataListSchema>

export const ConsumerLagDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    consumer_group_id: z.string(),
    topic_name: z.string(),
    partition_id: z.int(),
    current_offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    log_end_offset: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    lag: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    consumer_id: z.string(),
    instance_id: z.string().nullable().exactOptional(),
    client_id: z.string(),
  }),
)

export type ConsumerLagDataSchema = z.infer<typeof ConsumerLagDataSchema>

export const ConsumerLagDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(ConsumerLagDataSchema) }),
)

export type ConsumerLagDataListSchema = z.infer<typeof ConsumerLagDataListSchema>

export const ConsumerGroupLagSummaryDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    consumer_group_id: z.string(),
    max_lag_consumer_id: z.string(),
    max_lag_instance_id: z.string().nullable().exactOptional(),
    max_lag_client_id: z.string(),
    max_lag_topic_name: z.string(),
    max_lag_partition_id: z.int(),
    max_lag: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    total_lag: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    max_lag_consumer: RelationshipSchema,
    max_lag_partition: RelationshipSchema,
  }),
)

export type ConsumerGroupLagSummaryDataSchema = z.infer<typeof ConsumerGroupLagSummaryDataSchema>

export const ErrorSchema = z.object({ error_code: z.int32(), message: z.string().nullable() })

export type ErrorSchema = z.infer<typeof ErrorSchema>

export const PartitionDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    topic_name: z.string(),
    partition_id: z.int(),
    leader: RelationshipSchema.exactOptional(),
    replicas: RelationshipSchema,
    reassignment: RelationshipSchema,
  }),
)

export type PartitionDataSchema = z.infer<typeof PartitionDataSchema>

export const PartitionDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(PartitionDataSchema) }),
)

export type PartitionDataListSchema = z.infer<typeof PartitionDataListSchema>

export const PartitionWithOffsetsDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    topic_name: z.string(),
    partition_id: z.int(),
    earliest_offset: z.any(),
    latest_offset: z.any(),
  }),
)

export type PartitionWithOffsetsDataSchema = z.infer<typeof PartitionWithOffsetsDataSchema>

export const ProduceResponseDataSchema = z
  .object({
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    type: z.string().nullable(),
    subject: z.string().nullable().exactOptional(),
    schema_id: z.int().nullable().exactOptional(),
    schema_version: z.int().nullable().exactOptional(),
  })
  .nullable()

export type ProduceResponseDataSchema = z.infer<typeof ProduceResponseDataSchema>

export const ProduceBatchResponseSuccessEntrySchema = z.object({
  id: z.string().min(1).max(80).meta({ description: 'Batch entry ID.' }),
  cluster_id: z.string().exactOptional(),
  topic_name: z.string().exactOptional(),
  partition_id: z.int32().exactOptional(),
  offset: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  key: ProduceResponseDataSchema.exactOptional(),
  value: ProduceResponseDataSchema.exactOptional(),
})

export type ProduceBatchResponseSuccessEntrySchema = z.infer<
  typeof ProduceBatchResponseSuccessEntrySchema
>

export const ProduceBatchResponseFailureEntrySchema = z.object({
  id: z.string().min(1).max(80).meta({ description: 'Batch entry ID.' }),
  error_code: z.int32().meta({ description: 'Error code.' }),
  message: z.string().meta({ description: 'Error message.' }).exactOptional(),
})

export type ProduceBatchResponseFailureEntrySchema = z.infer<
  typeof ProduceBatchResponseFailureEntrySchema
>

export const ProduceBatchResponseSchema = z
  .object({
    successes: z
      .array(ProduceBatchResponseSuccessEntrySchema)
      .meta({ description: 'Successful batch results.' })
      .exactOptional(),
    failures: z
      .array(ProduceBatchResponseFailureEntrySchema)
      .meta({ description: 'Failed batch results.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for producing a batch of records.' })

export type ProduceBatchResponseSchema = z.infer<typeof ProduceBatchResponseSchema>

export const ProduceResponseSchema = z.object({
  error_code: z.int32(),
  message: z.string().exactOptional(),
  cluster_id: z.string().exactOptional(),
  topic_name: z.string().exactOptional(),
  partition_id: z.int32().exactOptional(),
  offset: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  key: ProduceResponseDataSchema.exactOptional(),
  value: ProduceResponseDataSchema.exactOptional(),
})

export type ProduceResponseSchema = z.infer<typeof ProduceResponseSchema>

export const ProduceRequestHeaderSchema = z.object({
  name: z.string(),
  value: z.string().nullable().exactOptional(),
})

export type ProduceRequestHeaderSchema = z.infer<typeof ProduceRequestHeaderSchema>

export const ProduceRequestDataSchema = z
  .object({
    type: z.string().exactOptional(),
    subject: z.string().nullable().exactOptional(),
    subject_name_strategy: z.string().nullable().exactOptional(),
    schema_id: z.int().nullable().exactOptional(),
    schema_version: z.int().nullable().exactOptional(),
    schema: z.string().nullable().exactOptional(),
    data: AnyValueSchema.exactOptional(),
  })
  .nullable()

export type ProduceRequestDataSchema = z.infer<typeof ProduceRequestDataSchema>

export const ProduceBatchRequestEntrySchema = z.object({
  id: z.string().min(1).max(80).meta({ description: 'Batch entry ID.' }),
  partition_id: z.int32().nullable().exactOptional(),
  headers: z.array(ProduceRequestHeaderSchema).exactOptional(),
  key: ProduceRequestDataSchema.exactOptional(),
  value: ProduceRequestDataSchema.exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type ProduceBatchRequestEntrySchema = z.infer<typeof ProduceBatchRequestEntrySchema>

export const ProduceBatchRequestSchema = z
  .object({ entries: z.array(ProduceBatchRequestEntrySchema) })
  .meta({ description: 'Request for producing a batch of records.' })

export type ProduceBatchRequestSchema = z.infer<typeof ProduceBatchRequestSchema>

export const ProduceRequestSchema = z.object({
  partition_id: z.int32().nullable().exactOptional(),
  headers: z.array(ProduceRequestHeaderSchema).exactOptional(),
  key: ProduceRequestDataSchema.exactOptional(),
  value: ProduceRequestDataSchema.exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type ProduceRequestSchema = z.infer<typeof ProduceRequestSchema>

export const ReassignmentDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    topic_name: z.string(),
    partition_id: z.int(),
    adding_replicas: z.array(z.int()),
    removing_replicas: z.array(z.int()),
    replicas: RelationshipSchema,
  }),
)

export type ReassignmentDataSchema = z.infer<typeof ReassignmentDataSchema>

export const ReassignmentDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(ReassignmentDataSchema) }),
)

export type ReassignmentDataListSchema = z.infer<typeof ReassignmentDataListSchema>

export const ReplicaDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    topic_name: z.string(),
    partition_id: z.int(),
    broker_id: z.int(),
    is_leader: z.boolean(),
    is_in_sync: z.boolean(),
    broker: RelationshipSchema,
  }),
)

export type ReplicaDataSchema = z.infer<typeof ReplicaDataSchema>

export const ReplicaDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(ReplicaDataSchema) }),
)

export type ReplicaDataListSchema = z.infer<typeof ReplicaDataListSchema>

export const TopicConfigDataSchema = z.intersection(
  AbstractConfigDataSchema,
  z.object({ topic_name: z.string() }),
)

export type TopicConfigDataSchema = z.infer<typeof TopicConfigDataSchema>

export const TopicConfigDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(TopicConfigDataSchema) }),
)

export type TopicConfigDataListSchema = z.infer<typeof TopicConfigDataListSchema>

export const TopicDataSchema = z.intersection(
  ResourceSchema,
  z.object({
    cluster_id: z.string(),
    topic_name: z.string(),
    is_internal: z.boolean(),
    replication_factor: z.int(),
    partitions_count: z.int(),
    partitions: RelationshipSchema,
    configs: RelationshipSchema,
    partition_reassignments: RelationshipSchema,
    authorized_operations: AuthorizedOperationsSchema.exactOptional(),
  }),
)

export type TopicDataSchema = z.infer<typeof TopicDataSchema>

export const TopicDataListSchema = z.intersection(
  ResourceCollectionSchema,
  z.object({ data: z.array(TopicDataSchema) }),
)

export type TopicDataListSchema = z.infer<typeof TopicDataListSchema>

export const UpdateConfigRequestDataSchema = z.object({
  value: z.string().nullable().exactOptional(),
})

export type UpdateConfigRequestDataSchema = z.infer<typeof UpdateConfigRequestDataSchema>

export const UpdatePartitionCountRequestDataSchema = z.object({ partitions_count: z.int32() })

export type UpdatePartitionCountRequestDataSchema = z.infer<
  typeof UpdatePartitionCountRequestDataSchema
>
