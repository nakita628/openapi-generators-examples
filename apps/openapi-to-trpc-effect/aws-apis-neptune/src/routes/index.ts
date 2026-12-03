import { initTRPC } from '@trpc/server'
import { ActionAddRoleToDBClusterRouter } from './action-add-role-to-db-cluster'
import { ActionAddSourceIdentifierToSubscriptionRouter } from './action-add-source-identifier-to-subscription'
import { ActionAddTagsToResourceRouter } from './action-add-tags-to-resource'
import { ActionApplyPendingMaintenanceActionRouter } from './action-apply-pending-maintenance-action'
import { ActionCopyDBClusterParameterGroupRouter } from './action-copy-db-cluster-parameter-group'
import { ActionCopyDBClusterSnapshotRouter } from './action-copy-db-cluster-snapshot'
import { ActionCopyDBParameterGroupRouter } from './action-copy-db-parameter-group'
import { ActionCreateDBClusterRouter } from './action-create-db-cluster'
import { ActionCreateDBClusterEndpointRouter } from './action-create-db-cluster-endpoint'
import { ActionCreateDBClusterParameterGroupRouter } from './action-create-db-cluster-parameter-group'
import { ActionCreateDBClusterSnapshotRouter } from './action-create-db-cluster-snapshot'
import { ActionCreateDBInstanceRouter } from './action-create-db-instance'
import { ActionCreateDBParameterGroupRouter } from './action-create-db-parameter-group'
import { ActionCreateDBSubnetGroupRouter } from './action-create-db-subnet-group'
import { ActionCreateEventSubscriptionRouter } from './action-create-event-subscription'
import { ActionCreateGlobalClusterRouter } from './action-create-global-cluster'
import { ActionDeleteDBClusterRouter } from './action-delete-db-cluster'
import { ActionDeleteDBClusterEndpointRouter } from './action-delete-db-cluster-endpoint'
import { ActionDeleteDBClusterParameterGroupRouter } from './action-delete-db-cluster-parameter-group'
import { ActionDeleteDBClusterSnapshotRouter } from './action-delete-db-cluster-snapshot'
import { ActionDeleteDBInstanceRouter } from './action-delete-db-instance'
import { ActionDeleteDBParameterGroupRouter } from './action-delete-db-parameter-group'
import { ActionDeleteDBSubnetGroupRouter } from './action-delete-db-subnet-group'
import { ActionDeleteEventSubscriptionRouter } from './action-delete-event-subscription'
import { ActionDeleteGlobalClusterRouter } from './action-delete-global-cluster'
import { ActionDescribeDBClusterEndpointsRouter } from './action-describe-db-cluster-endpoints'
import { ActionDescribeDBClusterParameterGroupsRouter } from './action-describe-db-cluster-parameter-groups'
import { ActionDescribeDBClusterParametersRouter } from './action-describe-db-cluster-parameters'
import { ActionDescribeDBClusterSnapshotAttributesRouter } from './action-describe-db-cluster-snapshot-attributes'
import { ActionDescribeDBClusterSnapshotsRouter } from './action-describe-db-cluster-snapshots'
import { ActionDescribeDBClustersRouter } from './action-describe-db-clusters'
import { ActionDescribeDBEngineVersionsRouter } from './action-describe-db-engine-versions'
import { ActionDescribeDBInstancesRouter } from './action-describe-db-instances'
import { ActionDescribeDBParameterGroupsRouter } from './action-describe-db-parameter-groups'
import { ActionDescribeDBParametersRouter } from './action-describe-db-parameters'
import { ActionDescribeDBSubnetGroupsRouter } from './action-describe-db-subnet-groups'
import { ActionDescribeEngineDefaultClusterParametersRouter } from './action-describe-engine-default-cluster-parameters'
import { ActionDescribeEngineDefaultParametersRouter } from './action-describe-engine-default-parameters'
import { ActionDescribeEventCategoriesRouter } from './action-describe-event-categories'
import { ActionDescribeEventSubscriptionsRouter } from './action-describe-event-subscriptions'
import { ActionDescribeEventsRouter } from './action-describe-events'
import { ActionDescribeGlobalClustersRouter } from './action-describe-global-clusters'
import { ActionDescribeOrderableDBInstanceOptionsRouter } from './action-describe-orderable-db-instance-options'
import { ActionDescribePendingMaintenanceActionsRouter } from './action-describe-pending-maintenance-actions'
import { ActionDescribeValidDBInstanceModificationsRouter } from './action-describe-valid-db-instance-modifications'
import { ActionFailoverDBClusterRouter } from './action-failover-db-cluster'
import { ActionFailoverGlobalClusterRouter } from './action-failover-global-cluster'
import { ActionListTagsForResourceRouter } from './action-list-tags-for-resource'
import { ActionModifyDBClusterRouter } from './action-modify-db-cluster'
import { ActionModifyDBClusterEndpointRouter } from './action-modify-db-cluster-endpoint'
import { ActionModifyDBClusterParameterGroupRouter } from './action-modify-db-cluster-parameter-group'
import { ActionModifyDBClusterSnapshotAttributeRouter } from './action-modify-db-cluster-snapshot-attribute'
import { ActionModifyDBInstanceRouter } from './action-modify-db-instance'
import { ActionModifyDBParameterGroupRouter } from './action-modify-db-parameter-group'
import { ActionModifyDBSubnetGroupRouter } from './action-modify-db-subnet-group'
import { ActionModifyEventSubscriptionRouter } from './action-modify-event-subscription'
import { ActionModifyGlobalClusterRouter } from './action-modify-global-cluster'
import { ActionPromoteReadReplicaDBClusterRouter } from './action-promote-read-replica-db-cluster'
import { ActionRebootDBInstanceRouter } from './action-reboot-db-instance'
import { ActionRemoveFromGlobalClusterRouter } from './action-remove-from-global-cluster'
import { ActionRemoveRoleFromDBClusterRouter } from './action-remove-role-from-db-cluster'
import { ActionRemoveSourceIdentifierFromSubscriptionRouter } from './action-remove-source-identifier-from-subscription'
import { ActionRemoveTagsFromResourceRouter } from './action-remove-tags-from-resource'
import { ActionResetDBClusterParameterGroupRouter } from './action-reset-db-cluster-parameter-group'
import { ActionResetDBParameterGroupRouter } from './action-reset-db-parameter-group'
import { ActionRestoreDBClusterFromSnapshotRouter } from './action-restore-db-cluster-from-snapshot'
import { ActionRestoreDBClusterToPointInTimeRouter } from './action-restore-db-cluster-to-point-in-time'
import { ActionStartDBClusterRouter } from './action-start-db-cluster'
import { ActionStopDBClusterRouter } from './action-stop-db-cluster'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionAddRoleToDBCluster: ActionAddRoleToDBClusterRouter,
  ActionAddSourceIdentifierToSubscription: ActionAddSourceIdentifierToSubscriptionRouter,
  ActionAddTagsToResource: ActionAddTagsToResourceRouter,
  ActionApplyPendingMaintenanceAction: ActionApplyPendingMaintenanceActionRouter,
  ActionCopyDBClusterParameterGroup: ActionCopyDBClusterParameterGroupRouter,
  ActionCopyDBClusterSnapshot: ActionCopyDBClusterSnapshotRouter,
  ActionCopyDBParameterGroup: ActionCopyDBParameterGroupRouter,
  ActionCreateDBCluster: ActionCreateDBClusterRouter,
  ActionCreateDBClusterEndpoint: ActionCreateDBClusterEndpointRouter,
  ActionCreateDBClusterParameterGroup: ActionCreateDBClusterParameterGroupRouter,
  ActionCreateDBClusterSnapshot: ActionCreateDBClusterSnapshotRouter,
  ActionCreateDBInstance: ActionCreateDBInstanceRouter,
  ActionCreateDBParameterGroup: ActionCreateDBParameterGroupRouter,
  ActionCreateDBSubnetGroup: ActionCreateDBSubnetGroupRouter,
  ActionCreateEventSubscription: ActionCreateEventSubscriptionRouter,
  ActionCreateGlobalCluster: ActionCreateGlobalClusterRouter,
  ActionDeleteDBCluster: ActionDeleteDBClusterRouter,
  ActionDeleteDBClusterEndpoint: ActionDeleteDBClusterEndpointRouter,
  ActionDeleteDBClusterParameterGroup: ActionDeleteDBClusterParameterGroupRouter,
  ActionDeleteDBClusterSnapshot: ActionDeleteDBClusterSnapshotRouter,
  ActionDeleteDBInstance: ActionDeleteDBInstanceRouter,
  ActionDeleteDBParameterGroup: ActionDeleteDBParameterGroupRouter,
  ActionDeleteDBSubnetGroup: ActionDeleteDBSubnetGroupRouter,
  ActionDeleteEventSubscription: ActionDeleteEventSubscriptionRouter,
  ActionDeleteGlobalCluster: ActionDeleteGlobalClusterRouter,
  ActionDescribeDBClusterEndpoints: ActionDescribeDBClusterEndpointsRouter,
  ActionDescribeDBClusterParameterGroups: ActionDescribeDBClusterParameterGroupsRouter,
  ActionDescribeDBClusterParameters: ActionDescribeDBClusterParametersRouter,
  ActionDescribeDBClusterSnapshotAttributes: ActionDescribeDBClusterSnapshotAttributesRouter,
  ActionDescribeDBClusterSnapshots: ActionDescribeDBClusterSnapshotsRouter,
  ActionDescribeDBClusters: ActionDescribeDBClustersRouter,
  ActionDescribeDBEngineVersions: ActionDescribeDBEngineVersionsRouter,
  ActionDescribeDBInstances: ActionDescribeDBInstancesRouter,
  ActionDescribeDBParameterGroups: ActionDescribeDBParameterGroupsRouter,
  ActionDescribeDBParameters: ActionDescribeDBParametersRouter,
  ActionDescribeDBSubnetGroups: ActionDescribeDBSubnetGroupsRouter,
  ActionDescribeEngineDefaultClusterParameters: ActionDescribeEngineDefaultClusterParametersRouter,
  ActionDescribeEngineDefaultParameters: ActionDescribeEngineDefaultParametersRouter,
  ActionDescribeEventCategories: ActionDescribeEventCategoriesRouter,
  ActionDescribeEventSubscriptions: ActionDescribeEventSubscriptionsRouter,
  ActionDescribeEvents: ActionDescribeEventsRouter,
  ActionDescribeGlobalClusters: ActionDescribeGlobalClustersRouter,
  ActionDescribeOrderableDBInstanceOptions: ActionDescribeOrderableDBInstanceOptionsRouter,
  ActionDescribePendingMaintenanceActions: ActionDescribePendingMaintenanceActionsRouter,
  ActionDescribeValidDBInstanceModifications: ActionDescribeValidDBInstanceModificationsRouter,
  ActionFailoverDBCluster: ActionFailoverDBClusterRouter,
  ActionFailoverGlobalCluster: ActionFailoverGlobalClusterRouter,
  ActionListTagsForResource: ActionListTagsForResourceRouter,
  ActionModifyDBCluster: ActionModifyDBClusterRouter,
  ActionModifyDBClusterEndpoint: ActionModifyDBClusterEndpointRouter,
  ActionModifyDBClusterParameterGroup: ActionModifyDBClusterParameterGroupRouter,
  ActionModifyDBClusterSnapshotAttribute: ActionModifyDBClusterSnapshotAttributeRouter,
  ActionModifyDBInstance: ActionModifyDBInstanceRouter,
  ActionModifyDBParameterGroup: ActionModifyDBParameterGroupRouter,
  ActionModifyDBSubnetGroup: ActionModifyDBSubnetGroupRouter,
  ActionModifyEventSubscription: ActionModifyEventSubscriptionRouter,
  ActionModifyGlobalCluster: ActionModifyGlobalClusterRouter,
  ActionPromoteReadReplicaDBCluster: ActionPromoteReadReplicaDBClusterRouter,
  ActionRebootDBInstance: ActionRebootDBInstanceRouter,
  ActionRemoveFromGlobalCluster: ActionRemoveFromGlobalClusterRouter,
  ActionRemoveRoleFromDBCluster: ActionRemoveRoleFromDBClusterRouter,
  ActionRemoveSourceIdentifierFromSubscription: ActionRemoveSourceIdentifierFromSubscriptionRouter,
  ActionRemoveTagsFromResource: ActionRemoveTagsFromResourceRouter,
  ActionResetDBClusterParameterGroup: ActionResetDBClusterParameterGroupRouter,
  ActionResetDBParameterGroup: ActionResetDBParameterGroupRouter,
  ActionRestoreDBClusterFromSnapshot: ActionRestoreDBClusterFromSnapshotRouter,
  ActionRestoreDBClusterToPointInTime: ActionRestoreDBClusterToPointInTimeRouter,
  ActionStartDBCluster: ActionStartDBClusterRouter,
  ActionStopDBCluster: ActionStopDBClusterRouter,
})
