import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Whoami = os.getV1Whoami.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Organizations = os.getV1Organizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationId = os.getV1OrganizationsOrganizationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1OrganizationsOrganizationId = os.patchV1OrganizationsOrganizationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1OrganizationsOrganizationIdPrometheus =
  os.getV1OrganizationsOrganizationIdPrometheus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdPrometheusDiscovery =
  os.getV1OrganizationsOrganizationIdPrometheusDiscovery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdRoles =
  os.getV1OrganizationsOrganizationIdRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOrganizationIdRoles =
  os.postV1OrganizationsOrganizationIdRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdRolesRoleId =
  os.getV1OrganizationsOrganizationIdRolesRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1OrganizationsOrganizationIdRolesRoleId =
  os.deleteV1OrganizationsOrganizationIdRolesRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1OrganizationsOrganizationIdRolesRoleId =
  os.patchV1OrganizationsOrganizationIdRolesRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdQuotas =
  os.getV1OrganizationsOrganizationIdQuotas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdQuotasQuotaCode =
  os.getV1OrganizationsOrganizationIdQuotasQuotaCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdServiceProfiles =
  os.getV1OrganizationsOrganizationIdServiceProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdPreviews =
  os.getV1OrganizationsOrganizationIdPreviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1OrganizationsOrganizationIdPreviewsPreviewId =
  os.patchV1OrganizationsOrganizationIdPreviewsPreviewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdServices =
  os.getV1OrganizationsOrganizationIdServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOrganizationIdServices =
  os.postV1OrganizationsOrganizationIdServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdServicesServiceId =
  os.getV1OrganizationsOrganizationIdServicesServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1OrganizationsOrganizationIdServicesServiceId =
  os.deleteV1OrganizationsOrganizationIdServicesServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1OrganizationsOrganizationIdServicesServiceId =
  os.patchV1OrganizationsOrganizationIdServicesServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfig =
  os.getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfig.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint =
  os.getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint =
  os.postV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint =
  os.deleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1OrganizationsOrganizationIdServicesServiceIdState =
  os.patchV1OrganizationsOrganizationIdServicesServiceIdState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1OrganizationsOrganizationIdServicesServiceIdScaling =
  os.patchV1OrganizationsOrganizationIdServicesServiceIdScaling.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1OrganizationsOrganizationIdServicesServiceIdReplicaScaling =
  os.patchV1OrganizationsOrganizationIdServicesServiceIdReplicaScaling.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1OrganizationsOrganizationIdServicesServiceIdPassword =
  os.patchV1OrganizationsOrganizationIdServicesServiceIdPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpoint =
  os.postV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpoint.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdPrometheus =
  os.getV1OrganizationsOrganizationIdServicesServiceIdPrometheus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule =
  os.getV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule =
  os.postV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule =
  os.deleteV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow =
  os.getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow =
  os.putV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow =
  os.deleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdJwtProviders =
  os.getV1OrganizationsOrganizationIdServicesServiceIdJwtProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOrganizationIdServicesServiceIdJwtProviders =
  os.postV1OrganizationsOrganizationIdServicesServiceIdJwtProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName =
  os.getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName =
  os.putV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName =
  os.deleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings =
  os.patchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchema =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchema.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName =
  os.deleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdBackups =
  os.getV1OrganizationsOrganizationIdServicesServiceIdBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupId =
  os.getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshots =
  os.getV1OrganizationsOrganizationIdServicesServiceIdSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotId =
  os.getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration =
  os.getV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration =
  os.patchV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration =
  os.getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration =
  os.patchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting =
  os.getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting =
  os.patchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdBackupBucket =
  os.getV1OrganizationsOrganizationIdServicesServiceIdBackupBucket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOrganizationIdServicesServiceIdBackupBucket =
  os.postV1OrganizationsOrganizationIdServicesServiceIdBackupBucket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucket =
  os.deleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucket.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1OrganizationsOrganizationIdServicesServiceIdBackupBucket =
  os.patchV1OrganizationsOrganizationIdServicesServiceIdBackupBucket.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdKeys = os.getV1OrganizationsOrganizationIdKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1OrganizationsOrganizationIdKeys =
  os.postV1OrganizationsOrganizationIdKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdKeysKeyId =
  os.getV1OrganizationsOrganizationIdKeysKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1OrganizationsOrganizationIdKeysKeyId =
  os.deleteV1OrganizationsOrganizationIdKeysKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1OrganizationsOrganizationIdKeysKeyId =
  os.patchV1OrganizationsOrganizationIdKeysKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdMembers =
  os.getV1OrganizationsOrganizationIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdMembersUserId =
  os.getV1OrganizationsOrganizationIdMembersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1OrganizationsOrganizationIdMembersUserId =
  os.deleteV1OrganizationsOrganizationIdMembersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1OrganizationsOrganizationIdMembersUserId =
  os.patchV1OrganizationsOrganizationIdMembersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdInvitations =
  os.getV1OrganizationsOrganizationIdInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOrganizationIdInvitations =
  os.postV1OrganizationsOrganizationIdInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdInvitationsInvitationId =
  os.getV1OrganizationsOrganizationIdInvitationsInvitationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1OrganizationsOrganizationIdInvitationsInvitationId =
  os.deleteV1OrganizationsOrganizationIdInvitationsInvitationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdActivities =
  os.getV1OrganizationsOrganizationIdActivities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdActivitiesActivityId =
  os.getV1OrganizationsOrganizationIdActivitiesActivityId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdNotifications =
  os.getV1OrganizationsOrganizationIdNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdNotificationTypes =
  os.getV1OrganizationsOrganizationIdNotificationTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdMembersUserIdNotificationSettings =
  os.getV1OrganizationsOrganizationIdMembersUserIdNotificationSettings.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1OrganizationsOrganizationIdMembersUserIdNotificationSettings =
  os.patchV1OrganizationsOrganizationIdMembersUserIdNotificationSettings.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdUsageCost =
  os.getV1OrganizationsOrganizationIdUsageCost.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdInferenceUsageCost =
  os.getV1OrganizationsOrganizationIdInferenceUsageCost.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdActiveBalances =
  os.getV1OrganizationsOrganizationIdActiveBalances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdCreditBalances =
  os.getV1OrganizationsOrganizationIdCreditBalances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipes =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickpipes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipes =
  os.postV1OrganizationsOrganizationIdServicesServiceIdClickpipes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContext =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContext.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId =
  os.deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId =
  os.patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings =
  os.putV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscovery =
  os.postV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscovery.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScaling =
  os.patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScaling.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdState =
  os.patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdState.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling =
  os.patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards =
  os.postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId =
  os.putV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId =
  os.deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidate =
  os.postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts =
  os.postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSources =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickstackSources.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackSources =
  os.postV1OrganizationsOrganizationIdServicesServiceIdClickstackSources.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId =
  os.putV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId =
  os.deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId =
  os.putV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId =
  os.deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced =
  os.postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced =
  os.deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks =
  os.postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidate =
  os.postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId =
  os.putV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId =
  os.deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles =
  os.postV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId =
  os.putV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId =
  os.deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches =
  os.postV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId =
  os.putV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId =
  os.deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdPostgres =
  os.getV1OrganizationsOrganizationIdPostgres.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOrganizationIdPostgres =
  os.postV1OrganizationsOrganizationIdPostgres.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdPostgresPrometheus =
  os.getV1OrganizationsOrganizationIdPostgresPrometheus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdPostgresPostgresId =
  os.getV1OrganizationsOrganizationIdPostgresPostgresId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1OrganizationsOrganizationIdPostgresPostgresId =
  os.deleteV1OrganizationsOrganizationIdPostgresPostgresId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1OrganizationsOrganizationIdPostgresPostgresId =
  os.patchV1OrganizationsOrganizationIdPostgresPostgresId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificates =
  os.getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificates.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1OrganizationsOrganizationIdPostgresPostgresIdRestoredService =
  os.postV1OrganizationsOrganizationIdPostgresPostgresIdRestoredService.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1OrganizationsOrganizationIdPostgresPostgresIdPassword =
  os.patchV1OrganizationsOrganizationIdPostgresPostgresIdPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1OrganizationsOrganizationIdPostgresPostgresIdState =
  os.patchV1OrganizationsOrganizationIdPostgresPostgresIdState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOrganizationIdPostgresPostgresIdReadReplica =
  os.postV1OrganizationsOrganizationIdPostgresPostgresIdReadReplica.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdPostgresPostgresIdConfig =
  os.getV1OrganizationsOrganizationIdPostgresPostgresIdConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOrganizationIdPostgresPostgresIdConfig =
  os.postV1OrganizationsOrganizationIdPostgresPostgresIdConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1OrganizationsOrganizationIdPostgresPostgresIdConfig =
  os.patchV1OrganizationsOrganizationIdPostgresPostgresIdConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheus =
  os.getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdPostgresPostgresIdMetrics =
  os.getV1OrganizationsOrganizationIdPostgresPostgresIdMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint =
  os.getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint =
  os.postV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint =
  os.deleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint =
  os.patchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdPostgresPostgresIdBackups =
  os.getV1OrganizationsOrganizationIdPostgresPostgresIdBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatterns =
  os.getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatterns.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryId =
  os.getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueries =
  os.getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueries.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdPostgresPostgresIdLogs =
  os.getV1OrganizationsOrganizationIdPostgresPostgresIdLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdPrivateEndpointConfig =
  os.getV1OrganizationsOrganizationIdPrivateEndpointConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOrganizationIdByocInfrastructure =
  os.postV1OrganizationsOrganizationIdByocInfrastructure.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOrganizationIdByocInfrastructureValidate =
  os.postV1OrganizationsOrganizationIdByocInfrastructureValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentToken =
  os.postV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentToken.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId =
  os.getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId =
  os.deleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId =
  os.patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgress =
  os.getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgress.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTags =
  os.getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTags.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfig =
  os.getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfig.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess =
  os.getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess =
  os.patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints =
  os.postV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId =
  os.getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId =
  os.deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId =
  os.patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints =
  os.getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints =
  os.postV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId =
  os.getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId =
  os.putV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId =
  os.deleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdServicesServiceIdSavedQueries =
  os.getV1OrganizationsOrganizationIdServicesServiceIdSavedQueries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOrganizationIdServicesServiceIdSavedQueries =
  os.postV1OrganizationsOrganizationIdServicesServiceIdSavedQueries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId =
  os.getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId =
  os.putV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId =
  os.deleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1OrganizationsOrganizationIdUdfUploadsUrl =
  os.postV1OrganizationsOrganizationIdUdfUploadsUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdUdfs = os.getV1OrganizationsOrganizationIdUdfs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1OrganizationsOrganizationIdUdfs =
  os.postV1OrganizationsOrganizationIdUdfs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdUdfsFunctionName =
  os.getV1OrganizationsOrganizationIdUdfsFunctionName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1OrganizationsOrganizationIdUdfsFunctionName =
  os.deleteV1OrganizationsOrganizationIdUdfsFunctionName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdUdfsFunctionNameAttachments =
  os.getV1OrganizationsOrganizationIdUdfsFunctionNameAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId =
  os.getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId =
  os.putV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId =
  os.deleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1OrganizationsOrganizationIdUdfsFunctionNameVersions =
  os.getV1OrganizationsOrganizationIdUdfsFunctionNameVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOrganizationIdUdfsFunctionNameVersions =
  os.postV1OrganizationsOrganizationIdUdfsFunctionNameVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersion =
  os.deleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersion.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
