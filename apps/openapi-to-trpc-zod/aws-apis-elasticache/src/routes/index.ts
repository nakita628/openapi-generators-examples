import { initTRPC } from '@trpc/server'
import { ActionAddTagsToResourceRouter } from './action-add-tags-to-resource'
import { ActionAuthorizeCacheSecurityGroupIngressRouter } from './action-authorize-cache-security-group-ingress'
import { ActionBatchApplyUpdateActionRouter } from './action-batch-apply-update-action'
import { ActionBatchStopUpdateActionRouter } from './action-batch-stop-update-action'
import { ActionCompleteMigrationRouter } from './action-complete-migration'
import { ActionCopySnapshotRouter } from './action-copy-snapshot'
import { ActionCreateCacheClusterRouter } from './action-create-cache-cluster'
import { ActionCreateCacheParameterGroupRouter } from './action-create-cache-parameter-group'
import { ActionCreateCacheSecurityGroupRouter } from './action-create-cache-security-group'
import { ActionCreateCacheSubnetGroupRouter } from './action-create-cache-subnet-group'
import { ActionCreateGlobalReplicationGroupRouter } from './action-create-global-replication-group'
import { ActionCreateReplicationGroupRouter } from './action-create-replication-group'
import { ActionCreateSnapshotRouter } from './action-create-snapshot'
import { ActionCreateUserRouter } from './action-create-user'
import { ActionCreateUserGroupRouter } from './action-create-user-group'
import { ActionDecreaseNodeGroupsInGlobalReplicationGroupRouter } from './action-decrease-node-groups-in-global-replication-group'
import { ActionDecreaseReplicaCountRouter } from './action-decrease-replica-count'
import { ActionDeleteCacheClusterRouter } from './action-delete-cache-cluster'
import { ActionDeleteCacheParameterGroupRouter } from './action-delete-cache-parameter-group'
import { ActionDeleteCacheSecurityGroupRouter } from './action-delete-cache-security-group'
import { ActionDeleteCacheSubnetGroupRouter } from './action-delete-cache-subnet-group'
import { ActionDeleteGlobalReplicationGroupRouter } from './action-delete-global-replication-group'
import { ActionDeleteReplicationGroupRouter } from './action-delete-replication-group'
import { ActionDeleteSnapshotRouter } from './action-delete-snapshot'
import { ActionDeleteUserRouter } from './action-delete-user'
import { ActionDeleteUserGroupRouter } from './action-delete-user-group'
import { ActionDescribeCacheClustersRouter } from './action-describe-cache-clusters'
import { ActionDescribeCacheEngineVersionsRouter } from './action-describe-cache-engine-versions'
import { ActionDescribeCacheParameterGroupsRouter } from './action-describe-cache-parameter-groups'
import { ActionDescribeCacheParametersRouter } from './action-describe-cache-parameters'
import { ActionDescribeCacheSecurityGroupsRouter } from './action-describe-cache-security-groups'
import { ActionDescribeCacheSubnetGroupsRouter } from './action-describe-cache-subnet-groups'
import { ActionDescribeEngineDefaultParametersRouter } from './action-describe-engine-default-parameters'
import { ActionDescribeEventsRouter } from './action-describe-events'
import { ActionDescribeGlobalReplicationGroupsRouter } from './action-describe-global-replication-groups'
import { ActionDescribeReplicationGroupsRouter } from './action-describe-replication-groups'
import { ActionDescribeReservedCacheNodesRouter } from './action-describe-reserved-cache-nodes'
import { ActionDescribeReservedCacheNodesOfferingsRouter } from './action-describe-reserved-cache-nodes-offerings'
import { ActionDescribeServiceUpdatesRouter } from './action-describe-service-updates'
import { ActionDescribeSnapshotsRouter } from './action-describe-snapshots'
import { ActionDescribeUpdateActionsRouter } from './action-describe-update-actions'
import { ActionDescribeUserGroupsRouter } from './action-describe-user-groups'
import { ActionDescribeUsersRouter } from './action-describe-users'
import { ActionDisassociateGlobalReplicationGroupRouter } from './action-disassociate-global-replication-group'
import { ActionFailoverGlobalReplicationGroupRouter } from './action-failover-global-replication-group'
import { ActionIncreaseNodeGroupsInGlobalReplicationGroupRouter } from './action-increase-node-groups-in-global-replication-group'
import { ActionIncreaseReplicaCountRouter } from './action-increase-replica-count'
import { ActionListAllowedNodeTypeModificationsRouter } from './action-list-allowed-node-type-modifications'
import { ActionListTagsForResourceRouter } from './action-list-tags-for-resource'
import { ActionModifyCacheClusterRouter } from './action-modify-cache-cluster'
import { ActionModifyCacheParameterGroupRouter } from './action-modify-cache-parameter-group'
import { ActionModifyCacheSubnetGroupRouter } from './action-modify-cache-subnet-group'
import { ActionModifyGlobalReplicationGroupRouter } from './action-modify-global-replication-group'
import { ActionModifyReplicationGroupRouter } from './action-modify-replication-group'
import { ActionModifyReplicationGroupShardConfigurationRouter } from './action-modify-replication-group-shard-configuration'
import { ActionModifyUserRouter } from './action-modify-user'
import { ActionModifyUserGroupRouter } from './action-modify-user-group'
import { ActionPurchaseReservedCacheNodesOfferingRouter } from './action-purchase-reserved-cache-nodes-offering'
import { ActionRebalanceSlotsInGlobalReplicationGroupRouter } from './action-rebalance-slots-in-global-replication-group'
import { ActionRebootCacheClusterRouter } from './action-reboot-cache-cluster'
import { ActionRemoveTagsFromResourceRouter } from './action-remove-tags-from-resource'
import { ActionResetCacheParameterGroupRouter } from './action-reset-cache-parameter-group'
import { ActionRevokeCacheSecurityGroupIngressRouter } from './action-revoke-cache-security-group-ingress'
import { ActionStartMigrationRouter } from './action-start-migration'
import { ActionTestFailoverRouter } from './action-test-failover'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionAddTagsToResource: ActionAddTagsToResourceRouter,
  ActionAuthorizeCacheSecurityGroupIngress: ActionAuthorizeCacheSecurityGroupIngressRouter,
  ActionBatchApplyUpdateAction: ActionBatchApplyUpdateActionRouter,
  ActionBatchStopUpdateAction: ActionBatchStopUpdateActionRouter,
  ActionCompleteMigration: ActionCompleteMigrationRouter,
  ActionCopySnapshot: ActionCopySnapshotRouter,
  ActionCreateCacheCluster: ActionCreateCacheClusterRouter,
  ActionCreateCacheParameterGroup: ActionCreateCacheParameterGroupRouter,
  ActionCreateCacheSecurityGroup: ActionCreateCacheSecurityGroupRouter,
  ActionCreateCacheSubnetGroup: ActionCreateCacheSubnetGroupRouter,
  ActionCreateGlobalReplicationGroup: ActionCreateGlobalReplicationGroupRouter,
  ActionCreateReplicationGroup: ActionCreateReplicationGroupRouter,
  ActionCreateSnapshot: ActionCreateSnapshotRouter,
  ActionCreateUser: ActionCreateUserRouter,
  ActionCreateUserGroup: ActionCreateUserGroupRouter,
  ActionDecreaseNodeGroupsInGlobalReplicationGroup:
    ActionDecreaseNodeGroupsInGlobalReplicationGroupRouter,
  ActionDecreaseReplicaCount: ActionDecreaseReplicaCountRouter,
  ActionDeleteCacheCluster: ActionDeleteCacheClusterRouter,
  ActionDeleteCacheParameterGroup: ActionDeleteCacheParameterGroupRouter,
  ActionDeleteCacheSecurityGroup: ActionDeleteCacheSecurityGroupRouter,
  ActionDeleteCacheSubnetGroup: ActionDeleteCacheSubnetGroupRouter,
  ActionDeleteGlobalReplicationGroup: ActionDeleteGlobalReplicationGroupRouter,
  ActionDeleteReplicationGroup: ActionDeleteReplicationGroupRouter,
  ActionDeleteSnapshot: ActionDeleteSnapshotRouter,
  ActionDeleteUser: ActionDeleteUserRouter,
  ActionDeleteUserGroup: ActionDeleteUserGroupRouter,
  ActionDescribeCacheClusters: ActionDescribeCacheClustersRouter,
  ActionDescribeCacheEngineVersions: ActionDescribeCacheEngineVersionsRouter,
  ActionDescribeCacheParameterGroups: ActionDescribeCacheParameterGroupsRouter,
  ActionDescribeCacheParameters: ActionDescribeCacheParametersRouter,
  ActionDescribeCacheSecurityGroups: ActionDescribeCacheSecurityGroupsRouter,
  ActionDescribeCacheSubnetGroups: ActionDescribeCacheSubnetGroupsRouter,
  ActionDescribeEngineDefaultParameters: ActionDescribeEngineDefaultParametersRouter,
  ActionDescribeEvents: ActionDescribeEventsRouter,
  ActionDescribeGlobalReplicationGroups: ActionDescribeGlobalReplicationGroupsRouter,
  ActionDescribeReplicationGroups: ActionDescribeReplicationGroupsRouter,
  ActionDescribeReservedCacheNodes: ActionDescribeReservedCacheNodesRouter,
  ActionDescribeReservedCacheNodesOfferings: ActionDescribeReservedCacheNodesOfferingsRouter,
  ActionDescribeServiceUpdates: ActionDescribeServiceUpdatesRouter,
  ActionDescribeSnapshots: ActionDescribeSnapshotsRouter,
  ActionDescribeUpdateActions: ActionDescribeUpdateActionsRouter,
  ActionDescribeUserGroups: ActionDescribeUserGroupsRouter,
  ActionDescribeUsers: ActionDescribeUsersRouter,
  ActionDisassociateGlobalReplicationGroup: ActionDisassociateGlobalReplicationGroupRouter,
  ActionFailoverGlobalReplicationGroup: ActionFailoverGlobalReplicationGroupRouter,
  ActionIncreaseNodeGroupsInGlobalReplicationGroup:
    ActionIncreaseNodeGroupsInGlobalReplicationGroupRouter,
  ActionIncreaseReplicaCount: ActionIncreaseReplicaCountRouter,
  ActionListAllowedNodeTypeModifications: ActionListAllowedNodeTypeModificationsRouter,
  ActionListTagsForResource: ActionListTagsForResourceRouter,
  ActionModifyCacheCluster: ActionModifyCacheClusterRouter,
  ActionModifyCacheParameterGroup: ActionModifyCacheParameterGroupRouter,
  ActionModifyCacheSubnetGroup: ActionModifyCacheSubnetGroupRouter,
  ActionModifyGlobalReplicationGroup: ActionModifyGlobalReplicationGroupRouter,
  ActionModifyReplicationGroup: ActionModifyReplicationGroupRouter,
  ActionModifyReplicationGroupShardConfiguration:
    ActionModifyReplicationGroupShardConfigurationRouter,
  ActionModifyUser: ActionModifyUserRouter,
  ActionModifyUserGroup: ActionModifyUserGroupRouter,
  ActionPurchaseReservedCacheNodesOffering: ActionPurchaseReservedCacheNodesOfferingRouter,
  ActionRebalanceSlotsInGlobalReplicationGroup: ActionRebalanceSlotsInGlobalReplicationGroupRouter,
  ActionRebootCacheCluster: ActionRebootCacheClusterRouter,
  ActionRemoveTagsFromResource: ActionRemoveTagsFromResourceRouter,
  ActionResetCacheParameterGroup: ActionResetCacheParameterGroupRouter,
  ActionRevokeCacheSecurityGroupIngress: ActionRevokeCacheSecurityGroupIngressRouter,
  ActionStartMigration: ActionStartMigrationRouter,
  ActionTestFailover: ActionTestFailoverRouter,
})
