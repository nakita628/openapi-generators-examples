import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getClusters: t.procedure.output(Schema.toStandardSchemaV1(ClusterDataListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getClustersClusterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClusterDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdAclsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, body: CreateAclRequestDataListSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdAcls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          resource_type: Schema.optionalKey(AclResourceTypeSchema),
          resource_name: Schema.optionalKey(Schema.String),
          pattern_type: Schema.optionalKey(AclPatternTypeSchema),
          principal: Schema.optionalKey(Schema.String),
          host: Schema.optionalKey(Schema.String),
          operation: Schema.optionalKey(AclOperationSchema),
          permission: Schema.optionalKey(AclPermissionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdAcls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          resource_type: AclResourceTypeSchema,
          resource_name: Schema.String,
          pattern_type: AclPatternTypeSchema,
          principal: Schema.String,
          host: Schema.String,
          operation: AclOperationSchema,
          permission: AclPermissionSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdAcls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          resource_type: AclResourceTypeSchema,
          resource_name: Schema.optionalKey(Schema.String),
          pattern_type: AclPatternTypeSchema,
          principal: Schema.optionalKey(Schema.String),
          host: Schema.optionalKey(Schema.String),
          operation: AclOperationSchema,
          permission: AclPermissionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.Array(AclDataSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokerConfigs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClusterConfigDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdBrokerConfigsAlter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          data: Schema.Array(
            Schema.Struct({
              name: Schema.String,
              value: Schema.optionalKey(Schema.NullOr(Schema.String)),
              operation: Schema.optionalKey(Schema.NullOr(Schema.String)),
            }),
          ),
          validate_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokerConfigsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String, name: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ClusterConfigDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClustersClusterIdBrokerConfigsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          name: Schema.String,
          value: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdBrokerConfigsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String, name: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BrokerDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersBrokerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrokerDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersConfigs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BrokerConfigDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersBrokerIdConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrokerConfigDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdBrokersBrokerIdConfigsAlter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.Number.check(Schema.isInt()),
          data: Schema.Array(
            Schema.Struct({
              name: Schema.String,
              value: Schema.optionalKey(Schema.NullOr(Schema.String)),
              operation: Schema.optionalKey(Schema.NullOr(Schema.String)),
            }),
          ),
          validate_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersBrokerIdConfigsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.Number.check(Schema.isInt()),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrokerConfigDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClustersClusterIdBrokersBrokerIdConfigsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.Number.check(Schema.isInt()),
          name: Schema.String,
          value: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdBrokersBrokerIdConfigsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.Number.check(Schema.isInt()),
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdBrokersBrokerIdPartitionReplicas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          broker_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReplicaDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroups: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ConsumerGroupDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, consumer_group_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsumerGroupDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, consumer_group_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsumerDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, consumer_group_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsumerGroupLagSummaryDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdLags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, consumer_group_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsumerLagDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          consumer_group_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsumerLagDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          consumer_group_id: Schema.String,
          consumer_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsumerDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          consumer_group_id: Schema.String,
          consumer_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsumerAssignmentDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            cluster_id: Schema.String,
            consumer_group_id: Schema.String,
            consumer_id: Schema.String,
            topic_name: Schema.String,
            partition_id: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ConsumerAssignmentDataSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getClustersClusterIdTopics: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TopicDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdTopics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partitions_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          replication_factor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          replicas_assignments: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.Number.check(Schema.isInt()))),
          ),
          configs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.String,
                value: Schema.optionalKey(Schema.NullOr(Schema.String)),
              }),
            ),
          ),
          validate_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TopicDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          include_authorized_operations: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TopicDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdTopicsTopicName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchClustersClusterIdTopicsTopicName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partitions_count: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TopicDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNameConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TopicConfigDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdTopicsTopicNameConfigsAlter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          data: Schema.Array(
            Schema.Struct({
              name: Schema.String,
              value: Schema.optionalKey(Schema.NullOr(Schema.String)),
              operation: Schema.optionalKey(Schema.NullOr(Schema.String)),
            }),
          ),
          validate_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNameConfigsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TopicConfigDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClustersClusterIdTopicsTopicNameConfigsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          name: Schema.String,
          value: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClustersClusterIdTopicsTopicNameConfigsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.Number.check(Schema.isInt()),
          offset_type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartitionWithOffsetsDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartitionDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartitionDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsPartitionsReassignment: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReassignmentDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsReassignment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cluster_id: Schema.String, topic_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReassignmentDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReassignmentDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReplicaDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.Number.check(Schema.isInt()),
          broker_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReplicaDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClustersClusterIdTopicsConfigs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cluster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TopicConfigDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdTopicsTopicNameRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          partition_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          headers: Schema.optionalKey(Schema.Array(ProduceRequestHeaderSchema)),
          key: Schema.optionalKey(ProduceRequestDataSchema),
          value: Schema.optionalKey(ProduceRequestDataSchema),
          timestamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProduceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClustersClusterIdTopicsTopicNameRecordsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_id: Schema.String,
          topic_name: Schema.String,
          entries: Schema.Array(ProduceBatchRequestEntrySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProduceBatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
