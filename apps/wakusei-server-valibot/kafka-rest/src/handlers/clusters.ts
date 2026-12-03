import { os } from '@orpc/server'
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

export const getClusters = os
  .route({
    method: 'GET',
    path: '/clusters',
    tags: ['Cluster (v3)'],
    summary: 'List Clusters',
    description:
      "[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\n'Return a list of known Kafka clusters. Currently both Kafka and Kafka REST\nProxy are only aware of the Kafka cluster pointed at by the\n``bootstrap.servers`` configuration. Therefore only one Kafka cluster will be returned in the\nresponse.'",
    successDescription: 'The list of Kafka clusters.',
  })
  .output(ClusterDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterId = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}',
    tags: ['Cluster (v3)'],
    summary: 'Get Cluster',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the Kafka cluster with the specified ``cluster_id``.',
    successDescription: 'The Kafka cluster.',
  })
  .input(v.object({ cluster_id: v.string() }))
  .output(ClusterDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClustersClusterIdAclsBatch = os
  .route({
    method: 'POST',
    path: '/clusters/{cluster_id}/acls:batch',
    tags: ['ACL (v3)'],
    summary: 'Batch Create ACLs',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nCreate ACLs.',
    successStatus: 201,
  })
  .input(v.object({ cluster_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdAcls = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/acls',
    tags: ['ACL (v3)'],
    summary: 'List ACLs',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn a list of ACLs that match the search criteria.',
    successDescription: 'The list of ACLs.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClustersClusterIdAcls = os
  .route({
    method: 'POST',
    path: '/clusters/{cluster_id}/acls',
    tags: ['ACL (v3)'],
    summary: 'Create an ACL',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nCreate an ACL.',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClustersClusterIdAcls = os
  .route({
    method: 'DELETE',
    path: '/clusters/{cluster_id}/acls',
    tags: ['ACL (v3)'],
    summary: 'Delete ACLs',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nDelete the ACLs that match the search criteria.',
    successDescription: 'The list of deleted ACLs.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdBrokerConfigs = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/broker-configs',
    tags: ['Configs (v3)'],
    summary: 'List Dynamic Broker Configs',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn a list of dynamic cluster-wide broker configuration parameters for the specified Kafka\ncluster. Returns an empty list if there are no dynamic cluster-wide broker configuration parameters.',
    successDescription: 'The list of cluster configs.',
  })
  .input(v.object({ cluster_id: v.string() }))
  .output(ClusterConfigDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClustersClusterIdBrokerConfigsAlter = os
  .route({
    method: 'POST',
    path: '/clusters/{cluster_id}/broker-configs:alter',
    tags: ['Configs (v3)'],
    summary: 'Batch Alter Dynamic Broker Configs',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate or delete a set of dynamic cluster-wide broker configuration parameters.',
    successStatus: 204,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdBrokerConfigsName = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/broker-configs/{name}',
    tags: ['Configs (v3)'],
    summary: 'Get Dynamic Broker Config',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the dynamic cluster-wide broker configuration parameter specified by ``name``.',
    successDescription: 'The cluster configuration parameter.',
  })
  .input(v.object({ cluster_id: v.string(), name: v.string() }))
  .output(ClusterConfigDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClustersClusterIdBrokerConfigsName = os
  .route({
    method: 'PUT',
    path: '/clusters/{cluster_id}/broker-configs/{name}',
    tags: ['Configs (v3)'],
    summary: 'Update Dynamic Broker Config',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate the dynamic cluster-wide broker configuration parameter specified by ``name``.',
    successStatus: 204,
  })
  .input(
    v.object({
      cluster_id: v.string(),
      name: v.string(),
      value: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClustersClusterIdBrokerConfigsName = os
  .route({
    method: 'DELETE',
    path: '/clusters/{cluster_id}/broker-configs/{name}',
    tags: ['Configs (v3)'],
    summary: 'Reset Dynamic Broker Config',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReset the configuration parameter specified by ``name`` to its\ndefault value by deleting a dynamic cluster-wide configuration.',
    successStatus: 204,
  })
  .input(v.object({ cluster_id: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdBrokers = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/brokers',
    tags: ['Broker (v3)'],
    summary: 'List Brokers',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn a list of brokers that belong to the specified\nKafka cluster.',
    successDescription: 'The list of brokers.',
  })
  .input(v.object({ cluster_id: v.string() }))
  .output(BrokerDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdBrokersBrokerId = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/brokers/{broker_id}',
    tags: ['Broker (v3)'],
    summary: 'Get Broker',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the broker specified by ``broker_id``.',
    successDescription: 'The broker.',
  })
  .input(
    v.object({
      cluster_id: v.string(),
      broker_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(BrokerDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdBrokersConfigs = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/brokers/-/configs',
    tags: ['Configs (v3)'],
    summary: 'List Dynamic Broker Configs',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of dynamic configuration parameters for all the brokers in the given Kafka cluster.',
    successDescription: 'The list of broker configs.',
  })
  .input(v.object({ cluster_id: v.string() }))
  .output(BrokerConfigDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdBrokersBrokerIdConfigs = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/brokers/{broker_id}/configs',
    tags: ['Configs (v3)'],
    summary: 'List Broker Configs',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of configuration parameters that belong to the specified Kafka broker.',
    successDescription: 'The list of broker configs.',
  })
  .input(
    v.object({
      cluster_id: v.string(),
      broker_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(BrokerConfigDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClustersClusterIdBrokersBrokerIdConfigsAlter = os
  .route({
    method: 'POST',
    path: '/clusters/{cluster_id}/brokers/{broker_id}/configs:alter',
    tags: ['Configs (v3)'],
    summary: 'Batch Alter Broker Configs',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate or delete a set of broker configuration parameters.',
    successStatus: 204,
  })
  .input(
    v.object({
      cluster_id: v.string(),
      broker_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdBrokersBrokerIdConfigsName = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/brokers/{broker_id}/configs/{name}',
    tags: ['Configs (v3)'],
    summary: 'Get Broker Config',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the configuration parameter specified by ``name``.',
    successDescription: 'The broker configuration parameter.',
  })
  .input(
    v.object({
      cluster_id: v.string(),
      broker_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.string(),
    }),
  )
  .output(BrokerConfigDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClustersClusterIdBrokersBrokerIdConfigsName = os
  .route({
    method: 'PUT',
    path: '/clusters/{cluster_id}/brokers/{broker_id}/configs/{name}',
    tags: ['Configs (v3)'],
    summary: 'Update Broker Config',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate the configuration parameter specified by ``name``.',
    successStatus: 204,
  })
  .input(
    v.object({
      cluster_id: v.string(),
      broker_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.string(),
      value: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClustersClusterIdBrokersBrokerIdConfigsName = os
  .route({
    method: 'DELETE',
    path: '/clusters/{cluster_id}/brokers/{broker_id}/configs/{name}',
    tags: ['Configs (v3)'],
    summary: 'Reset Broker Config',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReset the configuration parameter specified by ``name`` to its default value.',
    successStatus: 204,
  })
  .input(
    v.object({
      cluster_id: v.string(),
      broker_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdBrokersBrokerIdPartitionReplicas = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/brokers/{broker_id}/partition-replicas',
    tags: ['Broker (v3)', 'Replica (v3)'],
    summary: 'List Replicas by Broker',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of replicas assigned to the specified broker.',
    successDescription: 'The list of replicas.',
  })
  .input(
    v.object({
      cluster_id: v.string(),
      broker_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ReplicaDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdConsumerGroups = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/consumer-groups',
    tags: ['Consumer Group (v3)'],
    summary: 'List Consumer Groups',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of consumer groups that belong to the specified\nKafka cluster.',
    successDescription: 'The list of consumer groups.',
  })
  .input(v.object({ cluster_id: v.string() }))
  .output(ConsumerGroupDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdConsumerGroupsConsumerGroupId = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}',
    tags: ['Consumer Group (v3)'],
    summary: 'Get Consumer Group',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the consumer group specified by the ``consumer_group_id``.',
    successDescription: 'The consumer group.',
  })
  .input(v.object({ cluster_id: v.string(), consumer_group_id: v.string() }))
  .output(ConsumerGroupDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumers = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/consumers',
    tags: ['Consumer Group (v3)'],
    summary: 'List Consumers',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn a list of consumers that belong to the specified consumer\ngroup.',
    successDescription: 'The list of consumers.',
  })
  .input(v.object({ cluster_id: v.string(), consumer_group_id: v.string() }))
  .output(ConsumerDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummary = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/lag-summary',
    tags: ['Consumer Group (v3)'],
    summary: 'Get Consumer Group Lag Summary',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy) [![Available in dedicated clusters only](https://img.shields.io/badge/-Available%20in%20dedicated%20clusters%20only-%23bc8540)](https://docs.confluent.io/cloud/current/clusters/cluster-types.html#dedicated-cluster)\n\nReturn the maximum and total lag of the consumers belonging to the\nspecified consumer group.',
    successDescription: 'The max and total consumer lag in a consumer group.',
  })
  .input(v.object({ cluster_id: v.string(), consumer_group_id: v.string() }))
  .output(ConsumerGroupLagSummaryDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdConsumerGroupsConsumerGroupIdLags = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/lags',
    tags: ['Consumer Group (v3)'],
    summary: 'List Consumer Lags',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy) [![Available in dedicated clusters only](https://img.shields.io/badge/-Available%20in%20dedicated%20clusters%20only-%23bc8540)](https://docs.confluent.io/cloud/current/clusters/cluster-types.html#dedicated-cluster)\n\nReturn a list of consumer lags of the consumers belonging to the\nspecified consumer group.',
    successDescription: 'The list of consumer lags.',
  })
  .input(v.object({ cluster_id: v.string(), consumer_group_id: v.string() }))
  .output(ConsumerLagDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionId =
  os
    .route({
      method: 'GET',
      path: '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/lags/{topic_name}/partitions/{partition_id}',
      tags: ['Consumer Group (v3)'],
      summary: 'Get Consumer Lag',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy) [![Available in dedicated clusters only](https://img.shields.io/badge/-Available%20in%20dedicated%20clusters%20only-%23bc8540)](https://docs.confluent.io/cloud/current/clusters/cluster-types.html#dedicated-cluster)\n\nReturn the consumer lag on a partition with the given `partition_id`.',
      successDescription: 'The consumer lag.',
    })
    .input(
      v.object({
        cluster_id: v.string(),
        consumer_group_id: v.string(),
        topic_name: v.string(),
        partition_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ConsumerLagDataSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerId = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/consumers/{consumer_id}',
    tags: ['Consumer Group (v3)'],
    summary: 'Get Consumer',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the consumer specified by the ``consumer_id``.',
    successDescription: 'The consumer.',
  })
  .input(
    v.object({ cluster_id: v.string(), consumer_group_id: v.string(), consumer_id: v.string() }),
  )
  .output(ConsumerDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignments = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/consumers/{consumer_id}/assignments',
    tags: ['Consumer Group (v3)'],
    summary: 'List Consumer Assignments',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn a list of partition assignments for the specified consumer.',
    successDescription: 'The list of consumer group assignments.',
  })
  .input(
    v.object({ cluster_id: v.string(), consumer_group_id: v.string(), consumer_id: v.string() }),
  )
  .output(ConsumerAssignmentDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionId =
  os
    .route({
      method: 'GET',
      path: '/clusters/{cluster_id}/consumer-groups/{consumer_group_id}/consumers/{consumer_id}/assignments/{topic_name}/partitions/{partition_id}',
      tags: ['Consumer Group (v3)'],
      summary: 'Get Consumer Assignment',
      description:
        '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn information about the assignment for the specified consumer\nto the specified partition.',
      successDescription: 'The consumer group assignment.',
    })
    .input(
      v.object({
        cluster_id: v.string(),
        consumer_group_id: v.string(),
        consumer_id: v.string(),
        topic_name: v.string(),
        partition_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ConsumerAssignmentDataSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdTopics = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/topics',
    tags: ['Topic (v3)'],
    summary: 'List Topics',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of topics that belong to the specified Kafka cluster.',
    successDescription: 'The list of topics.',
  })
  .input(v.object({ cluster_id: v.string() }))
  .output(TopicDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClustersClusterIdTopics = os
  .route({
    method: 'POST',
    path: '/clusters/{cluster_id}/topics',
    tags: ['Topic (v3)'],
    summary: 'Create Topic',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nCreate a topic.\nAlso supports a dry-run mode that only validates whether the topic creation would succeed\nif the ``validate_only`` request property is explicitly specified and set to true.',
    successDescription: 'The created topic.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdTopicsTopicName = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/topics/{topic_name}',
    tags: ['Topic (v3)'],
    summary: 'Get Topic',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the topic with the given `topic_name`.',
    successDescription: 'The topic.',
  })
  .input(
    v.object({
      cluster_id: v.string(),
      topic_name: v.string(),
      include_authorized_operations: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(TopicDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClustersClusterIdTopicsTopicName = os
  .route({
    method: 'DELETE',
    path: '/clusters/{cluster_id}/topics/{topic_name}',
    tags: ['Topic (v3)'],
    summary: 'Delete Topic',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nDelete the topic with the given `topic_name`.',
    successStatus: 204,
  })
  .input(v.object({ cluster_id: v.string(), topic_name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchClustersClusterIdTopicsTopicName = os
  .route({
    method: 'PATCH',
    path: '/clusters/{cluster_id}/topics/{topic_name}',
    tags: ['Topic (v3)'],
    summary: 'Update Partition Count',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nIncrease the number of partitions for a topic.  ',
    successDescription: 'The topic.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdTopicsTopicNameConfigs = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/topics/{topic_name}/configs',
    tags: ['Configs (v3)'],
    summary: 'List Topic Configs',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of configuration parameters that belong to the specified topic.',
    successDescription: 'The list of cluster configs.',
  })
  .input(v.object({ cluster_id: v.string(), topic_name: v.string() }))
  .output(TopicConfigDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClustersClusterIdTopicsTopicNameConfigsAlter = os
  .route({
    method: 'POST',
    path: '/clusters/{cluster_id}/topics/{topic_name}/configs:alter',
    tags: ['Configs (v3)'],
    summary: 'Batch Alter Topic Configs',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate or delete a set of topic configuration parameters.\nAlso supports a dry-run mode that only validates whether the operation would succeed if the\n``validate_only`` request property is explicitly specified and set to true.',
    successStatus: 204,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdTopicsTopicNameConfigsName = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/topics/{topic_name}/configs/{name}',
    tags: ['Configs (v3)'],
    summary: 'Get Topic Config',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the configuration parameter with the given `name`.',
    successDescription: 'The topic configuration parameter.',
  })
  .input(v.object({ cluster_id: v.string(), topic_name: v.string(), name: v.string() }))
  .output(TopicConfigDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClustersClusterIdTopicsTopicNameConfigsName = os
  .route({
    method: 'PUT',
    path: '/clusters/{cluster_id}/topics/{topic_name}/configs/{name}',
    tags: ['Configs (v3)'],
    summary: 'Update Topic Config',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nUpdate the configuration parameter with given `name`.',
    successStatus: 204,
  })
  .input(
    v.object({
      cluster_id: v.string(),
      topic_name: v.string(),
      name: v.string(),
      value: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClustersClusterIdTopicsTopicNameConfigsName = os
  .route({
    method: 'DELETE',
    path: '/clusters/{cluster_id}/topics/{topic_name}/configs/{name}',
    tags: ['Configs (v3)'],
    summary: 'Reset Topic Config',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReset the configuration parameter with given `name` to its default value.',
    successStatus: 204,
  })
  .input(v.object({ cluster_id: v.string(), topic_name: v.string(), name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffset = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/topics/{topic_name}/partitions/{partition_id}/offset',
    tags: ['Partition (v3)'],
    summary: 'List Partition Offsets',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the earliest and latest offsets of a partition with the given `partition_id`.',
    successDescription: 'The earliest and latest offsets of a partition',
  })
  .input(
    v.object({
      cluster_id: v.string(),
      topic_name: v.string(),
      partition_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset_type: v.optional(v.string()),
    }),
  )
  .output(PartitionWithOffsetsDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdTopicsTopicNamePartitions = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/topics/{topic_name}/partitions',
    tags: ['Partition (v3)'],
    summary: 'List Partitions',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of partitions that belong to the specified topic.',
    successDescription: 'The list of partitions.',
  })
  .input(v.object({ cluster_id: v.string(), topic_name: v.string() }))
  .output(PartitionDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionId = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/topics/{topic_name}/partitions/{partition_id}',
    tags: ['Partition (v3)'],
    summary: 'Get Partition',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the partition with the given `partition_id`.',
    successDescription: 'The partition',
  })
  .input(
    v.object({
      cluster_id: v.string(),
      topic_name: v.string(),
      partition_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PartitionDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdTopicsPartitionsReassignment = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/topics/-/partitions/-/reassignment',
    tags: ['Partition (v3)'],
    summary: 'List All Replica Reassignments',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of all ongoing replica reassignments in the given Kafka cluster.',
    successDescription: 'The ongoing replicas reassignments.',
  })
  .input(v.object({ cluster_id: v.string() }))
  .output(ReassignmentDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdTopicsTopicNamePartitionsReassignment = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/topics/{topic_name}/partitions/-/reassignment',
    tags: ['Partition (v3)'],
    summary: 'List Replica Reassignments By Topic',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of ongoing replica reassignments for the given topic.',
    successDescription: 'The ongoing replicas reassignments.',
  })
  .input(v.object({ cluster_id: v.string(), topic_name: v.string() }))
  .output(ReassignmentDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignment = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/topics/{topic_name}/partitions/{partition_id}/reassignment',
    tags: ['Partition (v3)'],
    summary: 'Get Replica Reassignments',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of ongoing replica reassignments for the given partition.',
    successDescription: 'The ongoing replicas reassignments.',
  })
  .input(
    v.object({
      cluster_id: v.string(),
      topic_name: v.string(),
      partition_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ReassignmentDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicas = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/topics/{topic_name}/partitions/{partition_id}/replicas',
    tags: ['Replica (v3)'],
    summary: 'List Replicas',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of replicas for the specified partition.',
    successDescription: 'The list of replicas.',
  })
  .input(
    v.object({
      cluster_id: v.string(),
      topic_name: v.string(),
      partition_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ReplicaDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerId = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/topics/{topic_name}/partitions/{partition_id}/replicas/{broker_id}',
    tags: ['Replica (v3)'],
    summary: 'Get Replica',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the replica for the specified partition assigned to the specified broker.',
    successDescription: 'The replica.',
  })
  .input(
    v.object({
      cluster_id: v.string(),
      topic_name: v.string(),
      partition_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      broker_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ReplicaDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClustersClusterIdTopicsConfigs = os
  .route({
    method: 'GET',
    path: '/clusters/{cluster_id}/topics/-/configs',
    tags: ['Configs (v3)'],
    summary: 'List All Topic Configs',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nReturn the list of configuration parameters for all topics hosted by the specified\ncluster.',
    successDescription: 'The list of cluster configs.',
  })
  .input(v.object({ cluster_id: v.string() }))
  .output(TopicConfigDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClustersClusterIdTopicsTopicNameRecords = os
  .route({
    method: 'POST',
    path: '/clusters/{cluster_id}/topics/{topic_name}/records',
    tags: ['Records (v3)'],
    summary: 'Produce Records',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nProduce records to the given topic, returning delivery reports for each\n            record produced. This API can be used in streaming mode by setting "Transfer-Encoding:\n            chunked" header. For as long as the connection is kept open, the server will\n            keep accepting records. Records are streamed to and from the server as Concatenated \n            JSON. For each record sent to the server, the server will\n            asynchronously send back a delivery report, in the same order, each with its own\n            error_code. An error_code of 200 indicates success. The HTTP status code will be HTTP \n            200 OK as long as the connection is successfully established. To identify records\n            that have encountered an error, check the error_code of each delivery report.\n\nNote that the cluster_id is validated only when running in Confluent\nCloud.',
    successDescription:
      'The response containing a delivery report for a record produced to a topic. In streaming mode,\nfor each record sent, a separate delivery report will be returned, in the same order,\neach with its own error_code.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClustersClusterIdTopicsTopicNameRecordsBatch = os
  .route({
    method: 'POST',
    path: '/clusters/{cluster_id}/topics/{topic_name}/records:batch',
    tags: ['Records (v3)'],
    summary: 'Produce Records Batch',
    description:
      '[![Generally Available](https://img.shields.io/badge/Lifecycle%20Stage-Generally%20Available-%2345c6e8)](#section/Versioning/API-Lifecycle-Policy)\n\nProduce a batch of records to the given topic, returning delivery reports for each record produced.\nTo identify records that have encountered an error, check the error_code of each delivery report.',
    successStatus: 207,
    successDescription:
      'The response containing a delivery report for each record produced to a topic.\nA separate delivery report will be returned, in the same order, each with its own error_code.',
  })
  .input(
    v.object({
      cluster_id: v.string(),
      topic_name: v.string(),
      entries: v.array(ProduceBatchRequestEntrySchema),
    }),
  )
  .output(ProduceBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
