import { initTRPC } from '@trpc/server'
import { ActionAddSourceIdentifierToSubscriptionRouter } from './action-add-source-identifier-to-subscription'
import { ActionAddTagsToResourceRouter } from './action-add-tags-to-resource'
import { ActionApplyPendingMaintenanceActionRouter } from './action-apply-pending-maintenance-action'
import { ActionCopyDBClusterParameterGroupRouter } from './action-copy-db-cluster-parameter-group'
import { ActionCopyDBClusterSnapshotRouter } from './action-copy-db-cluster-snapshot'
import { ActionCreateDBClusterRouter } from './action-create-db-cluster'
import { ActionCreateDBClusterParameterGroupRouter } from './action-create-db-cluster-parameter-group'
import { ActionCreateDBClusterSnapshotRouter } from './action-create-db-cluster-snapshot'
import { ActionCreateDBInstanceRouter } from './action-create-db-instance'
import { ActionCreateDBSubnetGroupRouter } from './action-create-db-subnet-group'
import { ActionCreateEventSubscriptionRouter } from './action-create-event-subscription'
import { ActionCreateGlobalClusterRouter } from './action-create-global-cluster'
import { ActionDeleteDBClusterRouter } from './action-delete-db-cluster'
import { ActionDeleteDBClusterParameterGroupRouter } from './action-delete-db-cluster-parameter-group'
import { ActionDeleteDBClusterSnapshotRouter } from './action-delete-db-cluster-snapshot'
import { ActionDeleteDBInstanceRouter } from './action-delete-db-instance'
import { ActionDeleteDBSubnetGroupRouter } from './action-delete-db-subnet-group'
import { ActionDeleteEventSubscriptionRouter } from './action-delete-event-subscription'
import { ActionDeleteGlobalClusterRouter } from './action-delete-global-cluster'
import { ActionDescribeCertificatesRouter } from './action-describe-certificates'
import { ActionDescribeDBClusterParameterGroupsRouter } from './action-describe-db-cluster-parameter-groups'
import { ActionDescribeDBClusterParametersRouter } from './action-describe-db-cluster-parameters'
import { ActionDescribeDBClusterSnapshotAttributesRouter } from './action-describe-db-cluster-snapshot-attributes'
import { ActionDescribeDBClusterSnapshotsRouter } from './action-describe-db-cluster-snapshots'
import { ActionDescribeDBClustersRouter } from './action-describe-db-clusters'
import { ActionDescribeDBEngineVersionsRouter } from './action-describe-db-engine-versions'
import { ActionDescribeDBInstancesRouter } from './action-describe-db-instances'
import { ActionDescribeDBSubnetGroupsRouter } from './action-describe-db-subnet-groups'
import { ActionDescribeEngineDefaultClusterParametersRouter } from './action-describe-engine-default-cluster-parameters'
import { ActionDescribeEventCategoriesRouter } from './action-describe-event-categories'
import { ActionDescribeEventSubscriptionsRouter } from './action-describe-event-subscriptions'
import { ActionDescribeEventsRouter } from './action-describe-events'
import { ActionDescribeGlobalClustersRouter } from './action-describe-global-clusters'
import { ActionDescribeOrderableDBInstanceOptionsRouter } from './action-describe-orderable-db-instance-options'
import { ActionDescribePendingMaintenanceActionsRouter } from './action-describe-pending-maintenance-actions'
import { ActionFailoverDBClusterRouter } from './action-failover-db-cluster'
import { ActionListTagsForResourceRouter } from './action-list-tags-for-resource'
import { ActionModifyDBClusterRouter } from './action-modify-db-cluster'
import { ActionModifyDBClusterParameterGroupRouter } from './action-modify-db-cluster-parameter-group'
import { ActionModifyDBClusterSnapshotAttributeRouter } from './action-modify-db-cluster-snapshot-attribute'
import { ActionModifyDBInstanceRouter } from './action-modify-db-instance'
import { ActionModifyDBSubnetGroupRouter } from './action-modify-db-subnet-group'
import { ActionModifyEventSubscriptionRouter } from './action-modify-event-subscription'
import { ActionModifyGlobalClusterRouter } from './action-modify-global-cluster'
import { ActionRebootDBInstanceRouter } from './action-reboot-db-instance'
import { ActionRemoveFromGlobalClusterRouter } from './action-remove-from-global-cluster'
import { ActionRemoveSourceIdentifierFromSubscriptionRouter } from './action-remove-source-identifier-from-subscription'
import { ActionRemoveTagsFromResourceRouter } from './action-remove-tags-from-resource'
import { ActionResetDBClusterParameterGroupRouter } from './action-reset-db-cluster-parameter-group'
import { ActionRestoreDBClusterFromSnapshotRouter } from './action-restore-db-cluster-from-snapshot'
import { ActionRestoreDBClusterToPointInTimeRouter } from './action-restore-db-cluster-to-point-in-time'
import { ActionStartDBClusterRouter } from './action-start-db-cluster'
import { ActionStopDBClusterRouter } from './action-stop-db-cluster'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionAddSourceIdentifierToSubscription: ActionAddSourceIdentifierToSubscriptionRouter,
  ActionAddTagsToResource: ActionAddTagsToResourceRouter,
  ActionApplyPendingMaintenanceAction: ActionApplyPendingMaintenanceActionRouter,
  ActionCopyDBClusterParameterGroup: ActionCopyDBClusterParameterGroupRouter,
  ActionCopyDBClusterSnapshot: ActionCopyDBClusterSnapshotRouter,
  ActionCreateDBCluster: ActionCreateDBClusterRouter,
  ActionCreateDBClusterParameterGroup: ActionCreateDBClusterParameterGroupRouter,
  ActionCreateDBClusterSnapshot: ActionCreateDBClusterSnapshotRouter,
  ActionCreateDBInstance: ActionCreateDBInstanceRouter,
  ActionCreateDBSubnetGroup: ActionCreateDBSubnetGroupRouter,
  ActionCreateEventSubscription: ActionCreateEventSubscriptionRouter,
  ActionCreateGlobalCluster: ActionCreateGlobalClusterRouter,
  ActionDeleteDBCluster: ActionDeleteDBClusterRouter,
  ActionDeleteDBClusterParameterGroup: ActionDeleteDBClusterParameterGroupRouter,
  ActionDeleteDBClusterSnapshot: ActionDeleteDBClusterSnapshotRouter,
  ActionDeleteDBInstance: ActionDeleteDBInstanceRouter,
  ActionDeleteDBSubnetGroup: ActionDeleteDBSubnetGroupRouter,
  ActionDeleteEventSubscription: ActionDeleteEventSubscriptionRouter,
  ActionDeleteGlobalCluster: ActionDeleteGlobalClusterRouter,
  ActionDescribeCertificates: ActionDescribeCertificatesRouter,
  ActionDescribeDBClusterParameterGroups: ActionDescribeDBClusterParameterGroupsRouter,
  ActionDescribeDBClusterParameters: ActionDescribeDBClusterParametersRouter,
  ActionDescribeDBClusterSnapshotAttributes: ActionDescribeDBClusterSnapshotAttributesRouter,
  ActionDescribeDBClusterSnapshots: ActionDescribeDBClusterSnapshotsRouter,
  ActionDescribeDBClusters: ActionDescribeDBClustersRouter,
  ActionDescribeDBEngineVersions: ActionDescribeDBEngineVersionsRouter,
  ActionDescribeDBInstances: ActionDescribeDBInstancesRouter,
  ActionDescribeDBSubnetGroups: ActionDescribeDBSubnetGroupsRouter,
  ActionDescribeEngineDefaultClusterParameters: ActionDescribeEngineDefaultClusterParametersRouter,
  ActionDescribeEventCategories: ActionDescribeEventCategoriesRouter,
  ActionDescribeEventSubscriptions: ActionDescribeEventSubscriptionsRouter,
  ActionDescribeEvents: ActionDescribeEventsRouter,
  ActionDescribeGlobalClusters: ActionDescribeGlobalClustersRouter,
  ActionDescribeOrderableDBInstanceOptions: ActionDescribeOrderableDBInstanceOptionsRouter,
  ActionDescribePendingMaintenanceActions: ActionDescribePendingMaintenanceActionsRouter,
  ActionFailoverDBCluster: ActionFailoverDBClusterRouter,
  ActionListTagsForResource: ActionListTagsForResourceRouter,
  ActionModifyDBCluster: ActionModifyDBClusterRouter,
  ActionModifyDBClusterParameterGroup: ActionModifyDBClusterParameterGroupRouter,
  ActionModifyDBClusterSnapshotAttribute: ActionModifyDBClusterSnapshotAttributeRouter,
  ActionModifyDBInstance: ActionModifyDBInstanceRouter,
  ActionModifyDBSubnetGroup: ActionModifyDBSubnetGroupRouter,
  ActionModifyEventSubscription: ActionModifyEventSubscriptionRouter,
  ActionModifyGlobalCluster: ActionModifyGlobalClusterRouter,
  ActionRebootDBInstance: ActionRebootDBInstanceRouter,
  ActionRemoveFromGlobalCluster: ActionRemoveFromGlobalClusterRouter,
  ActionRemoveSourceIdentifierFromSubscription: ActionRemoveSourceIdentifierFromSubscriptionRouter,
  ActionRemoveTagsFromResource: ActionRemoveTagsFromResourceRouter,
  ActionResetDBClusterParameterGroup: ActionResetDBClusterParameterGroupRouter,
  ActionRestoreDBClusterFromSnapshot: ActionRestoreDBClusterFromSnapshotRouter,
  ActionRestoreDBClusterToPointInTime: ActionRestoreDBClusterToPointInTimeRouter,
  ActionStartDBCluster: ActionStartDBClusterRouter,
  ActionStopDBCluster: ActionStopDBClusterRouter,
})
