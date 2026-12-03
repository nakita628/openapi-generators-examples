import { type } from 'arktype'

export const ResourceMetadataSchema = type({ self: 'string', 'resource_name?': 'string | null' })

export type ResourceMetadataSchema = typeof ResourceMetadataSchema.infer

export const ResourceSchema = type({ kind: 'string', metadata: ResourceMetadataSchema })

export type ResourceSchema = typeof ResourceSchema.infer

export const ConfigSourceSchema = type('string')

export type ConfigSourceSchema = typeof ConfigSourceSchema.infer

export const ConfigSynonymDataSchema = type({
  name: 'string',
  'value?': 'string | null',
  source: ConfigSourceSchema,
})

export type ConfigSynonymDataSchema = typeof ConfigSynonymDataSchema.infer

export const AbstractConfigDataSchema = type(ResourceSchema).and(
  type({
    cluster_id: 'string',
    name: 'string',
    'value?': 'string | null',
    is_default: 'boolean',
    is_read_only: 'boolean',
    is_sensitive: 'boolean',
    source: ConfigSourceSchema,
    synonyms: type(ConfigSynonymDataSchema).array(),
  }),
)

export type AbstractConfigDataSchema = typeof AbstractConfigDataSchema.infer

export const AclResourceTypeSchema = type(
  "'UNKNOWN' | 'ANY' | 'TOPIC' | 'GROUP' | 'CLUSTER' | 'TRANSACTIONAL_ID' | 'DELEGATION_TOKEN'",
)

export type AclResourceTypeSchema = typeof AclResourceTypeSchema.infer

export const AclPatternTypeSchema = type('string')

export type AclPatternTypeSchema = typeof AclPatternTypeSchema.infer

export const AclOperationSchema = type('string')

export type AclOperationSchema = typeof AclOperationSchema.infer

export const AclPermissionSchema = type('string')

export type AclPermissionSchema = typeof AclPermissionSchema.infer

export const AclDataSchema = type(ResourceSchema).and(
  type({
    cluster_id: 'string',
    resource_type: AclResourceTypeSchema,
    resource_name: 'string',
    pattern_type: AclPatternTypeSchema,
    principal: 'string',
    host: 'string',
    operation: AclOperationSchema,
    permission: AclPermissionSchema,
  }),
)

export type AclDataSchema = typeof AclDataSchema.infer

export const ResourceCollectionMetadataSchema = type({ self: 'string', 'next?': 'string | null' })

export type ResourceCollectionMetadataSchema = typeof ResourceCollectionMetadataSchema.infer

export const ResourceCollectionSchema = type({
  kind: 'string',
  metadata: ResourceCollectionMetadataSchema,
})

export type ResourceCollectionSchema = typeof ResourceCollectionSchema.infer

export const AclDataListSchema = type(ResourceCollectionSchema).and(
  type({ data: type(AclDataSchema).array() }),
)

export type AclDataListSchema = typeof AclDataListSchema.infer

export const AlterConfigBatchRequestDataSchema = type({
  data: type(
    type({ name: 'string', 'value?': 'string | null', 'operation?': 'string | null' }),
  ).array(),
  'validate_only?': 'boolean',
})

export type AlterConfigBatchRequestDataSchema = typeof AlterConfigBatchRequestDataSchema.infer

export const AnyValueSchema = type('unknown | null')

export type AnyValueSchema = typeof AnyValueSchema.infer

export const AuthorizedOperationsSchema = type('string[]')

export type AuthorizedOperationsSchema = typeof AuthorizedOperationsSchema.infer

export const BrokerConfigDataSchema = type(AbstractConfigDataSchema).and(
  type({ broker_id: 'number.integer' }),
)

export type BrokerConfigDataSchema = typeof BrokerConfigDataSchema.infer

export const BrokerConfigDataListSchema = type(ResourceCollectionSchema).and(
  type({ data: type(BrokerConfigDataSchema).array() }),
)

export type BrokerConfigDataListSchema = typeof BrokerConfigDataListSchema.infer

export const RelationshipSchema = type({ related: 'string' })

export type RelationshipSchema = typeof RelationshipSchema.infer

export const BrokerDataSchema = type(ResourceSchema).and(
  type({
    cluster_id: 'string',
    broker_id: 'number.integer',
    'host?': 'string | null',
    'port?': 'number.integer | null',
    'rack?': 'string | null',
    configs: RelationshipSchema,
    partition_replicas: RelationshipSchema,
  }),
)

export type BrokerDataSchema = typeof BrokerDataSchema.infer

export const BrokerDataListSchema = type(ResourceCollectionSchema).and(
  type({ data: type(BrokerDataSchema).array() }),
)

export type BrokerDataListSchema = typeof BrokerDataListSchema.infer

export const ClusterConfigTypeSchema = type('string')

export type ClusterConfigTypeSchema = typeof ClusterConfigTypeSchema.infer

export const ClusterConfigDataSchema = type(AbstractConfigDataSchema).and(
  type({ config_type: ClusterConfigTypeSchema }),
)

export type ClusterConfigDataSchema = typeof ClusterConfigDataSchema.infer

export const ClusterConfigDataListSchema = type(ResourceCollectionSchema).and(
  type({ data: type(ClusterConfigDataSchema).array() }),
)

export type ClusterConfigDataListSchema = typeof ClusterConfigDataListSchema.infer

export const ClusterDataSchema = type(ResourceSchema).and(
  type({
    cluster_id: 'string',
    'controller?': RelationshipSchema,
    acls: RelationshipSchema,
    brokers: RelationshipSchema,
    broker_configs: RelationshipSchema,
    consumer_groups: RelationshipSchema,
    topics: RelationshipSchema,
    partition_reassignments: RelationshipSchema,
  }),
)

export type ClusterDataSchema = typeof ClusterDataSchema.infer

export const ClusterDataListSchema = type(ResourceCollectionSchema).and(
  type({ data: type(ClusterDataSchema).array() }),
)

export type ClusterDataListSchema = typeof ClusterDataListSchema.infer

export const CreateAclRequestDataSchema = type({
  resource_type: AclResourceTypeSchema,
  resource_name: 'string',
  pattern_type: AclPatternTypeSchema,
  principal: 'string',
  host: 'string',
  operation: AclOperationSchema,
  permission: AclPermissionSchema,
})

export type CreateAclRequestDataSchema = typeof CreateAclRequestDataSchema.infer

export const CreateAclRequestDataListSchema = type({
  data: type(CreateAclRequestDataSchema).array(),
})

export type CreateAclRequestDataListSchema = typeof CreateAclRequestDataListSchema.infer

export const CreateTopicRequestDataSchema = type({
  topic_name: 'string',
  'partitions_count?': 'number.integer',
  'replication_factor?': 'number.integer',
  'replicas_assignments?': type({ '[string]': 'number.integer[]' }),
  'configs?': type(type({ name: 'string', 'value?': 'string | null' })).array(),
  'validate_only?': 'boolean',
})

export type CreateTopicRequestDataSchema = typeof CreateTopicRequestDataSchema.infer

export const ConsumerAssignmentDataSchema = type(ResourceSchema).and(
  type({
    cluster_id: 'string',
    consumer_group_id: 'string',
    consumer_id: 'string',
    topic_name: 'string',
    partition_id: 'number.integer',
    partition: RelationshipSchema,
    lag: RelationshipSchema,
  }),
)

export type ConsumerAssignmentDataSchema = typeof ConsumerAssignmentDataSchema.infer

export const ConsumerAssignmentDataListSchema = type(ResourceCollectionSchema).and(
  type({ data: type(ConsumerAssignmentDataSchema).array() }),
)

export type ConsumerAssignmentDataListSchema = typeof ConsumerAssignmentDataListSchema.infer

export const ConsumerDataSchema = type(ResourceSchema).and(
  type({
    cluster_id: 'string',
    consumer_group_id: 'string',
    consumer_id: 'string',
    'instance_id?': 'string | null',
    client_id: 'string',
    assignments: RelationshipSchema,
  }),
)

export type ConsumerDataSchema = typeof ConsumerDataSchema.infer

export const ConsumerDataListSchema = type(ResourceCollectionSchema).and(
  type({ data: type(ConsumerDataSchema).array() }),
)

export type ConsumerDataListSchema = typeof ConsumerDataListSchema.infer

export const ConsumerGroupStateSchema = type('string')

export type ConsumerGroupStateSchema = typeof ConsumerGroupStateSchema.infer

export const ConsumerGroupTypeSchema = type('string')

export type ConsumerGroupTypeSchema = typeof ConsumerGroupTypeSchema.infer

export const ConsumerGroupDataSchema = type(ResourceSchema).and(
  type({
    cluster_id: 'string',
    consumer_group_id: 'string',
    is_simple: 'boolean',
    partition_assignor: 'string',
    state: ConsumerGroupStateSchema,
    type: ConsumerGroupTypeSchema,
    is_mixed_consumer_group: 'boolean',
    coordinator: RelationshipSchema,
    consumers: RelationshipSchema,
    lag_summary: RelationshipSchema,
  }),
)

export type ConsumerGroupDataSchema = typeof ConsumerGroupDataSchema.infer

export const ConsumerGroupDataListSchema = type(ResourceCollectionSchema).and(
  type({ data: type(ConsumerGroupDataSchema).array() }),
)

export type ConsumerGroupDataListSchema = typeof ConsumerGroupDataListSchema.infer

export const ConsumerLagDataSchema = type(ResourceSchema).and(
  type({
    cluster_id: 'string',
    consumer_group_id: 'string',
    topic_name: 'string',
    partition_id: 'number.integer',
    current_offset: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    log_end_offset: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    lag: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    consumer_id: 'string',
    'instance_id?': 'string | null',
    client_id: 'string',
  }),
)

export type ConsumerLagDataSchema = typeof ConsumerLagDataSchema.infer

export const ConsumerLagDataListSchema = type(ResourceCollectionSchema).and(
  type({ data: type(ConsumerLagDataSchema).array() }),
)

export type ConsumerLagDataListSchema = typeof ConsumerLagDataListSchema.infer

export const ConsumerGroupLagSummaryDataSchema = type(ResourceSchema).and(
  type({
    cluster_id: 'string',
    consumer_group_id: 'string',
    max_lag_consumer_id: 'string',
    'max_lag_instance_id?': 'string | null',
    max_lag_client_id: 'string',
    max_lag_topic_name: 'string',
    max_lag_partition_id: 'number.integer',
    max_lag: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    total_lag: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    max_lag_consumer: RelationshipSchema,
    max_lag_partition: RelationshipSchema,
  }),
)

export type ConsumerGroupLagSummaryDataSchema = typeof ConsumerGroupLagSummaryDataSchema.infer

export const ErrorSchema = type({
  error_code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  message: 'string | null',
})

export type ErrorSchema = typeof ErrorSchema.infer

export const PartitionDataSchema = type(ResourceSchema).and(
  type({
    cluster_id: 'string',
    topic_name: 'string',
    partition_id: 'number.integer',
    'leader?': RelationshipSchema,
    replicas: RelationshipSchema,
    reassignment: RelationshipSchema,
  }),
)

export type PartitionDataSchema = typeof PartitionDataSchema.infer

export const PartitionDataListSchema = type(ResourceCollectionSchema).and(
  type({ data: type(PartitionDataSchema).array() }),
)

export type PartitionDataListSchema = typeof PartitionDataListSchema.infer

export const PartitionWithOffsetsDataSchema = type(ResourceSchema).and(
  type({
    cluster_id: 'string',
    topic_name: 'string',
    partition_id: 'number.integer',
    earliest_offset: 'unknown',
    latest_offset: 'unknown',
  }),
)

export type PartitionWithOffsetsDataSchema = typeof PartitionWithOffsetsDataSchema.infer

export const ProduceResponseDataSchema = type(
  type({
    size: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    type: 'string | null',
    'subject?': 'string | null',
    'schema_id?': 'number.integer | null',
    'schema_version?': 'number.integer | null',
  }),
).or('null')

export type ProduceResponseDataSchema = typeof ProduceResponseDataSchema.infer

export const ProduceBatchResponseSuccessEntrySchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Batch entry ID.'),
  'cluster_id?': 'string',
  'topic_name?': 'string',
  'partition_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'key?': ProduceResponseDataSchema,
  'value?': ProduceResponseDataSchema,
})

export type ProduceBatchResponseSuccessEntrySchema =
  typeof ProduceBatchResponseSuccessEntrySchema.infer

export const ProduceBatchResponseFailureEntrySchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Batch entry ID.'),
  error_code: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Error code.',
  ),
  'message?': type('string').describe('Error message.'),
})

export type ProduceBatchResponseFailureEntrySchema =
  typeof ProduceBatchResponseFailureEntrySchema.infer

export const ProduceBatchResponseSchema = type({
  'successes?': type(ProduceBatchResponseSuccessEntrySchema)
    .array()
    .describe('Successful batch results.'),
  'failures?': type(ProduceBatchResponseFailureEntrySchema)
    .array()
    .describe('Failed batch results.'),
}).describe('Response for producing a batch of records.')

export type ProduceBatchResponseSchema = typeof ProduceBatchResponseSchema.infer

export const ProduceResponseSchema = type({
  error_code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string',
  'cluster_id?': 'string',
  'topic_name?': 'string',
  'partition_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'key?': ProduceResponseDataSchema,
  'value?': ProduceResponseDataSchema,
})

export type ProduceResponseSchema = typeof ProduceResponseSchema.infer

export const ProduceRequestHeaderSchema = type({ name: 'string', 'value?': 'string | null' })

export type ProduceRequestHeaderSchema = typeof ProduceRequestHeaderSchema.infer

export const ProduceRequestDataSchema = type(
  type({
    'type?': 'string',
    'subject?': 'string | null',
    'subject_name_strategy?': 'string | null',
    'schema_id?': 'number.integer | null',
    'schema_version?': 'number.integer | null',
    'schema?': 'string | null',
    'data?': AnyValueSchema,
  }),
).or('null')

export type ProduceRequestDataSchema = typeof ProduceRequestDataSchema.infer

export const ProduceBatchRequestEntrySchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Batch entry ID.'),
  'partition_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'headers?': type(ProduceRequestHeaderSchema).array(),
  'key?': ProduceRequestDataSchema,
  'value?': ProduceRequestDataSchema,
  'timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type ProduceBatchRequestEntrySchema = typeof ProduceBatchRequestEntrySchema.infer

export const ProduceBatchRequestSchema = type({
  entries: type(ProduceBatchRequestEntrySchema).array(),
}).describe('Request for producing a batch of records.')

export type ProduceBatchRequestSchema = typeof ProduceBatchRequestSchema.infer

export const ProduceRequestSchema = type({
  'partition_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'headers?': type(ProduceRequestHeaderSchema).array(),
  'key?': ProduceRequestDataSchema,
  'value?': ProduceRequestDataSchema,
  'timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type ProduceRequestSchema = typeof ProduceRequestSchema.infer

export const ReassignmentDataSchema = type(ResourceSchema).and(
  type({
    cluster_id: 'string',
    topic_name: 'string',
    partition_id: 'number.integer',
    adding_replicas: 'number.integer[]',
    removing_replicas: 'number.integer[]',
    replicas: RelationshipSchema,
  }),
)

export type ReassignmentDataSchema = typeof ReassignmentDataSchema.infer

export const ReassignmentDataListSchema = type(ResourceCollectionSchema).and(
  type({ data: type(ReassignmentDataSchema).array() }),
)

export type ReassignmentDataListSchema = typeof ReassignmentDataListSchema.infer

export const ReplicaDataSchema = type(ResourceSchema).and(
  type({
    cluster_id: 'string',
    topic_name: 'string',
    partition_id: 'number.integer',
    broker_id: 'number.integer',
    is_leader: 'boolean',
    is_in_sync: 'boolean',
    broker: RelationshipSchema,
  }),
)

export type ReplicaDataSchema = typeof ReplicaDataSchema.infer

export const ReplicaDataListSchema = type(ResourceCollectionSchema).and(
  type({ data: type(ReplicaDataSchema).array() }),
)

export type ReplicaDataListSchema = typeof ReplicaDataListSchema.infer

export const TopicConfigDataSchema = type(AbstractConfigDataSchema).and(
  type({ topic_name: 'string' }),
)

export type TopicConfigDataSchema = typeof TopicConfigDataSchema.infer

export const TopicConfigDataListSchema = type(ResourceCollectionSchema).and(
  type({ data: type(TopicConfigDataSchema).array() }),
)

export type TopicConfigDataListSchema = typeof TopicConfigDataListSchema.infer

export const TopicDataSchema = type(ResourceSchema).and(
  type({
    cluster_id: 'string',
    topic_name: 'string',
    is_internal: 'boolean',
    replication_factor: 'number.integer',
    partitions_count: 'number.integer',
    partitions: RelationshipSchema,
    configs: RelationshipSchema,
    partition_reassignments: RelationshipSchema,
    'authorized_operations?': AuthorizedOperationsSchema,
  }),
)

export type TopicDataSchema = typeof TopicDataSchema.infer

export const TopicDataListSchema = type(ResourceCollectionSchema).and(
  type({ data: type(TopicDataSchema).array() }),
)

export type TopicDataListSchema = typeof TopicDataListSchema.infer

export const UpdateConfigRequestDataSchema = type({ 'value?': 'string | null' })

export type UpdateConfigRequestDataSchema = typeof UpdateConfigRequestDataSchema.infer

export const UpdatePartitionCountRequestDataSchema = type({
  partitions_count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type UpdatePartitionCountRequestDataSchema =
  typeof UpdatePartitionCountRequestDataSchema.infer
