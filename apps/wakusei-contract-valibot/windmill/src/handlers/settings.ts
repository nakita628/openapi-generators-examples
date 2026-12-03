import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSettingsRefreshCustomInstanceUserPwd =
  os.postSettingsRefreshCustomInstanceUserPwd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsExternalInstancePgStatus = os.getSettingsExternalInstancePgStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsExternalInstancePgSetup = os.postSettingsExternalInstancePgSetup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsExternalInstancePgDatabases =
  os.getSettingsExternalInstancePgDatabases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsExternalInstancePgDatabasesName =
  os.postSettingsExternalInstancePgDatabasesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSettingsExternalInstancePgDatabasesName =
  os.deleteSettingsExternalInstancePgDatabasesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsListCustomInstancePgDatabases =
  os.postSettingsListCustomInstancePgDatabases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsDatatableRoles = os.getSettingsDatatableRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsDatatableRoles = os.postSettingsDatatableRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsDatatableRolesId = os.postSettingsDatatableRolesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSettingsDatatableRolesId = os.deleteSettingsDatatableRolesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsSetupCustomInstancePgDatabaseName =
  os.postSettingsSetupCustomInstancePgDatabaseName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsDropCustomInstancePgDatabaseName =
  os.postSettingsDropCustomInstancePgDatabaseName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsGlobalKey = os.getSettingsGlobalKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsGlobalKey = os.postSettingsGlobalKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsInstanceUi = os.getSettingsInstanceUi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsLocal = os.getSettingsLocal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsClientIpTrust = os.getSettingsClientIpTrust.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsClientIpDiagnostics = os.getSettingsClientIpDiagnostics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsSmtpConfigured = os.getSettingsSmtpConfigured.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsTestSmtp = os.postSettingsTestSmtp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsTestCriticalChannels = os.postSettingsTestCriticalChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsCriticalAlerts = os.getSettingsCriticalAlerts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsCriticalAlertsIdAcknowledge =
  os.postSettingsCriticalAlertsIdAcknowledge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsCriticalAlertsAcknowledgeAll =
  os.postSettingsCriticalAlertsAcknowledgeAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsTestLicenseKey = os.postSettingsTestLicenseKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsTestObjectStorageConfig = os.postSettingsTestObjectStorageConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsObjectStorageUsage = os.getSettingsObjectStorageUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsObjectStorageUsage = os.postSettingsObjectStorageUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsRunLogCleanup = os.postSettingsRunLogCleanup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsLogCleanupStatus = os.getSettingsLogCleanupStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsAuditLogsS3Status = os.getSettingsAuditLogsS3Status.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsAuditLogsS3Backfill = os.postSettingsAuditLogsS3Backfill.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsAuditLogsS3BackfillStatus = os.getSettingsAuditLogsS3BackfillStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsSendStats = os.postSettingsSendStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsRestartWorkerGroupWorkerGroup =
  os.postSettingsRestartWorkerGroupWorkerGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsGetStats = os.getSettingsGetStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsLatestKeyRenewalAttempt = os.getSettingsLatestKeyRenewalAttempt.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsRenewLicenseKey = os.postSettingsRenewLicenseKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsOfflineLicenseStatus = os.getSettingsOfflineLicenseStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsInstanceHash = os.getSettingsInstanceHash.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsCustomerPortal = os.postSettingsCustomerPortal.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsListGlobal = os.getSettingsListGlobal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsGithubAppStaleWebhooks = os.getSettingsGithubAppStaleWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsInstanceConfig = os.getSettingsInstanceConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSettingsInstanceConfig = os.putSettingsInstanceConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsTestSecretBackend = os.postSettingsTestSecretBackend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsMigrateSecretsToVault = os.postSettingsMigrateSecretsToVault.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsMigrateSecretsToDatabase = os.postSettingsMigrateSecretsToDatabase.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsTestAzureKvBackend = os.postSettingsTestAzureKvBackend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsMigrateSecretsToAzureKv = os.postSettingsMigrateSecretsToAzureKv.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsMigrateSecretsFromAzureKv =
  os.postSettingsMigrateSecretsFromAzureKv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsTestAwsSmBackend = os.postSettingsTestAwsSmBackend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsMigrateSecretsToAwsSm = os.postSettingsMigrateSecretsToAwsSm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsMigrateSecretsFromAwsSm = os.postSettingsMigrateSecretsFromAwsSm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsTestHttpStoreBackend = os.postSettingsTestHttpStoreBackend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsMigrateSecretsFromHttpStore =
  os.postSettingsMigrateSecretsFromHttpStore.handler(async ({ input }) => { throw new Error('Not implemented') })
