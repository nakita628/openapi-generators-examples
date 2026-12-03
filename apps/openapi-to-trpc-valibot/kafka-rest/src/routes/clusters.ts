import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AclDataListSchema,
  AclDataSchema,
  AclOperationSchema,
  AclPatternTypeSchema,
  AclPermissionSchema,
  AclResourceTypeSchema,
  BrokerConfigDataListSchema,
  BrokerConfigDataSchema,
  BrokerDataListSchema,
  BrokerDataSchema,
  ClusterConfigDataListSchema,
  ClusterConfigDataSchema,
  ClusterDataListSchema,
  ClusterDataSchema,
  ConsumerAssignmentDataListSchema,
  ConsumerAssignmentDataSchema,
  ConsumerDataListSchema,
  ConsumerDataSchema,
  ConsumerGroupDataListSchema,
  ConsumerGroupDataSchema,
  ConsumerGroupLagSummaryDataSchema,
  ConsumerLagDataListSchema,
  ConsumerLagDataSchema,
  CreateAclRequestDataListSchema,
  PartitionDataListSchema,
  PartitionDataSchema,
  PartitionWithOffsetsDataSchema,
  ProduceBatchRequestEntrySchema,
  ProduceBatchResponseSchema,
  ProduceRequestDataSchema,
  ProduceRequestHeaderSchema,
  ProduceResponseSchema,
  ReassignmentDataListSchema,
  ReassignmentDataSchema,
  ReplicaDataListSchema,
  ReplicaDataSchema,
  TopicConfigDataListSchema,
  TopicConfigDataSchema,
  TopicDataListSchema,
  TopicDataSchema,
} from '../components'

const t = initTRPC.create()

export const clustersRouter = t.router({
  getClusters: t.procedure.output(ClusterDataListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getClustersClusterId: t.procedure
    .input(v.object({ cluster_id: v.string() }))
    .output(ClusterDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdAclsBatch: t.procedure
    .input(v.object({ cluster_id: v.string(), body: CreateAclRequestDataListSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdAcls: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        resource_type: v.optional(AclResourceTypeSchema),
        resource_name: v.optional(v.string()),
        pattern_type: v.optional(AclPatternTypeSchema),
        principal: v.optional(v.string()),
        host: v.optional(v.string()),
        operation: v.optional(AclOperationSchema),
        permission: v.optional(AclPermissionSchema),
      }),
    )
    .output(AclDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdAcls: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdAcls: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        resource_type: AclResourceTypeSchema,
        resource_name: v.optional(v.string()),
        pattern_type: AclPatternTypeSchema,
        principal: v.optional(v.string()),
        host: v.optional(v.string()),
        operation: AclOperationSchema,
        permission: AclPermissionSchema,
      }),
    )
    .output(v.object({ data: v.array(AclDataSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokerConfigs: t.procedure
    .input(v.object({ cluster_id: v.string() }))
    .output(ClusterConfigDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdBrokerConfigsAlter: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        data: v.array(
          v.object({
            name: v.string(),
            value: v.optional(v.nullable(v.string())),
            operation: v.optional(v.nullable(v.string())),
          }),
        ),
        validate_only: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokerConfigsName: t.procedure
    .input(v.object({ cluster_id: v.string(), name: v.string() }))
    .output(ClusterConfigDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClustersClusterIdBrokerConfigsName: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        name: v.string(),
        value: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdBrokerConfigsName: t.procedure
    .input(v.object({ cluster_id: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokers: t.procedure
    .input(v.object({ cluster_id: v.string() }))
    .output(BrokerDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersBrokerId: t.procedure
    .input(v.object({ cluster_id: v.string(), broker_id: v.pipe(v.number(), v.integer()) }))
    .output(BrokerDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersConfigs: t.procedure
    .input(v.object({ cluster_id: v.string() }))
    .output(BrokerConfigDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersBrokerIdConfigs: t.procedure
    .input(v.object({ cluster_id: v.string(), broker_id: v.pipe(v.number(), v.integer()) }))
    .output(BrokerConfigDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdBrokersBrokerIdConfigsAlter: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        broker_id: v.pipe(v.number(), v.integer()),
        data: v.array(
          v.object({
            name: v.string(),
            value: v.optional(v.nullable(v.string())),
            operation: v.optional(v.nullable(v.string())),
          }),
        ),
        validate_only: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersBrokerIdConfigsName: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        broker_id: v.pipe(v.number(), v.integer()),
        name: v.string(),
      }),
    )
    .output(BrokerConfigDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClustersClusterIdBrokersBrokerIdConfigsName: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        broker_id: v.pipe(v.number(), v.integer()),
        name: v.string(),
        value: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdBrokersBrokerIdConfigsName: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        broker_id: v.pipe(v.number(), v.integer()),
        name: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersBrokerIdPartitionReplicas: t.procedure
    .input(v.object({ cluster_id: v.string(), broker_id: v.pipe(v.number(), v.integer()) }))
    .output(ReplicaDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroups: t.procedure
    .input(v.object({ cluster_id: v.string() }))
    .output(ConsumerGroupDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupId: t.procedure
    .input(v.object({ cluster_id: v.string(), consumer_group_id: v.string() }))
    .output(ConsumerGroupDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumers: t.procedure
    .input(v.object({ cluster_id: v.string(), consumer_group_id: v.string() }))
    .output(ConsumerDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummary: t.procedure
    .input(v.object({ cluster_id: v.string(), consumer_group_id: v.string() }))
    .output(ConsumerGroupLagSummaryDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdLags: t.procedure
    .input(v.object({ cluster_id: v.string(), consumer_group_id: v.string() }))
    .output(ConsumerLagDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionId: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        consumer_group_id: v.string(),
        topic_name: v.string(),
        partition_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ConsumerLagDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerId: t.procedure
    .input(
      v.object({ cluster_id: v.string(), consumer_group_id: v.string(), consumer_id: v.string() }),
    )
    .output(ConsumerDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignments: t.procedure
    .input(
      v.object({ cluster_id: v.string(), consumer_group_id: v.string(), consumer_id: v.string() }),
    )
    .output(ConsumerAssignmentDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionId:
    t.procedure
      .input(
        v.object({
          cluster_id: v.string(),
          consumer_group_id: v.string(),
          consumer_id: v.string(),
          topic_name: v.string(),
          partition_id: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(ConsumerAssignmentDataSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getClustersClusterIdTopics: t.procedure
    .input(v.object({ cluster_id: v.string() }))
    .output(TopicDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdTopics: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        topic_name: v.string(),
        partitions_count: v.optional(v.pipe(v.number(), v.integer())),
        replication_factor: v.optional(v.pipe(v.number(), v.integer())),
        replicas_assignments: v.optional(
          v.record(v.string(), v.array(v.pipe(v.number(), v.integer()))),
        ),
        configs: v.optional(
          v.array(v.object({ name: v.string(), value: v.optional(v.nullable(v.string())) })),
        ),
        validate_only: v.optional(v.boolean()),
      }),
    )
    .output(TopicDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicName: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        topic_name: v.string(),
        include_authorized_operations: v.optional(v.boolean()),
      }),
    )
    .output(TopicDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdTopicsTopicName: t.procedure
    .input(v.object({ cluster_id: v.string(), topic_name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchClustersClusterIdTopicsTopicName: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        topic_name: v.string(),
        partitions_count: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(TopicDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNameConfigs: t.procedure
    .input(v.object({ cluster_id: v.string(), topic_name: v.string() }))
    .output(TopicConfigDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdTopicsTopicNameConfigsAlter: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        topic_name: v.string(),
        data: v.array(
          v.object({
            name: v.string(),
            value: v.optional(v.nullable(v.string())),
            operation: v.optional(v.nullable(v.string())),
          }),
        ),
        validate_only: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNameConfigsName: t.procedure
    .input(v.object({ cluster_id: v.string(), topic_name: v.string(), name: v.string() }))
    .output(TopicConfigDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClustersClusterIdTopicsTopicNameConfigsName: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        topic_name: v.string(),
        name: v.string(),
        value: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdTopicsTopicNameConfigsName: t.procedure
    .input(v.object({ cluster_id: v.string(), topic_name: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffset: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        topic_name: v.string(),
        partition_id: v.pipe(v.number(), v.integer()),
        offset_type: v.optional(v.string()),
      }),
    )
    .output(PartitionWithOffsetsDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitions: t.procedure
    .input(v.object({ cluster_id: v.string(), topic_name: v.string() }))
    .output(PartitionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionId: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        topic_name: v.string(),
        partition_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(PartitionDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsPartitionsReassignment: t.procedure
    .input(v.object({ cluster_id: v.string() }))
    .output(ReassignmentDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsReassignment: t.procedure
    .input(v.object({ cluster_id: v.string(), topic_name: v.string() }))
    .output(ReassignmentDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignment: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        topic_name: v.string(),
        partition_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ReassignmentDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicas: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        topic_name: v.string(),
        partition_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ReplicaDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerId: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        topic_name: v.string(),
        partition_id: v.pipe(v.number(), v.integer()),
        broker_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ReplicaDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsConfigs: t.procedure
    .input(v.object({ cluster_id: v.string() }))
    .output(TopicConfigDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdTopicsTopicNameRecords: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        topic_name: v.string(),
        partition_id: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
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
      }),
    )
    .output(ProduceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdTopicsTopicNameRecordsBatch: t.procedure
    .input(
      v.object({
        cluster_id: v.string(),
        topic_name: v.string(),
        entries: v.array(ProduceBatchRequestEntrySchema),
      }),
    )
    .output(ProduceBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
