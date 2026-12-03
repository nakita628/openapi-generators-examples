import { initTRPC } from '@trpc/server'
import { ActionAcceptReservedNodeExchangeRouter } from './action-accept-reserved-node-exchange'
import { ActionAddPartnerRouter } from './action-add-partner'
import { ActionAssociateDataShareConsumerRouter } from './action-associate-data-share-consumer'
import { ActionAuthorizeClusterSecurityGroupIngressRouter } from './action-authorize-cluster-security-group-ingress'
import { ActionAuthorizeDataShareRouter } from './action-authorize-data-share'
import { ActionAuthorizeEndpointAccessRouter } from './action-authorize-endpoint-access'
import { ActionAuthorizeSnapshotAccessRouter } from './action-authorize-snapshot-access'
import { ActionBatchDeleteClusterSnapshotsRouter } from './action-batch-delete-cluster-snapshots'
import { ActionBatchModifyClusterSnapshotsRouter } from './action-batch-modify-cluster-snapshots'
import { ActionCancelResizeRouter } from './action-cancel-resize'
import { ActionCopyClusterSnapshotRouter } from './action-copy-cluster-snapshot'
import { ActionCreateAuthenticationProfileRouter } from './action-create-authentication-profile'
import { ActionCreateClusterRouter } from './action-create-cluster'
import { ActionCreateClusterParameterGroupRouter } from './action-create-cluster-parameter-group'
import { ActionCreateClusterSecurityGroupRouter } from './action-create-cluster-security-group'
import { ActionCreateClusterSnapshotRouter } from './action-create-cluster-snapshot'
import { ActionCreateClusterSubnetGroupRouter } from './action-create-cluster-subnet-group'
import { ActionCreateEndpointAccessRouter } from './action-create-endpoint-access'
import { ActionCreateEventSubscriptionRouter } from './action-create-event-subscription'
import { ActionCreateHsmClientCertificateRouter } from './action-create-hsm-client-certificate'
import { ActionCreateHsmConfigurationRouter } from './action-create-hsm-configuration'
import { ActionCreateScheduledActionRouter } from './action-create-scheduled-action'
import { ActionCreateSnapshotCopyGrantRouter } from './action-create-snapshot-copy-grant'
import { ActionCreateSnapshotScheduleRouter } from './action-create-snapshot-schedule'
import { ActionCreateTagsRouter } from './action-create-tags'
import { ActionCreateUsageLimitRouter } from './action-create-usage-limit'
import { ActionDeauthorizeDataShareRouter } from './action-deauthorize-data-share'
import { ActionDeleteAuthenticationProfileRouter } from './action-delete-authentication-profile'
import { ActionDeleteClusterRouter } from './action-delete-cluster'
import { ActionDeleteClusterParameterGroupRouter } from './action-delete-cluster-parameter-group'
import { ActionDeleteClusterSecurityGroupRouter } from './action-delete-cluster-security-group'
import { ActionDeleteClusterSnapshotRouter } from './action-delete-cluster-snapshot'
import { ActionDeleteClusterSubnetGroupRouter } from './action-delete-cluster-subnet-group'
import { ActionDeleteEndpointAccessRouter } from './action-delete-endpoint-access'
import { ActionDeleteEventSubscriptionRouter } from './action-delete-event-subscription'
import { ActionDeleteHsmClientCertificateRouter } from './action-delete-hsm-client-certificate'
import { ActionDeleteHsmConfigurationRouter } from './action-delete-hsm-configuration'
import { ActionDeletePartnerRouter } from './action-delete-partner'
import { ActionDeleteScheduledActionRouter } from './action-delete-scheduled-action'
import { ActionDeleteSnapshotCopyGrantRouter } from './action-delete-snapshot-copy-grant'
import { ActionDeleteSnapshotScheduleRouter } from './action-delete-snapshot-schedule'
import { ActionDeleteTagsRouter } from './action-delete-tags'
import { ActionDeleteUsageLimitRouter } from './action-delete-usage-limit'
import { ActionDescribeAccountAttributesRouter } from './action-describe-account-attributes'
import { ActionDescribeAuthenticationProfilesRouter } from './action-describe-authentication-profiles'
import { ActionDescribeClusterDbRevisionsRouter } from './action-describe-cluster-db-revisions'
import { ActionDescribeClusterParameterGroupsRouter } from './action-describe-cluster-parameter-groups'
import { ActionDescribeClusterParametersRouter } from './action-describe-cluster-parameters'
import { ActionDescribeClusterSecurityGroupsRouter } from './action-describe-cluster-security-groups'
import { ActionDescribeClusterSnapshotsRouter } from './action-describe-cluster-snapshots'
import { ActionDescribeClusterSubnetGroupsRouter } from './action-describe-cluster-subnet-groups'
import { ActionDescribeClusterTracksRouter } from './action-describe-cluster-tracks'
import { ActionDescribeClusterVersionsRouter } from './action-describe-cluster-versions'
import { ActionDescribeClustersRouter } from './action-describe-clusters'
import { ActionDescribeDataSharesRouter } from './action-describe-data-shares'
import { ActionDescribeDataSharesForConsumerRouter } from './action-describe-data-shares-for-consumer'
import { ActionDescribeDataSharesForProducerRouter } from './action-describe-data-shares-for-producer'
import { ActionDescribeDefaultClusterParametersRouter } from './action-describe-default-cluster-parameters'
import { ActionDescribeEndpointAccessRouter } from './action-describe-endpoint-access'
import { ActionDescribeEndpointAuthorizationRouter } from './action-describe-endpoint-authorization'
import { ActionDescribeEventCategoriesRouter } from './action-describe-event-categories'
import { ActionDescribeEventSubscriptionsRouter } from './action-describe-event-subscriptions'
import { ActionDescribeEventsRouter } from './action-describe-events'
import { ActionDescribeHsmClientCertificatesRouter } from './action-describe-hsm-client-certificates'
import { ActionDescribeHsmConfigurationsRouter } from './action-describe-hsm-configurations'
import { ActionDescribeLoggingStatusRouter } from './action-describe-logging-status'
import { ActionDescribeNodeConfigurationOptionsRouter } from './action-describe-node-configuration-options'
import { ActionDescribeOrderableClusterOptionsRouter } from './action-describe-orderable-cluster-options'
import { ActionDescribePartnersRouter } from './action-describe-partners'
import { ActionDescribeReservedNodeExchangeStatusRouter } from './action-describe-reserved-node-exchange-status'
import { ActionDescribeReservedNodeOfferingsRouter } from './action-describe-reserved-node-offerings'
import { ActionDescribeReservedNodesRouter } from './action-describe-reserved-nodes'
import { ActionDescribeResizeRouter } from './action-describe-resize'
import { ActionDescribeScheduledActionsRouter } from './action-describe-scheduled-actions'
import { ActionDescribeSnapshotCopyGrantsRouter } from './action-describe-snapshot-copy-grants'
import { ActionDescribeSnapshotSchedulesRouter } from './action-describe-snapshot-schedules'
import { ActionDescribeStorageRouter } from './action-describe-storage'
import { ActionDescribeTableRestoreStatusRouter } from './action-describe-table-restore-status'
import { ActionDescribeTagsRouter } from './action-describe-tags'
import { ActionDescribeUsageLimitsRouter } from './action-describe-usage-limits'
import { ActionDisableLoggingRouter } from './action-disable-logging'
import { ActionDisableSnapshotCopyRouter } from './action-disable-snapshot-copy'
import { ActionDisassociateDataShareConsumerRouter } from './action-disassociate-data-share-consumer'
import { ActionEnableLoggingRouter } from './action-enable-logging'
import { ActionEnableSnapshotCopyRouter } from './action-enable-snapshot-copy'
import { ActionGetClusterCredentialsRouter } from './action-get-cluster-credentials'
import { ActionGetClusterCredentialsWithIAMRouter } from './action-get-cluster-credentials-with-iam'
import { ActionGetReservedNodeExchangeConfigurationOptionsRouter } from './action-get-reserved-node-exchange-configuration-options'
import { ActionGetReservedNodeExchangeOfferingsRouter } from './action-get-reserved-node-exchange-offerings'
import { ActionModifyAquaConfigurationRouter } from './action-modify-aqua-configuration'
import { ActionModifyAuthenticationProfileRouter } from './action-modify-authentication-profile'
import { ActionModifyClusterRouter } from './action-modify-cluster'
import { ActionModifyClusterDbRevisionRouter } from './action-modify-cluster-db-revision'
import { ActionModifyClusterIamRolesRouter } from './action-modify-cluster-iam-roles'
import { ActionModifyClusterMaintenanceRouter } from './action-modify-cluster-maintenance'
import { ActionModifyClusterParameterGroupRouter } from './action-modify-cluster-parameter-group'
import { ActionModifyClusterSnapshotRouter } from './action-modify-cluster-snapshot'
import { ActionModifyClusterSnapshotScheduleRouter } from './action-modify-cluster-snapshot-schedule'
import { ActionModifyClusterSubnetGroupRouter } from './action-modify-cluster-subnet-group'
import { ActionModifyEndpointAccessRouter } from './action-modify-endpoint-access'
import { ActionModifyEventSubscriptionRouter } from './action-modify-event-subscription'
import { ActionModifyScheduledActionRouter } from './action-modify-scheduled-action'
import { ActionModifySnapshotCopyRetentionPeriodRouter } from './action-modify-snapshot-copy-retention-period'
import { ActionModifySnapshotScheduleRouter } from './action-modify-snapshot-schedule'
import { ActionModifyUsageLimitRouter } from './action-modify-usage-limit'
import { ActionPauseClusterRouter } from './action-pause-cluster'
import { ActionPurchaseReservedNodeOfferingRouter } from './action-purchase-reserved-node-offering'
import { ActionRebootClusterRouter } from './action-reboot-cluster'
import { ActionRejectDataShareRouter } from './action-reject-data-share'
import { ActionResetClusterParameterGroupRouter } from './action-reset-cluster-parameter-group'
import { ActionResizeClusterRouter } from './action-resize-cluster'
import { ActionRestoreFromClusterSnapshotRouter } from './action-restore-from-cluster-snapshot'
import { ActionRestoreTableFromClusterSnapshotRouter } from './action-restore-table-from-cluster-snapshot'
import { ActionResumeClusterRouter } from './action-resume-cluster'
import { ActionRevokeClusterSecurityGroupIngressRouter } from './action-revoke-cluster-security-group-ingress'
import { ActionRevokeEndpointAccessRouter } from './action-revoke-endpoint-access'
import { ActionRevokeSnapshotAccessRouter } from './action-revoke-snapshot-access'
import { ActionRotateEncryptionKeyRouter } from './action-rotate-encryption-key'
import { ActionUpdatePartnerStatusRouter } from './action-update-partner-status'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionAcceptReservedNodeExchange: ActionAcceptReservedNodeExchangeRouter,
  ActionAddPartner: ActionAddPartnerRouter,
  ActionAssociateDataShareConsumer: ActionAssociateDataShareConsumerRouter,
  ActionAuthorizeClusterSecurityGroupIngress: ActionAuthorizeClusterSecurityGroupIngressRouter,
  ActionAuthorizeDataShare: ActionAuthorizeDataShareRouter,
  ActionAuthorizeEndpointAccess: ActionAuthorizeEndpointAccessRouter,
  ActionAuthorizeSnapshotAccess: ActionAuthorizeSnapshotAccessRouter,
  ActionBatchDeleteClusterSnapshots: ActionBatchDeleteClusterSnapshotsRouter,
  ActionBatchModifyClusterSnapshots: ActionBatchModifyClusterSnapshotsRouter,
  ActionCancelResize: ActionCancelResizeRouter,
  ActionCopyClusterSnapshot: ActionCopyClusterSnapshotRouter,
  ActionCreateAuthenticationProfile: ActionCreateAuthenticationProfileRouter,
  ActionCreateCluster: ActionCreateClusterRouter,
  ActionCreateClusterParameterGroup: ActionCreateClusterParameterGroupRouter,
  ActionCreateClusterSecurityGroup: ActionCreateClusterSecurityGroupRouter,
  ActionCreateClusterSnapshot: ActionCreateClusterSnapshotRouter,
  ActionCreateClusterSubnetGroup: ActionCreateClusterSubnetGroupRouter,
  ActionCreateEndpointAccess: ActionCreateEndpointAccessRouter,
  ActionCreateEventSubscription: ActionCreateEventSubscriptionRouter,
  ActionCreateHsmClientCertificate: ActionCreateHsmClientCertificateRouter,
  ActionCreateHsmConfiguration: ActionCreateHsmConfigurationRouter,
  ActionCreateScheduledAction: ActionCreateScheduledActionRouter,
  ActionCreateSnapshotCopyGrant: ActionCreateSnapshotCopyGrantRouter,
  ActionCreateSnapshotSchedule: ActionCreateSnapshotScheduleRouter,
  ActionCreateTags: ActionCreateTagsRouter,
  ActionCreateUsageLimit: ActionCreateUsageLimitRouter,
  ActionDeauthorizeDataShare: ActionDeauthorizeDataShareRouter,
  ActionDeleteAuthenticationProfile: ActionDeleteAuthenticationProfileRouter,
  ActionDeleteCluster: ActionDeleteClusterRouter,
  ActionDeleteClusterParameterGroup: ActionDeleteClusterParameterGroupRouter,
  ActionDeleteClusterSecurityGroup: ActionDeleteClusterSecurityGroupRouter,
  ActionDeleteClusterSnapshot: ActionDeleteClusterSnapshotRouter,
  ActionDeleteClusterSubnetGroup: ActionDeleteClusterSubnetGroupRouter,
  ActionDeleteEndpointAccess: ActionDeleteEndpointAccessRouter,
  ActionDeleteEventSubscription: ActionDeleteEventSubscriptionRouter,
  ActionDeleteHsmClientCertificate: ActionDeleteHsmClientCertificateRouter,
  ActionDeleteHsmConfiguration: ActionDeleteHsmConfigurationRouter,
  ActionDeletePartner: ActionDeletePartnerRouter,
  ActionDeleteScheduledAction: ActionDeleteScheduledActionRouter,
  ActionDeleteSnapshotCopyGrant: ActionDeleteSnapshotCopyGrantRouter,
  ActionDeleteSnapshotSchedule: ActionDeleteSnapshotScheduleRouter,
  ActionDeleteTags: ActionDeleteTagsRouter,
  ActionDeleteUsageLimit: ActionDeleteUsageLimitRouter,
  ActionDescribeAccountAttributes: ActionDescribeAccountAttributesRouter,
  ActionDescribeAuthenticationProfiles: ActionDescribeAuthenticationProfilesRouter,
  ActionDescribeClusterDbRevisions: ActionDescribeClusterDbRevisionsRouter,
  ActionDescribeClusterParameterGroups: ActionDescribeClusterParameterGroupsRouter,
  ActionDescribeClusterParameters: ActionDescribeClusterParametersRouter,
  ActionDescribeClusterSecurityGroups: ActionDescribeClusterSecurityGroupsRouter,
  ActionDescribeClusterSnapshots: ActionDescribeClusterSnapshotsRouter,
  ActionDescribeClusterSubnetGroups: ActionDescribeClusterSubnetGroupsRouter,
  ActionDescribeClusterTracks: ActionDescribeClusterTracksRouter,
  ActionDescribeClusterVersions: ActionDescribeClusterVersionsRouter,
  ActionDescribeClusters: ActionDescribeClustersRouter,
  ActionDescribeDataShares: ActionDescribeDataSharesRouter,
  ActionDescribeDataSharesForConsumer: ActionDescribeDataSharesForConsumerRouter,
  ActionDescribeDataSharesForProducer: ActionDescribeDataSharesForProducerRouter,
  ActionDescribeDefaultClusterParameters: ActionDescribeDefaultClusterParametersRouter,
  ActionDescribeEndpointAccess: ActionDescribeEndpointAccessRouter,
  ActionDescribeEndpointAuthorization: ActionDescribeEndpointAuthorizationRouter,
  ActionDescribeEventCategories: ActionDescribeEventCategoriesRouter,
  ActionDescribeEventSubscriptions: ActionDescribeEventSubscriptionsRouter,
  ActionDescribeEvents: ActionDescribeEventsRouter,
  ActionDescribeHsmClientCertificates: ActionDescribeHsmClientCertificatesRouter,
  ActionDescribeHsmConfigurations: ActionDescribeHsmConfigurationsRouter,
  ActionDescribeLoggingStatus: ActionDescribeLoggingStatusRouter,
  ActionDescribeNodeConfigurationOptions: ActionDescribeNodeConfigurationOptionsRouter,
  ActionDescribeOrderableClusterOptions: ActionDescribeOrderableClusterOptionsRouter,
  ActionDescribePartners: ActionDescribePartnersRouter,
  ActionDescribeReservedNodeExchangeStatus: ActionDescribeReservedNodeExchangeStatusRouter,
  ActionDescribeReservedNodeOfferings: ActionDescribeReservedNodeOfferingsRouter,
  ActionDescribeReservedNodes: ActionDescribeReservedNodesRouter,
  ActionDescribeResize: ActionDescribeResizeRouter,
  ActionDescribeScheduledActions: ActionDescribeScheduledActionsRouter,
  ActionDescribeSnapshotCopyGrants: ActionDescribeSnapshotCopyGrantsRouter,
  ActionDescribeSnapshotSchedules: ActionDescribeSnapshotSchedulesRouter,
  ActionDescribeStorage: ActionDescribeStorageRouter,
  ActionDescribeTableRestoreStatus: ActionDescribeTableRestoreStatusRouter,
  ActionDescribeTags: ActionDescribeTagsRouter,
  ActionDescribeUsageLimits: ActionDescribeUsageLimitsRouter,
  ActionDisableLogging: ActionDisableLoggingRouter,
  ActionDisableSnapshotCopy: ActionDisableSnapshotCopyRouter,
  ActionDisassociateDataShareConsumer: ActionDisassociateDataShareConsumerRouter,
  ActionEnableLogging: ActionEnableLoggingRouter,
  ActionEnableSnapshotCopy: ActionEnableSnapshotCopyRouter,
  ActionGetClusterCredentials: ActionGetClusterCredentialsRouter,
  ActionGetClusterCredentialsWithIAM: ActionGetClusterCredentialsWithIAMRouter,
  ActionGetReservedNodeExchangeConfigurationOptions:
    ActionGetReservedNodeExchangeConfigurationOptionsRouter,
  ActionGetReservedNodeExchangeOfferings: ActionGetReservedNodeExchangeOfferingsRouter,
  ActionModifyAquaConfiguration: ActionModifyAquaConfigurationRouter,
  ActionModifyAuthenticationProfile: ActionModifyAuthenticationProfileRouter,
  ActionModifyCluster: ActionModifyClusterRouter,
  ActionModifyClusterDbRevision: ActionModifyClusterDbRevisionRouter,
  ActionModifyClusterIamRoles: ActionModifyClusterIamRolesRouter,
  ActionModifyClusterMaintenance: ActionModifyClusterMaintenanceRouter,
  ActionModifyClusterParameterGroup: ActionModifyClusterParameterGroupRouter,
  ActionModifyClusterSnapshot: ActionModifyClusterSnapshotRouter,
  ActionModifyClusterSnapshotSchedule: ActionModifyClusterSnapshotScheduleRouter,
  ActionModifyClusterSubnetGroup: ActionModifyClusterSubnetGroupRouter,
  ActionModifyEndpointAccess: ActionModifyEndpointAccessRouter,
  ActionModifyEventSubscription: ActionModifyEventSubscriptionRouter,
  ActionModifyScheduledAction: ActionModifyScheduledActionRouter,
  ActionModifySnapshotCopyRetentionPeriod: ActionModifySnapshotCopyRetentionPeriodRouter,
  ActionModifySnapshotSchedule: ActionModifySnapshotScheduleRouter,
  ActionModifyUsageLimit: ActionModifyUsageLimitRouter,
  ActionPauseCluster: ActionPauseClusterRouter,
  ActionPurchaseReservedNodeOffering: ActionPurchaseReservedNodeOfferingRouter,
  ActionRebootCluster: ActionRebootClusterRouter,
  ActionRejectDataShare: ActionRejectDataShareRouter,
  ActionResetClusterParameterGroup: ActionResetClusterParameterGroupRouter,
  ActionResizeCluster: ActionResizeClusterRouter,
  ActionRestoreFromClusterSnapshot: ActionRestoreFromClusterSnapshotRouter,
  ActionRestoreTableFromClusterSnapshot: ActionRestoreTableFromClusterSnapshotRouter,
  ActionResumeCluster: ActionResumeClusterRouter,
  ActionRevokeClusterSecurityGroupIngress: ActionRevokeClusterSecurityGroupIngressRouter,
  ActionRevokeEndpointAccess: ActionRevokeEndpointAccessRouter,
  ActionRevokeSnapshotAccess: ActionRevokeSnapshotAccessRouter,
  ActionRotateEncryptionKey: ActionRotateEncryptionKeyRouter,
  ActionUpdatePartnerStatus: ActionUpdatePartnerStatusRouter,
})
