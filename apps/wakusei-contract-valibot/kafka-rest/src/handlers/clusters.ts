import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClusters = os.getClusters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterId = os.getClustersClusterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClustersClusterIdAclsBatch = os.postClustersClusterIdAclsBatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClustersClusterIdAcls = os.getClustersClusterIdAcls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClustersClusterIdAcls = os.postClustersClusterIdAcls.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteClustersClusterIdAcls = os.deleteClustersClusterIdAcls.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClustersClusterIdBrokerConfigs = os.getClustersClusterIdBrokerConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postClustersClusterIdBrokerConfigsAlter =
  os.postClustersClusterIdBrokerConfigsAlter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIdBrokerConfigsName =
  os.getClustersClusterIdBrokerConfigsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putClustersClusterIdBrokerConfigsName =
  os.putClustersClusterIdBrokerConfigsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteClustersClusterIdBrokerConfigsName =
  os.deleteClustersClusterIdBrokerConfigsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIdBrokers = os.getClustersClusterIdBrokers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClustersClusterIdBrokersBrokerId = os.getClustersClusterIdBrokersBrokerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClustersClusterIdBrokersConfigs = os.getClustersClusterIdBrokersConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClustersClusterIdBrokersBrokerIdConfigs =
  os.getClustersClusterIdBrokersBrokerIdConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClustersClusterIdBrokersBrokerIdConfigsAlter =
  os.postClustersClusterIdBrokersBrokerIdConfigsAlter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIdBrokersBrokerIdConfigsName =
  os.getClustersClusterIdBrokersBrokerIdConfigsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putClustersClusterIdBrokersBrokerIdConfigsName =
  os.putClustersClusterIdBrokersBrokerIdConfigsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteClustersClusterIdBrokersBrokerIdConfigsName =
  os.deleteClustersClusterIdBrokersBrokerIdConfigsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIdBrokersBrokerIdPartitionReplicas =
  os.getClustersClusterIdBrokersBrokerIdPartitionReplicas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIdConsumerGroups = os.getClustersClusterIdConsumerGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClustersClusterIdConsumerGroupsConsumerGroupId =
  os.getClustersClusterIdConsumerGroupsConsumerGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumers =
  os.getClustersClusterIdConsumerGroupsConsumerGroupIdConsumers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummary =
  os.getClustersClusterIdConsumerGroupsConsumerGroupIdLagSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIdConsumerGroupsConsumerGroupIdLags =
  os.getClustersClusterIdConsumerGroupsConsumerGroupIdLags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionId =
  os.getClustersClusterIdConsumerGroupsConsumerGroupIdLagsTopicNamePartitionsPartitionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerId =
  os.getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignments =
  os.getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionId =
  os.getClustersClusterIdConsumerGroupsConsumerGroupIdConsumersConsumerIdAssignmentsTopicNamePartitionsPartitionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getClustersClusterIdTopics = os.getClustersClusterIdTopics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postClustersClusterIdTopics = os.postClustersClusterIdTopics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClustersClusterIdTopicsTopicName = os.getClustersClusterIdTopicsTopicName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteClustersClusterIdTopicsTopicName =
  os.deleteClustersClusterIdTopicsTopicName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchClustersClusterIdTopicsTopicName =
  os.patchClustersClusterIdTopicsTopicName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIdTopicsTopicNameConfigs =
  os.getClustersClusterIdTopicsTopicNameConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClustersClusterIdTopicsTopicNameConfigsAlter =
  os.postClustersClusterIdTopicsTopicNameConfigsAlter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIdTopicsTopicNameConfigsName =
  os.getClustersClusterIdTopicsTopicNameConfigsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putClustersClusterIdTopicsTopicNameConfigsName =
  os.putClustersClusterIdTopicsTopicNameConfigsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteClustersClusterIdTopicsTopicNameConfigsName =
  os.deleteClustersClusterIdTopicsTopicNameConfigsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffset =
  os.getClustersClusterIdTopicsTopicNamePartitionsPartitionIdOffset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIdTopicsTopicNamePartitions =
  os.getClustersClusterIdTopicsTopicNamePartitions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIdTopicsTopicNamePartitionsPartitionId =
  os.getClustersClusterIdTopicsTopicNamePartitionsPartitionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIdTopicsPartitionsReassignment =
  os.getClustersClusterIdTopicsPartitionsReassignment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIdTopicsTopicNamePartitionsReassignment =
  os.getClustersClusterIdTopicsTopicNamePartitionsReassignment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignment =
  os.getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReassignment.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicas =
  os.getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicas.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerId =
  os.getClustersClusterIdTopicsTopicNamePartitionsPartitionIdReplicasBrokerId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getClustersClusterIdTopicsConfigs = os.getClustersClusterIdTopicsConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postClustersClusterIdTopicsTopicNameRecords =
  os.postClustersClusterIdTopicsTopicNameRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClustersClusterIdTopicsTopicNameRecordsBatch =
  os.postClustersClusterIdTopicsTopicNameRecordsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
