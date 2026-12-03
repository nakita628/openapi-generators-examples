import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ cluster_id: z.string() }))
    .output(ClusterDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdAclsBatch: t.procedure
    .input(z.object({ cluster_id: z.string(), body: CreateAclRequestDataListSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdAcls: t.procedure
    .input(
      z.object({
        cluster_id: z.string(),
        resource_type: AclResourceTypeSchema.exactOptional(),
        resource_name: z.string().exactOptional(),
        pattern_type: AclPatternTypeSchema.exactOptional(),
        principal: z.string().exactOptional(),
        host: z.string().exactOptional(),
        operation: AclOperationSchema.exactOptional(),
        permission: AclPermissionSchema.exactOptional(),
      }),
    )
    .output(AclDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdAcls: t.procedure
    .input(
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdAcls: t.procedure
    .input(
      z.object({
        cluster_id: z.string(),
        resource_type: AclResourceTypeSchema,
        resource_name: z.string().exactOptional(),
        pattern_type: AclPatternTypeSchema,
        principal: z.string().exactOptional(),
        host: z.string().exactOptional(),
        operation: AclOperationSchema,
        permission: AclPermissionSchema,
      }),
    )
    .output(z.object({ data: z.array(AclDataSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokerConfigs: t.procedure
    .input(z.object({ cluster_id: z.string() }))
    .output(ClusterConfigDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdBrokerConfigsAlter: t.procedure
    .input(
      z.object({
        cluster_id: z.string(),
        data: z.array(
          z.object({
            name: z.string(),
            value: z.string().nullable().exactOptional(),
            operation: z.string().nullable().exactOptional(),
          }),
        ),
        validate_only: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokerConfigsName: t.procedure
    .input(z.object({ cluster_id: z.string(), name: z.string() }))
    .output(ClusterConfigDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClustersClusterIdBrokerConfigsName: t.procedure
    .input(
      z.object({
        cluster_id: z.string(),
        name: z.string(),
        value: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdBrokerConfigsName: t.procedure
    .input(z.object({ cluster_id: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokers: t.procedure
    .input(z.object({ cluster_id: z.string() }))
    .output(BrokerDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersBrokerId: t.procedure
    .input(z.object({ cluster_id: z.string(), broker_id: z.int() }))
    .output(BrokerDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersConfigs: t.procedure
    .input(z.object({ cluster_id: z.string() }))
    .output(BrokerConfigDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersBrokerIdConfigs: t.procedure
    .input(z.object({ cluster_id: z.string(), broker_id: z.int() }))
    .output(BrokerConfigDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdBrokersBrokerIdConfigsAlter: t.procedure
    .input(
      z.object({
        cluster_id: z.string(),
        broker_id: z.int(),
        data: z.array(
          z.object({
            name: z.string(),
            value: z.string().nullable().exactOptional(),
            operation: z.string().nullable().exactOptional(),
          }),
        ),
        validate_only: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersBrokerIdConfigsName: t.procedure
    .input(z.object({ cluster_id: z.string(), broker_id: z.int(), name: z.string() }))
    .output(BrokerConfigDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClustersClusterIdBrokersBrokerIdConfigsName: t.procedure
    .input(
      z.object({
        cluster_id: z.string(),
        broker_id: z.int(),
        name: z.string(),
        value: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdBrokersBrokerIdConfigsName: t.procedure
    .input(z.object({ cluster_id: z.string(), broker_id: z.int(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersBrokerIdPartitionReplicas: t.procedure
    .input(z.object({ cluster_id: z.string(), broker_id: z.int() }))
    .output(ReplicaDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroups: t.procedure
    .input(z.object({ cluster_id: z.string() }))
    .output(ConsumerGroupDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupId: t.procedure
    .input(z.object({ cluster_id: z.string(), consumer_group_id: z.string() }))
    .output(ConsumerGroupDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumers: t.procedure
    .input(z.object({ cluster_id: z.string(), consumer_group_id: z.string() }))
    .output(ConsumerDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummary: t.procedure
    .input(z.object({ cluster_id: z.string(), consumer_group_id: z.string() }))
    .output(ConsumerGroupLagSummaryDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdLags: t.procedure
    .input(z.object({ cluster_id: z.string(), consumer_group_id: z.string() }))
    .output(ConsumerLagDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionId: t.procedure
    .input(
      z.object({
        cluster_id: z.string(),
        consumer_group_id: z.string(),
        topic_name: z.string(),
        partition_id: z.int(),
      }),
    )
    .output(ConsumerLagDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerId: t.procedure
    .input(
      z.object({ cluster_id: z.string(), consumer_group_id: z.string(), consumer_id: z.string() }),
    )
    .output(ConsumerDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignments: t.procedure
    .input(
      z.object({ cluster_id: z.string(), consumer_group_id: z.string(), consumer_id: z.string() }),
    )
    .output(ConsumerAssignmentDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionId:
    t.procedure
      .input(
        z.object({
          cluster_id: z.string(),
          consumer_group_id: z.string(),
          consumer_id: z.string(),
          topic_name: z.string(),
          partition_id: z.int(),
        }),
      )
      .output(ConsumerAssignmentDataSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getClustersClusterIdTopics: t.procedure
    .input(z.object({ cluster_id: z.string() }))
    .output(TopicDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdTopics: t.procedure
    .input(
      z.object({
        cluster_id: z.string(),
        topic_name: z.string(),
        partitions_count: z.int().exactOptional(),
        replication_factor: z.int().exactOptional(),
        replicas_assignments: z.record(z.string(), z.array(z.int())).exactOptional(),
        configs: z
          .array(z.object({ name: z.string(), value: z.string().nullable().exactOptional() }))
          .exactOptional(),
        validate_only: z.boolean().exactOptional(),
      }),
    )
    .output(TopicDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicName: t.procedure
    .input(
      z.object({
        cluster_id: z.string(),
        topic_name: z.string(),
        include_authorized_operations: z.boolean().exactOptional(),
      }),
    )
    .output(TopicDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdTopicsTopicName: t.procedure
    .input(z.object({ cluster_id: z.string(), topic_name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchClustersClusterIdTopicsTopicName: t.procedure
    .input(
      z.object({ cluster_id: z.string(), topic_name: z.string(), partitions_count: z.int32() }),
    )
    .output(TopicDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNameConfigs: t.procedure
    .input(z.object({ cluster_id: z.string(), topic_name: z.string() }))
    .output(TopicConfigDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdTopicsTopicNameConfigsAlter: t.procedure
    .input(
      z.object({
        cluster_id: z.string(),
        topic_name: z.string(),
        data: z.array(
          z.object({
            name: z.string(),
            value: z.string().nullable().exactOptional(),
            operation: z.string().nullable().exactOptional(),
          }),
        ),
        validate_only: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNameConfigsName: t.procedure
    .input(z.object({ cluster_id: z.string(), topic_name: z.string(), name: z.string() }))
    .output(TopicConfigDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClustersClusterIdTopicsTopicNameConfigsName: t.procedure
    .input(
      z.object({
        cluster_id: z.string(),
        topic_name: z.string(),
        name: z.string(),
        value: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdTopicsTopicNameConfigsName: t.procedure
    .input(z.object({ cluster_id: z.string(), topic_name: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffset: t.procedure
    .input(
      z.object({
        cluster_id: z.string(),
        topic_name: z.string(),
        partition_id: z.int(),
        offset_type: z.string().exactOptional(),
      }),
    )
    .output(PartitionWithOffsetsDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitions: t.procedure
    .input(z.object({ cluster_id: z.string(), topic_name: z.string() }))
    .output(PartitionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionId: t.procedure
    .input(z.object({ cluster_id: z.string(), topic_name: z.string(), partition_id: z.int() }))
    .output(PartitionDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsPartitionsReassignment: t.procedure
    .input(z.object({ cluster_id: z.string() }))
    .output(ReassignmentDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsReassignment: t.procedure
    .input(z.object({ cluster_id: z.string(), topic_name: z.string() }))
    .output(ReassignmentDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignment: t.procedure
    .input(z.object({ cluster_id: z.string(), topic_name: z.string(), partition_id: z.int() }))
    .output(ReassignmentDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicas: t.procedure
    .input(z.object({ cluster_id: z.string(), topic_name: z.string(), partition_id: z.int() }))
    .output(ReplicaDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerId: t.procedure
    .input(
      z.object({
        cluster_id: z.string(),
        topic_name: z.string(),
        partition_id: z.int(),
        broker_id: z.int(),
      }),
    )
    .output(ReplicaDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsConfigs: t.procedure
    .input(z.object({ cluster_id: z.string() }))
    .output(TopicConfigDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdTopicsTopicNameRecords: t.procedure
    .input(
      z.object({
        cluster_id: z.string(),
        topic_name: z.string(),
        partition_id: z.int32().nullable().exactOptional(),
        headers: z.array(ProduceRequestHeaderSchema).exactOptional(),
        key: ProduceRequestDataSchema.exactOptional(),
        value: ProduceRequestDataSchema.exactOptional(),
        timestamp: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(ProduceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdTopicsTopicNameRecordsBatch: t.procedure
    .input(
      z.object({
        cluster_id: z.string(),
        topic_name: z.string(),
        entries: z.array(ProduceBatchRequestEntrySchema),
      }),
    )
    .output(ProduceBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
